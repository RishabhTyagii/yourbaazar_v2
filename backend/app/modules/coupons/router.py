from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.database import get_db
from app.modules.coupons.schemas import CouponRead, CouponValidateRequest, CouponValidateResponse
from app.modules.coupons.services import CouponService
from app.modules.accounts.dependencies import get_current_user
from app.modules.accounts.models import Customer

router = APIRouter(prefix="/coupons", tags=["Coupons & Discounts"])

@router.get("/", response_model=List[CouponRead])
async def list_available_coupons(
    db: AsyncSession = Depends(get_db),
):
    """List all public active coupons."""
    return await CouponService.list_active_coupons(db)

@router.post("/validate", response_model=CouponValidateResponse)
async def validate_coupon(
    data: CouponValidateRequest,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Validate a coupon code against the cart value and customer usage rules."""
    return await CouponService.validate_and_calculate_discount(
        db=db,
        code=data.code,
        cart_subtotal=data.cart_subtotal,
        customer_id=current_user.id,
    )
