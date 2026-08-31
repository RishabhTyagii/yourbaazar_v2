from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.modules.accounts.dependencies import get_current_user
from app.modules.accounts.models import Customer
from app.modules.cart.schemas import (
    CartRead,
    CartItemAdd,
    CartItemUpdate,
    GuestCartSyncRequest,
)
from app.modules.cart.services import CartService

router = APIRouter(prefix="/cart", tags=["Shopping Cart"])

@router.get("/", response_model=CartRead)
async def get_my_cart(
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Retrieve current customer's cart with calculated subtotals, shipping, and discounts."""
    return await CartService.get_user_cart_read(db, current_user.id)

@router.post("/items", response_model=CartRead, status_code=status.HTTP_201_CREATED)
async def add_item_to_cart(
    data: CartItemAdd,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Add a product variant to the cart (with real-time stock check)."""
    return await CartService.add_item_to_cart(db, current_user.id, data)

@router.put("/items/{item_id}", response_model=CartRead)
async def update_cart_item(
    item_id: int,
    data: CartItemUpdate,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update quantity of an item in the cart."""
    return await CartService.update_item_quantity(db, current_user.id, item_id, data.quantity)

@router.delete("/items/{item_id}", response_model=CartRead)
async def remove_cart_item(
    item_id: int,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Remove an item from the cart."""
    return await CartService.remove_item(db, current_user.id, item_id)

@router.delete("/", response_model=CartRead)
async def clear_cart(
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Clear all items from the cart."""
    return await CartService.clear_cart(db, current_user.id)

@router.post("/sync-guest", response_model=CartRead)
async def sync_guest_cart(
    data: GuestCartSyncRequest,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Sync guest session items from Redis into authenticated user's DB cart."""
    return await CartService.sync_guest_cart_to_db(db, current_user.id, data.guest_session_id)
