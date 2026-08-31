from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from decimal import Decimal
from datetime import datetime

class CartItemAdd(BaseModel):
    product_id: int
    color_id: int
    variant_id: int
    quantity: int = Field(default=1, ge=1, le=50)

class CartItemUpdate(BaseModel):
    quantity: int = Field(..., ge=1, le=50)

class CartItemRead(BaseModel):
    id: Optional[int] = None
    product_id: int
    product_name: str
    product_slug: str
    thumbnail: Optional[str] = None
    color_id: int
    color_name: str
    variant_id: int
    size: str
    unit_price: Decimal
    quantity: int
    total_price: Decimal
    is_free: bool = False
    max_available_stock: int

    model_config = ConfigDict(from_attributes=True)

class CartRead(BaseModel):
    id: Optional[int] = None
    items: List[CartItemRead] = []
    subtotal: Decimal
    shipping_charge: Decimal
    discount_amount: Decimal = Decimal("0.00")
    final_total: Decimal
    total_items_count: int
    coupon_code: Optional[str] = None
    free_shipping_threshold: Decimal = Decimal("2600.00")
    amount_left_for_free_shipping: Decimal = Decimal("0.00")

class ApplyCouponRequest(BaseModel):
    coupon_code: str

class GuestCartSyncRequest(BaseModel):
    guest_session_id: str
