from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from datetime import datetime

class ReviewCreate(BaseModel):
    product_id: int
    rating: int = Field(..., ge=1, le=5)
    title: Optional[str] = None
    comment: str = Field(..., min_length=3)
    image1: Optional[str] = None
    image2: Optional[str] = None

class ReviewRead(BaseModel):
    id: int
    product_id: int
    customer_id: int
    customer_name: str
    rating: int
    title: Optional[str] = None
    comment: str
    image1: Optional[str] = None
    image2: Optional[str] = None
    is_verified_purchase: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class ProductReviewSummary(BaseModel):
    average_rating: float
    total_reviews: int
    reviews: List[ReviewRead] = []
