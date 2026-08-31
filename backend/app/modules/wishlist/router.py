from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.database import get_db
from app.modules.accounts.dependencies import get_current_user
from app.modules.accounts.models import Customer
from app.modules.wishlist.schemas import (
    WishlistItemRead,
    WishlistToggleRequest,
    WishlistToggleResponse,
)
from app.modules.wishlist.services import WishlistService

router = APIRouter(prefix="/wishlist", tags=["Wishlist"])

@router.get("/", response_model=List[WishlistItemRead])
async def get_my_wishlist(
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """List all products in the customer's wishlist."""
    return await WishlistService.list_wishlist(db, current_user.id)

@router.post("/toggle", response_model=WishlistToggleResponse)
async def toggle_wishlist_item(
    data: WishlistToggleRequest,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Toggle a product/variant in the wishlist (adds if absent, removes if present)."""
    return await WishlistService.toggle_wishlist(db, current_user.id, data)
