from decimal import Decimal
from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from fastapi import HTTPException, status

from app.modules.seller.models import SellerProfile
from app.modules.seller.schemas import SellerProfileCreate, SellerDashboardAnalytics
from app.modules.accounts.models import Customer
from app.modules.products.models import Product
from app.modules.orders.models import OrderItem, Order
from app.modules.wallet.services import WalletService

class SellerService:
    @staticmethod
    async def get_or_create_seller_profile(
        db: AsyncSession,
        customer: Customer,
        data: Optional[SellerProfileCreate] = None,
    ) -> SellerProfile:
        stmt = select(SellerProfile).where(SellerProfile.customer_id == customer.id)
        result = await db.execute(stmt)
        profile = result.scalar_one_or_none()

        if not profile and data:
            profile = SellerProfile(
                customer_id=customer.id,
                **data.model_dump()
            )
            customer.is_seller = True
            db.add(profile)
            await db.commit()
            await db.refresh(profile)

        return profile

    @staticmethod
    async def get_dashboard_analytics(db: AsyncSession, seller_id: int) -> SellerDashboardAnalytics:
        # Total products
        total_prod_stmt = select(func.count(Product.id)).where(Product.seller_id == seller_id)
        total_products = (await db.execute(total_prod_stmt)).scalar() or 0

        # Seller Order Items
        items_stmt = (
            select(OrderItem)
            .where(OrderItem.seller_id == seller_id)
        )
        items_res = await db.execute(items_stmt)
        items = items_res.scalars().all()

        total_orders = len(items)
        pending_orders = sum(1 for i in items if i.item_status in ["PENDING", "PROCESSING"])
        delivered_orders = sum(1 for i in items if i.item_status == "DELIVERED")
        total_revenue = sum(i.total_price for i in items)

        # Wallet balance
        wallet = await WalletService.get_or_create_wallet(db, seller_id)

        return SellerDashboardAnalytics(
            total_revenue=total_revenue,
            total_orders=total_orders,
            pending_orders=pending_orders,
            delivered_orders=delivered_orders,
            total_products=total_products,
            available_wallet_balance=wallet.available_balance,
        )
