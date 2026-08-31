from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from decimal import Decimal
from datetime import datetime

class CouponBase(BaseModel):
    code: str
    description: Optional[str] = None
    terms_conditions: Optional[str] = None
    image: Optional[str] = None
    coupon_type: str = Field(default="PERCENT", description="PERCENT, FIXED, FREE_SHIPPING, CASHBACK")
    discount_value: Optional[Decimal] = None
    min_cart_value: Decimal = Decimal("0.00")
    max_uses: Optional[int] = None
    uses_per_user: int = 1
    valid_from: Optional[datetime] = None
    valid_to: Optional[datetime] = None
    is_active: bool = True

class CouponCreate(CouponBase):
    pass

class CouponRead(CouponBase):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class CouponValidateRequest(BaseModel):
    code: str
    cart_subtotal: Decimal

class CouponValidateResponse(BaseModel):
    valid: bool
    message: str
    discount_amount: Decimal
    coupon_type: Optional[str] = None
