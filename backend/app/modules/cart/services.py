import json
from typing import Optional, List
from decimal import Decimal
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from sqlalchemy.orm import selectinload
from fastapi import HTTPException, status

from app.core.redis import redis_client
from app.modules.cart.models import Cart, CartItem
from app.modules.cart.schemas import CartItemAdd, CartItemRead, CartRead
from app.modules.products.models import Product, ProductColor, ProductVariant

FREE_SHIPPING_THRESHOLD = Decimal("2600.00")
DEFAULT_SHIPPING_FLAT = Decimal("40.00")

class CartService:
    @staticmethod
    async def get_or_create_user_cart(db: AsyncSession, customer_id: int) -> Cart:
        stmt = (
            select(Cart)
            .where(Cart.customer_id == customer_id)
            .options(
                selectinload(Cart.items).selectinload(CartItem.product),
                selectinload(Cart.items).selectinload(CartItem.color),
                selectinload(Cart.items).selectinload(CartItem.variant),
            )
        )
        result = await db.execute(stmt)
        cart = result.scalar_one_or_none()

        if not cart:
            cart = Cart(customer_id=customer_id)
            db.add(cart)
            await db.commit()
            # Reload with relations
            result = await db.execute(stmt)
            cart = result.scalar_one()

        return cart

    @staticmethod
    def calculate_cart_response(cart: Cart) -> CartRead:
        items_read: List[CartItemRead] = []
        subtotal = Decimal("0.00")
        total_items_count = 0
        total_product_shipping = Decimal("0.00")

        for item in cart.items:
            variant = item.variant
            product = item.product
            color = item.color

            if not variant or not product:
                continue

            unit_price = item.unit_price or variant.final_price
            item_total = Decimal("0.00") if item.is_free else (unit_price * item.quantity)
            subtotal += item_total
            total_items_count += item.quantity

            if not item.is_free:
                total_product_shipping += product.shipping_charge * item.quantity

            items_read.append(
                CartItemRead(
                    id=item.id,
                    product_id=product.id,
                    product_name=product.name,
                    product_slug=product.slug,
                    thumbnail=product.thumbnail or (color.image_main if color else None),
                    color_id=color.id if color else 0,
                    color_name=color.color_name if color else "Default",
                    variant_id=variant.id,
                    size=variant.size,
                    unit_price=unit_price,
                    quantity=item.quantity,
                    total_price=item_total,
                    is_free=item.is_free,
                    max_available_stock=variant.stock,
                )
            )

        # Shipping logic
        if subtotal >= FREE_SHIPPING_THRESHOLD or len(items_read) == 0:
            shipping_charge = Decimal("0.00")
            amount_left = Decimal("0.00")
        else:
            shipping_charge = total_product_shipping if total_product_shipping > 0 else DEFAULT_SHIPPING_FLAT
            amount_left = FREE_SHIPPING_THRESHOLD - subtotal

        discount_amount = Decimal("0.00")
        final_total = max(Decimal("0.00"), subtotal - discount_amount + shipping_charge)

        return CartRead(
            id=cart.id,
            items=items_read,
            subtotal=subtotal,
            shipping_charge=shipping_charge,
            discount_amount=discount_amount,
            final_total=final_total,
            total_items_count=total_items_count,
            coupon_code=cart.coupon_code,
            free_shipping_threshold=FREE_SHIPPING_THRESHOLD,
            amount_left_for_free_shipping=amount_left,
        )

    @staticmethod
    async def add_item_to_cart(db: AsyncSession, customer_id: int, data: CartItemAdd) -> CartRead:
        # Validate variant and stock
        variant_result = await db.execute(
            select(ProductVariant).where(ProductVariant.id == data.variant_id)
        )
        variant = variant_result.scalar_one_or_none()
        if not variant:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product variant not found.")

        if variant.stock < data.quantity:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Only {variant.stock} units available in stock."
            )

        cart = await CartService.get_or_create_user_cart(db, customer_id)

        # Check if existing item in cart
        existing_item = next(
            (item for item in cart.items if item.variant_id == data.variant_id),
            None
        )

        if existing_item:
            new_qty = existing_item.quantity + data.quantity
            if new_qty > variant.stock:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Cannot add {data.quantity} more. Max stock is {variant.stock}."
                )
            existing_item.quantity = new_qty
            existing_item.unit_price = variant.final_price
        else:
            new_item = CartItem(
                cart_id=cart.id,
                product_id=data.product_id,
                color_id=data.color_id,
                variant_id=data.variant_id,
                quantity=data.quantity,
                unit_price=variant.final_price,
            )
            db.add(new_item)

        await db.commit()
        refreshed_cart = await CartService.get_or_create_user_cart(db, customer_id)
        return CartService.calculate_cart_response(refreshed_cart)

    @staticmethod
    async def update_item_quantity(db: AsyncSession, customer_id: int, item_id: int, quantity: int) -> CartRead:
        cart = await CartService.get_or_create_user_cart(db, customer_id)
        item = next((i for i in cart.items if i.id == item_id), None)
        if not item:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Item not found in cart.")

        if item.variant.stock < quantity:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Only {item.variant.stock} units available."
            )

        item.quantity = quantity
        item.unit_price = item.variant.final_price
        await db.commit()

        refreshed_cart = await CartService.get_or_create_user_cart(db, customer_id)
        return CartService.calculate_cart_response(refreshed_cart)

    @staticmethod
    async def remove_item(db: AsyncSession, customer_id: int, item_id: int) -> CartRead:
        cart = await CartService.get_or_create_user_cart(db, customer_id)
        item = next((i for i in cart.items if i.id == item_id), None)
        if not item:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Item not found in cart.")

        await db.delete(item)
        await db.commit()

        refreshed_cart = await CartService.get_or_create_user_cart(db, customer_id)
        return CartService.calculate_cart_response(refreshed_cart)

    @staticmethod
    async def clear_cart(db: AsyncSession, customer_id: int) -> CartRead:
        cart = await CartService.get_or_create_user_cart(db, customer_id)
        await db.execute(delete(CartItem).where(CartItem.cart_id == cart.id))
        cart.coupon_code = None
        await db.commit()

        refreshed_cart = await CartService.get_or_create_user_cart(db, customer_id)
        return CartService.calculate_cart_response(refreshed_cart)

    # --- Guest Cart in Redis ---
    @staticmethod
    async def sync_guest_cart_to_db(db: AsyncSession, customer_id: int, guest_session_id: str) -> CartRead:
        if not redis_client.redis:
            return await CartService.get_user_cart_read(db, customer_id)

        redis_key = f"guest_cart:{guest_session_id}"
        raw_items = await redis_client.redis.get(redis_key)
        if not raw_items:
            return await CartService.get_user_cart_read(db, customer_id)

        items_data = json.loads(raw_items)
        for it in items_data:
            try:
                item_add = CartItemAdd(
                    product_id=it["product_id"],
                    color_id=it["color_id"],
                    variant_id=it["variant_id"],
                    quantity=it.get("quantity", 1),
                )
                await CartService.add_item_to_cart(db, customer_id, item_add)
            except Exception:
                pass

        await redis_client.redis.delete(redis_key)
        return await CartService.get_user_cart_read(db, customer_id)

    @staticmethod
    async def get_user_cart_read(db: AsyncSession, customer_id: int) -> CartRead:
        cart = await CartService.get_or_create_user_cart(db, customer_id)
        return CartService.calculate_cart_response(cart)
