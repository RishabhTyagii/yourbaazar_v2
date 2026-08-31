import strawberry
from typing import Optional, List
from decimal import Decimal
from strawberry.types import Info
from app.modules.wishlist.services import WishlistService
from app.modules.wishlist.schemas import WishlistToggleRequest
from app.modules.accounts.models import Customer

@strawberry.type
class WishlistItemGQL:
    id: int
    product_id: int
    product_name: str
    product_slug: str
    thumbnail: Optional[str]
    base_price: Optional[Decimal]
    color_id: Optional[int]
    color_name: Optional[str]
    variant_id: Optional[int]
    size: Optional[str]

@strawberry.type
class WishlistToggleGQL:
    success: bool
    is_in_wishlist: bool
    message: str

@strawberry.type
class WishlistQuery:
    @strawberry.field
    async def my_wishlist(self, info: Info) -> List[WishlistItemGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user:
            return []
        db = info.context["db"]
        items = await WishlistService.list_wishlist(db, current_user.id)
        return [
            WishlistItemGQL(
                id=i.id,
                product_id=i.product_id,
                product_name=i.product_name,
                product_slug=i.product_slug,
                thumbnail=i.thumbnail,
                base_price=i.base_price,
                color_id=i.color_id,
                color_name=i.color_name,
                variant_id=i.variant_id,
                size=i.size,
            )
            for i in items
        ]

@strawberry.type
class WishlistMutation:
    @strawberry.mutation
    async def toggle_wishlist(
        self,
        info: Info,
        product_id: int,
        color_id: Optional[int] = None,
        variant_id: Optional[int] = None,
    ) -> Optional[WishlistToggleGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user:
            return None
        db = info.context["db"]
        data = WishlistToggleRequest(product_id=product_id, color_id=color_id, variant_id=variant_id)
        res = await WishlistService.toggle_wishlist(db, current_user.id, data)
        return WishlistToggleGQL(
            success=res.success,
            is_in_wishlist=res.is_in_wishlist,
            message=res.message,
        )
