import hmac
import hashlib
from typing import Optional, List, Tuple
from decimal import Decimal
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update
from sqlalchemy.orm import selectinload
from fastapi import HTTPException, status
import logging

from app.core.config import settings
from app.modules.orders.models import Order, OrderItem
from app.modules.orders.schemas import CheckoutRequest, CheckoutResponse, OrderRead, RazorpayVerifyRequest
from app.modules.cart.services import CartService
from app.modules.cart.models import CartItem
from app.modules.accounts.models import Customer, CustomerAddress
from app.modules.products.models import ProductVariant
from app.modules.wallet.services import WalletService

logger = logging.getLogger(__name__)

class OrderService:
    @staticmethod
    async def create_order(
        db: AsyncSession,
        customer: Customer,
        data: CheckoutRequest,
    ) -> CheckoutResponse:
        # Fetch cart
        cart = await CartService.get_or_create_user_cart(db, customer.id)
        if not cart.items:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Your cart is empty. Please add items before checkout."
            )

        # Determine shipping address
        if data.address_id:
            addr_res = await db.execute(
                select(CustomerAddress).where(
                    CustomerAddress.id == data.address_id,
                    CustomerAddress.customer_id == customer.id,
                )
            )
            addr = addr_res.scalar_one_or_none()
            if not addr:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Address not found.")
            shipping_name = addr.full_name
            shipping_phone = addr.phone_number
            shipping_address = f"{addr.address_line1}, {addr.address_line2 or ''} {addr.landmark or ''}".strip()
            shipping_city = addr.city
            shipping_state = addr.state
            shipping_postal_code = addr.postal_code
        else:
            if not data.address_line1 or not data.city or not data.postal_code:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Please provide an address_id or complete address details."
                )
            shipping_name = data.full_name or customer.full_name
            shipping_phone = data.phone_number or (customer.phone_number or "")
            shipping_address = f"{data.address_line1}, {data.address_line2 or ''}".strip()
            shipping_city = data.city
            shipping_state = data.state or ""
            shipping_postal_code = data.postal_code

        # Calculate totals & verify stock
        cart_calc = CartService.calculate_cart_response(cart)

        for item in cart.items:
            # Check stock
            variant_res = await db.execute(
                select(ProductVariant).where(ProductVariant.id == item.variant_id)
            )
            variant = variant_res.scalar_one_or_none()
            if not variant or variant.stock < item.quantity:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Item {item.product.name} ({variant.size if variant else ''}) is out of stock."
                )

        # Create Order
        payment_method = data.payment_method.upper()
        initial_status = "PROCESSING" if payment_method in ["COD", "WALLET"] else "PENDING"
        initial_payment_status = "PENDING"

        # Check Wallet balance if paying with wallet
        if payment_method == "WALLET":
            wallet = await WalletService.get_or_create_wallet(db, customer.id)
            if wallet.available_balance < cart_calc.final_total:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Insufficient wallet balance. Available: ₹{wallet.available_balance}, Required: ₹{cart_calc.final_total}"
                )

        new_order = Order(
            customer_id=customer.id,
            customer_name=shipping_name,
            customer_email=customer.email,
            customer_phone=shipping_phone,
            shipping_address=shipping_address,
            shipping_city=shipping_city,
            shipping_state=shipping_state,
            shipping_postal_code=shipping_postal_code,
            status=initial_status,
            payment_method=payment_method,
            payment_status=initial_payment_status,
            subtotal=cart_calc.subtotal,
            shipping_cost=cart_calc.shipping_charge,
            discount_amount=cart_calc.discount_amount,
            total_amount=cart_calc.final_total,
        )
        db.add(new_order)
        await db.flush()

        # Add Order Items & Decrement Stock
        for item in cart.items:
            order_item = OrderItem(
                order_id=new_order.id,
                product_id=item.product_id,
                color_id=item.color_id,
                variant_id=item.variant_id,
                seller_id=item.product.seller_id if item.product else None,
                product_name=item.product.name if item.product else "Product",
                product_slug=item.product.slug if item.product else None,
                color_name=item.color.color_name if item.color else None,
                size=item.variant.size if item.variant else None,
                thumbnail=item.product.thumbnail if item.product else None,
                quantity=item.quantity,
                unit_price=item.unit_price,
                total_price=item.unit_price * item.quantity,
                is_free=item.is_free,
                item_status="PENDING",
            )
            db.add(order_item)

            # Decrement variant stock
            if payment_method in ["COD", "WALLET"]:
                await db.execute(
                    update(ProductVariant)
                    .where(ProductVariant.id == item.variant_id)
                    .values(stock=ProductVariant.stock - item.quantity)
                )

        # Handle Wallet Payment Deduction
        if payment_method == "WALLET":
            await WalletService.debit_wallet(
                db=db,
                customer_id=customer.id,
                amount=cart_calc.final_total,
                source="ORDER_PAYMENT",
                order_id=new_order.id,
                description=f"Paid for Order #{new_order.order_number}",
            )
            new_order.payment_status = "COMPLETED"

        # Clear Cart
        await CartService.clear_cart(db, customer.id)
        await db.commit()

        # Prepare Razorpay details if online
        razorpay_payload = None
        if payment_method == "RAZORPAY":
            razorpay_order_id = f"rzp_ord_{new_order.id}_{new_order.order_number}"
            new_order.razorpay_order_id = razorpay_order_id
            await db.commit()

            razorpay_payload = {
                "key_id": settings.RAZORPAY_KEY_ID,
                "amount": int(new_order.total_amount * 100),  # In Paise
                "currency": "INR",
                "razorpay_order_id": razorpay_order_id,
                "order_number": new_order.order_number,
                "customer_name": new_order.customer_name,
                "customer_email": new_order.customer_email,
                "customer_phone": new_order.customer_phone,
            }

        order_full = await OrderService.get_order_by_id(db, new_order.id)
        return CheckoutResponse(
            order=order_full,
            razorpay=razorpay_payload,
        )

    @staticmethod
    async def get_order_by_id(db: AsyncSession, order_id: int) -> Optional[Order]:
        stmt = (
            select(Order)
            .where(Order.id == order_id)
            .options(selectinload(Order.items))
        )
        result = await db.execute(stmt)
        return result.scalar_one_or_none()

    @staticmethod
    async def get_customer_orders(db: AsyncSession, customer_id: int) -> List[Order]:
        stmt = (
            select(Order)
            .where(Order.customer_id == customer_id)
            .options(selectinload(Order.items))
            .order_by(Order.created_at.desc())
        )
        result = await db.execute(stmt)
        return result.scalars().all()

    @staticmethod
    async def verify_razorpay_payment(db: AsyncSession, data: RazorpayVerifyRequest) -> Order:
        order = await OrderService.get_order_by_id(db, data.order_id)
        if not order:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found.")

        # Signature verification
        if settings.RAZORPAY_KEY_SECRET:
            msg = f"{data.razorpay_order_id}|{data.razorpay_payment_id}"
            generated_signature = hmac.new(
                settings.RAZORPAY_KEY_SECRET.encode(),
                msg.encode(),
                hashlib.sha256
            ).hexdigest()

            if generated_signature != data.razorpay_signature:
                order.payment_status = "FAILED"
                await db.commit()
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid Razorpay payment signature."
                )

        order.payment_status = "COMPLETED"
        order.status = "PROCESSING"
        order.razorpay_payment_id = data.razorpay_payment_id
        order.razorpay_signature = data.razorpay_signature

        # Decrement stock now that payment is confirmed
        for item in order.items:
            if item.variant_id:
                await db.execute(
                    update(ProductVariant)
                    .where(ProductVariant.id == item.variant_id)
                    .values(stock=ProductVariant.stock - item.quantity)
                )

        await db.commit()
        await db.refresh(order)
        return order
