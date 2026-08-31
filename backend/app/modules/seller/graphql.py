import strawberry
from typing import Optional
from decimal import Decimal
from strawberry.types import Info
from app.modules.seller.services import SellerService
from app.modules.accounts.models import Customer

@strawberry.type
class SellerAnalyticsGQL:
    total_revenue: Decimal
    total_orders: int
    pending_orders: int
    delivered_orders: int
    total_products: int
    available_wallet_balance: Decimal

@strawberry.type
class SellerQuery:
    @strawberry.field
    async def seller_analytics(self, info: Info) -> Optional[SellerAnalyticsGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user or not current_user.is_seller:
            return None
        db = info.context["db"]
        res = await SellerService.get_dashboard_analytics(db, current_user.id)
        return SellerAnalyticsGQL(
            total_revenue=res.total_revenue,
            total_orders=res.total_orders,
            pending_orders=res.pending_orders,
            delivered_orders=res.delivered_orders,
            total_products=res.total_products,
            available_wallet_balance=res.available_wallet_balance,
        )
