from fastapi import APIRouter, Depends, status, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.modules.seller.schemas import (
    SellerProfileCreate,
    SellerProfileRead,
    SellerDashboardAnalytics,
)
from app.modules.seller.services import SellerService
from app.modules.accounts.dependencies import get_current_user, get_current_active_seller
from app.modules.accounts.models import Customer

router = APIRouter(prefix="/seller", tags=["Seller Central & Analytics"])

@router.post("/onboard", response_model=SellerProfileRead, status_code=status.HTTP_201_CREATED)
async def onboard_seller(
    data: SellerProfileCreate,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Onboard current user as a registered Seller."""
    profile = await SellerService.get_or_create_seller_profile(db, current_user, data)
    return profile

@router.get("/analytics", response_model=SellerDashboardAnalytics)
async def get_seller_analytics(
    current_seller: Customer = Depends(get_current_active_seller),
    db: AsyncSession = Depends(get_db),
):
    """Get real-time sales metrics and wallet balance for the seller dashboard."""
    return await SellerService.get_dashboard_analytics(db, current_seller.id)
