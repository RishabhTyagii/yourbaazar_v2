import strawberry
from typing import Optional, List
from decimal import Decimal
from strawberry.types import Info
from app.modules.coupons.services import CouponService

@strawberry.type
class CouponGQL:
    id: int
    code: str
    description: Optional[str]
    coupon_type: str
    discount_value: Optional[Decimal]
    min_cart_value: Decimal
    is_active: bool

@strawberry.type
class CouponQuery:
    @strawberry.field
    async def available_coupons(self, info: Info) -> List[CouponGQL]:
        db = info.context["db"]
        coupons = await CouponService.list_active_coupons(db)
        return [
            CouponGQL(
                id=c.id,
                code=c.code,
                description=c.description,
                coupon_type=c.coupon_type,
                discount_value=c.discount_value,
                min_cart_value=c.min_cart_value,
                is_active=c.is_active,
            )
            for c in coupons
        ]
