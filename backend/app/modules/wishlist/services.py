from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from sqlalchemy.orm import selectinload
from fastapi import HTTPException, status

from app.modules.wishlist.models import Wishlist
from app.modules.wishlist.schemas import WishlistToggleRequest, WishlistItemRead, WishlistToggleResponse
from app.modules.products.models import Product

class WishlistService:
    @staticmethod
    async def list_wishlist(db: AsyncSession, customer_id: int) -> List[WishlistItemRead]:
        stmt = (
            select(Wishlist)
            .where(Wishlist.customer_id == customer_id)
            .options(
                selectinload(Wishlist.product),
                selectinload(Wishlist.color),
                selectinload(Wishlist.variant),
            )
            .order_by(Wishlist.created_at.desc())
        )
        result = await db.execute(stmt)
        items = result.scalars().all()

        output = []
        for item in items:
            p = item.product
            c = item.color
            v = item.variant
            if not p:
                continue
            output.append(
                WishlistItemRead(
                    id=item.id,
                    product_id=p.id,
                    product_name=p.name,
                    product_slug=p.slug,
                    thumbnail=p.thumbnail or (c.image_main if c else None),
                    base_price=v.final_price if v else p.base_price,
                    color_id=c.id if c else None,
                    color_name=c.color_name if c else None,
                    variant_id=v.id if v else None,
                    size=v.size if v else None,
                    created_at=item.created_at,
                )
            )
        return output

    @staticmethod
    async def toggle_wishlist(db: AsyncSession, customer_id: int, data: WishlistToggleRequest) -> WishlistToggleResponse:
        # Check if product exists
        prod = await db.execute(select(Product).where(Product.id == data.product_id))
        if not prod.scalar_one_or_none():
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found.")

        # Check existing
        stmt = (
            select(Wishlist)
            .where(
                Wishlist.customer_id == customer_id,
                Wishlist.product_id == data.product_id,
                Wishlist.color_id == data.color_id,
                Wishlist.variant_id == data.variant_id,
            )
        )
        result = await db.execute(stmt)
        existing = result.scalar_one_or_none()

        if existing:
            await db.delete(existing)
            await db.commit()
            return WishlistToggleResponse(
                success=True,
                is_in_wishlist=False,
                message="Removed from wishlist."
            )
        else:
            new_item = Wishlist(
                customer_id=customer_id,
                product_id=data.product_id,
                color_id=data.color_id,
                variant_id=data.variant_id,
            )
            db.add(new_item)
            await db.commit()
            return WishlistToggleResponse(
                success=True,
                is_in_wishlist=True,
                message="Added to wishlist."
            )
