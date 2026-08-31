from typing import List, Tuple
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload
from fastapi import HTTPException, status

from app.modules.reviews.models import ProductReview
from app.modules.reviews.schemas import ReviewCreate, ReviewRead, ProductReviewSummary
from app.modules.orders.models import OrderItem, Order
from app.modules.accounts.models import Customer

class ReviewService:
    @staticmethod
    async def add_review(db: AsyncSession, customer_id: int, data: ReviewCreate) -> ProductReview:
        # Check if customer has purchased product
        purchase_stmt = (
            select(OrderItem)
            .join(Order, Order.id == OrderItem.order_id)
            .where(
                Order.customer_id == customer_id,
                OrderItem.product_id == data.product_id,
                Order.status.in_(["DELIVERED", "PROCESSING", "SHIPPED"])
            )
        )
        is_verified = bool((await db.execute(purchase_stmt)).scalars().first())

        new_review = ProductReview(
            product_id=data.product_id,
            customer_id=customer_id,
            rating=data.rating,
            title=data.title,
            comment=data.comment,
            image1=data.image1,
            image2=data.image2,
            is_verified_purchase=is_verified,
        )
        db.add(new_review)
        await db.commit()
        await db.refresh(new_review)
        return new_review

    @staticmethod
    async def get_product_reviews(db: AsyncSession, product_id: int) -> ProductReviewSummary:
        stmt = (
            select(ProductReview)
            .where(ProductReview.product_id == product_id)
            .options(selectinload(ProductReview.customer))
            .order_by(ProductReview.created_at.desc())
        )
        result = await db.execute(stmt)
        reviews = result.scalars().all()

        total = len(reviews)
        avg = sum(r.rating for r in reviews) / total if total > 0 else 0.0

        items = [
            ReviewRead(
                id=r.id,
                product_id=r.product_id,
                customer_id=r.customer_id,
                customer_name=r.customer.full_name if r.customer else "Customer",
                rating=r.rating,
                title=r.title,
                comment=r.comment,
                image1=r.image1,
                image2=r.image2,
                is_verified_purchase=r.is_verified_purchase,
                created_at=r.created_at,
            )
            for r in reviews
        ]

        return ProductReviewSummary(
            average_rating=round(avg, 1),
            total_reviews=total,
            reviews=items,
        )
