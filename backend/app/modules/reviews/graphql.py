import strawberry
from typing import Optional, List
from datetime import datetime
from strawberry.types import Info
from app.modules.reviews.services import ReviewService
from app.modules.reviews.schemas import ReviewCreate
from app.modules.accounts.models import Customer

@strawberry.type
class ReviewGQL:
    id: int
    product_id: int
    customer_name: str
    rating: int
    title: Optional[str]
    comment: str
    image1: Optional[str]
    image2: Optional[str]
    is_verified_purchase: bool
    created_at: datetime

@strawberry.type
class ProductReviewSummaryGQL:
    average_rating: float
    total_reviews: int
    reviews: List[ReviewGQL]

@strawberry.type
class ReviewQuery:
    @strawberry.field
    async def product_reviews(self, info: Info, product_id: int) -> ProductReviewSummaryGQL:
        db = info.context["db"]
        summary = await ReviewService.get_product_reviews(db, product_id)
        reviews_gql = [
            ReviewGQL(
                id=r.id,
                product_id=r.product_id,
                customer_name=r.customer_name,
                rating=r.rating,
                title=r.title,
                comment=r.comment,
                image1=r.image1,
                image2=r.image2,
                is_verified_purchase=r.is_verified_purchase,
                created_at=r.created_at,
            )
            for r in summary.reviews
        ]
        return ProductReviewSummaryGQL(
            average_rating=summary.average_rating,
            total_reviews=summary.total_reviews,
            reviews=reviews_gql,
        )

@strawberry.type
class ReviewMutation:
    @strawberry.mutation
    async def add_review(
        self,
        info: Info,
        product_id: int,
        rating: int,
        comment: str,
        title: Optional[str] = None,
    ) -> Optional[ReviewGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user:
            return None
        db = info.context["db"]
        req = ReviewCreate(product_id=product_id, rating=rating, comment=comment, title=title)
        rev = await ReviewService.add_review(db, current_user.id, req)
        return ReviewGQL(
            id=rev.id,
            product_id=rev.product_id,
            customer_name=current_user.full_name,
            rating=rev.rating,
            title=rev.title,
            comment=rev.comment,
            image1=rev.image1,
            image2=rev.image2,
            is_verified_purchase=rev.is_verified_purchase,
            created_at=rev.created_at,
        )
