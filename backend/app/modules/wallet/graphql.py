import strawberry
from typing import Optional, List
from decimal import Decimal
from datetime import datetime
from strawberry.types import Info
from app.modules.wallet.services import WalletService
from app.modules.accounts.models import Customer

@strawberry.type
class WalletTxnGQL:
    id: int
    txn_type: str
    source: str
    amount: Decimal
    balance_after: Decimal
    status: str
    description: Optional[str]
    created_at: datetime

@strawberry.type
class WalletGQL:
    id: int
    available_balance: Decimal
    pending_balance: Decimal
    updated_at: datetime
    recent_transactions: List[WalletTxnGQL]

@strawberry.type
class WalletQuery:
    @strawberry.field
    async def my_wallet(self, info: Info) -> Optional[WalletGQL]:
        current_user: Optional[Customer] = info.context.get("current_user")
        if not current_user:
            return None
        db = info.context["db"]
        w = await WalletService.get_or_create_wallet(db, current_user.id)
        txns_gql = [
            WalletTxnGQL(
                id=t.id,
                txn_type=t.txn_type,
                source=t.source,
                amount=t.amount,
                balance_after=t.balance_after,
                status=t.status,
                description=t.description,
                created_at=t.created_at,
            )
            for t in w.transactions[:20]
        ]
        return WalletGQL(
            id=w.id,
            available_balance=w.available_balance,
            pending_balance=w.pending_balance,
            updated_at=w.updated_at,
            recent_transactions=txns_gql,
        )
