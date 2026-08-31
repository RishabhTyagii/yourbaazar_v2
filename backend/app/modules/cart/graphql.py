import strawberry
from typing import Optional, List
from decimal import Decimal
from strawberry.types import Info
from app.modules.cart.services import CartService
from app.modules.cart.schemas import CartItemAdd
from app.modules.accounts.models import Customer

@strawberry.type
class CartItemGQL:
    id: Optional[int]
    product_id: int
    product_name: str
    product_slug: str
    thumbnail: Optional[str]
    color_id: int
    color_name: str
    variant_id: int
    size: str
    unit_price: Decimal
    quantity: int
    total_price: Decimal
    is_free: bool
    max_available_stock: int

@strawberry.type
class CartGQL:
    id: Optional[int]
    items: List[CartItemGQL]
    subtotal: Decimal
    shipping_charge: Decimal
    discount_amount: Decimal
    final_total: Decimal
    total_items_count: int
    coupon_code: Optional[str]
    free_shipping_threshold: Decimal
    amount_left_for_free_shipping: Decimal

def to_cart_gql(cart_read) -> CartGQL:
    items_gql = [
        CartItemGQL(
            id=it.id,
            product_id=it.product_id,
            product_name=it.product_name,
            product_slug=it.product_slug,
            thumbnail=it.thumbnail,
            color_id=it.color_id,
            color_name=it.color_name,
            variant_id=it.variant_id,
            size=it.size,
            unit_price=it.unit_price,
            quantity=it.quantity,
            total_price=it.total_price,
            is_free=it.is_free,
            max_available_stock=it.max_available_stock,
        )
        for it in cart_read.items
    ]
    return CartGQL(
        id=cart_read.id,
        items=items_gql,
        subtotal=cart_read.subtotal,
        shipping_charge=cart_read.shipping_charge,
        discount_amount=cart_read.discount_amount,
        final_total=cart_read.final_total,
        total_items_count=cart_read.total_items_count,
        coupon_code=cart_read.coupon_code,
        free_shipping_threshold=cart_read.free_shipping_threshold,
        amount_left_for_free_shipping=cart_read.amount_left_for_free_shipping,
    )

@strawberry.type
class CartQuery:
    @strawberry.field
    async def my_cart(self, info: Info) -> Optional[CartGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user:
            return None
        db = info.context["db"]
        cart_read = await CartService.get_user_cart_read(db, current_user.id)
        return to_cart_gql(cart_read)

@strawberry.type
class CartMutation:
    @strawberry.mutation
    async def add_to_cart(
        self,
        info: Info,
        product_id: int,
        color_id: int,
        variant_id: int,
        quantity: int = 1,
    ) -> Optional[CartGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user:
            return None
        db = info.context["db"]
        data = CartItemAdd(
            product_id=product_id,
            color_id=color_id,
            variant_id=variant_id,
            quantity=quantity,
        )
        cart_read = await CartService.add_item_to_cart(db, current_user.id, data)
        return to_cart_gql(cart_read)
