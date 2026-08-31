import strawberry
from typing import Optional, List
from decimal import Decimal
from datetime import datetime
from strawberry.types import Info
from app.modules.orders.services import OrderService
from app.modules.orders.schemas import CheckoutRequest
from app.modules.accounts.models import Customer

@strawberry.type
class OrderItemGQL:
    id: int
    product_name: str
    color_name: Optional[str]
    size: Optional[str]
    thumbnail: Optional[str]
    quantity: int
    unit_price: Decimal
    total_price: Decimal
    item_status: str

@strawberry.type
class OrderGQL:
    id: int
    order_number: str
    tracking_id: str
    customer_name: str
    status: str
    payment_method: str
    payment_status: str
    subtotal: Decimal
    shipping_cost: Decimal
    discount_amount: Decimal
    total_amount: Decimal
    awb_code: Optional[str]
    courier_name: Optional[str]
    tracking_url: Optional[str]
    created_at: datetime
    items: List[OrderItemGQL]

def to_order_gql(o) -> OrderGQL:
    items_gql = [
        OrderItemGQL(
            id=it.id,
            product_name=it.product_name,
            color_name=it.color_name,
            size=it.size,
            thumbnail=it.thumbnail,
            quantity=it.quantity,
            unit_price=it.unit_price,
            total_price=it.total_price,
            item_status=it.item_status,
        )
        for it in o.items
    ]
    return OrderGQL(
        id=o.id,
        order_number=o.order_number,
        tracking_id=o.tracking_id,
        customer_name=o.customer_name,
        status=o.status,
        payment_method=o.payment_method,
        payment_status=o.payment_status,
        subtotal=o.subtotal,
        shipping_cost=o.shipping_cost,
        discount_amount=o.discount_amount,
        total_amount=o.total_amount,
        awb_code=o.awb_code,
        courier_name=o.courier_name,
        tracking_url=o.tracking_url,
        created_at=o.created_at,
        items=items_gql,
    )

@strawberry.type
class OrderQuery:
    @strawberry.field
    async def my_orders(self, info: Info) -> List[OrderGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user:
            return []
        db = info.context["db"]
        orders = await OrderService.get_customer_orders(db, current_user.id)
        return [to_order_gql(o) for o in orders]

    @strawberry.field
    async def order_detail(self, info: Info, order_id: int) -> Optional[OrderGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user:
            return None
        db = info.context["db"]
        order = await OrderService.get_order_by_id(db, order_id)
        if not order or order.customer_id != current_user.id:
            return None
        return to_order_gql(order)

@strawberry.type
class OrderMutation:
    @strawberry.mutation
    async def checkout(
        self,
        info: Info,
        address_id: Optional[int] = None,
        payment_method: str = "COD",
    ) -> Optional[OrderGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user:
            return None
        db = info.context["db"]
        req = CheckoutRequest(address_id=address_id, payment_method=payment_method)
        resp = await OrderService.create_order(db, current_user, req)
        return to_order_gql(resp.order)
