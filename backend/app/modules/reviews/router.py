from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.modules.reviews.schemas import ReviewCreate, ReviewRead, ProductReviewSummary
from app.modules.reviews.services import ReviewService
from app.modules.accounts.dependencies import get_current_user
from app.modules.accounts.models import Customer

router = APIRouter(prefix="/reviews", tags=["Product Reviews & Ratings"])

@router.get("/product/{product_id}", response_model=ProductReviewSummary)
async def get_reviews(
    product_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Get all reviews and aggregate rating summary for a product."""
    return await ReviewService.get_product_reviews(db, product_id)

@router.post("/", response_model=ReviewRead, status_code=status.HTTP_201_CREATED)
async def post_review(
    data: ReviewCreate,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Post a customer review (auto-tags verified purchase)."""
    review = await ReviewService.add_review(db, current_user.id, data)
    return ReviewRead(
        id=review.id,
        product_id=review.product_id,
        customer_id=review.customer_id,
        customer_name=current_user.full_name,
        rating=review.rating,
        title=review.title,
        comment=review.comment,
        image1=review.image1,
        image2=review.image2,
        is_verified_purchase=review.is_verified_purchase,
        created_at=review.created_at,
    )
