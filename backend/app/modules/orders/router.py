from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.database import get_db
from app.modules.accounts.dependencies import get_current_user
from app.modules.accounts.models import Customer
from app.modules.orders.schemas import (
    CheckoutRequest,
    CheckoutResponse,
    OrderRead,
    RazorpayVerifyRequest,
)
from app.modules.orders.services import OrderService

router = APIRouter(prefix="/orders", tags=["Orders & Checkout"])

@router.post("/checkout", response_model=CheckoutResponse, status_code=status.HTTP_201_CREATED)
async def checkout(
    data: CheckoutRequest,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Place an order from items in the cart (COD, Razorpay, or Wallet)."""
    return await OrderService.create_order(db, current_user, data)

@router.get("/", response_model=List[OrderRead])
async def list_my_orders(
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """List all orders placed by the current customer."""
    return await OrderService.get_customer_orders(db, current_user.id)

@router.get("/{order_id}", response_model=OrderRead)
async def get_order_detail(
    order_id: int,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Get details of a specific order."""
    order = await OrderService.get_order_by_id(db, order_id)
    if not order or order.customer_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found."
        )
    return order

@router.post("/verify-payment", response_model=OrderRead)
async def verify_razorpay_payment(
    data: RazorpayVerifyRequest,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Verify Razorpay payment signature after online transaction completion."""
    return await OrderService.verify_razorpay_payment(db, data)
