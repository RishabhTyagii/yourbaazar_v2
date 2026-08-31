from pydantic import BaseModel, ConfigDict
from typing import Optional
from decimal import Decimal
from datetime import datetime

class WishlistToggleRequest(BaseModel):
    product_id: int
    color_id: Optional[int] = None
    variant_id: Optional[int] = None

class WishlistItemRead(BaseModel):
    id: int
    product_id: int
    product_name: str
    product_slug: str
    thumbnail: Optional[str] = None
    base_price: Optional[Decimal] = None
    color_id: Optional[int] = None
    color_name: Optional[str] = None
    variant_id: Optional[int] = None
    size: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class WishlistToggleResponse(BaseModel):
    success: bool
    is_in_wishlist: bool
    message: str
