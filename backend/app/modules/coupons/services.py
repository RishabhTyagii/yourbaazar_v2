from datetime import datetime, timezone
from decimal import Decimal
from typing import Optional, List, Tuple
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from fastapi import HTTPException, status

from app.modules.coupons.models import Coupon, CouponUsage
from app.modules.coupons.schemas import CouponCreate, CouponValidateResponse

class CouponService:
    @staticmethod
    async def list_active_coupons(db: AsyncSession) -> List[Coupon]:
        now_utc = datetime.now(timezone.utc)
        stmt = (
            select(Coupon)
            .where(Coupon.is_active == True)
            .order_by(Coupon.created_at.desc())
        )
        result = await db.execute(stmt)
        return result.scalars().all()

    @staticmethod
    async def validate_and_calculate_discount(
        db: AsyncSession,
        code: str,
        cart_subtotal: Decimal,
        customer_id: Optional[int] = None,
    ) -> CouponValidateResponse:
        stmt = select(Coupon).where(Coupon.code == code.strip().upper(), Coupon.is_active == True)
        result = await db.execute(stmt)
        coupon = result.scalar_one_or_none()

        if not coupon:
            return CouponValidateResponse(
                valid=False,
                message="Invalid coupon code.",
                discount_amount=Decimal("0.00"),
            )

        now_utc = datetime.now(timezone.utc)
        if coupon.valid_from and coupon.valid_from > now_utc:
            return CouponValidateResponse(valid=False, message="Coupon has not started yet.", discount_amount=Decimal("0.00"))

        if coupon.valid_to and coupon.valid_to < now_utc:
            return CouponValidateResponse(valid=False, message="Coupon has expired.", discount_amount=Decimal("0.00"))

        if cart_subtotal < coupon.min_cart_value:
            return CouponValidateResponse(
                valid=False,
                message=f"Minimum order value of ₹{coupon.min_cart_value} required for this coupon.",
                discount_amount=Decimal("0.00"),
            )

        # Check total uses limit
        if coupon.max_uses:
            total_uses = (
                await db.execute(select(func.count(CouponUsage.id)).where(CouponUsage.coupon_id == coupon.id))
            ).scalar() or 0
            if total_uses >= coupon.max_uses:
                return CouponValidateResponse(valid=False, message="Coupon usage limit reached.", discount_amount=Decimal("0.00"))

        # Check user specific limit
        if customer_id and coupon.uses_per_user:
            user_uses = (
                await db.execute(
                    select(func.count(CouponUsage.id)).where(
                        CouponUsage.coupon_id == coupon.id,
                        CouponUsage.customer_id == customer_id,
                    )
                )
            ).scalar() or 0
            if user_uses >= coupon.uses_per_user:
                return CouponValidateResponse(valid=False, message="You have already used this coupon maximum allowed times.", discount_amount=Decimal("0.00"))

        # Calculate discount
        discount_amount = Decimal("0.00")
        if coupon.coupon_type == "PERCENT":
            discount_amount = (cart_subtotal * (coupon.discount_value or Decimal("0.00"))) / Decimal("100")
        elif coupon.coupon_type == "FIXED":
            discount_amount = min(cart_subtotal, coupon.discount_value or Decimal("0.00"))
        elif coupon.coupon_type == "FREE_SHIPPING":
            discount_amount = Decimal("0.00") # Handled by shipping fee waiver

        return CouponValidateResponse(
            valid=True,
            message=f"Coupon '{coupon.code}' applied successfully!",
            discount_amount=discount_amount,
            coupon_type=coupon.coupon_type,
        )
