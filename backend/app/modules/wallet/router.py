from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.database import get_db
from app.modules.accounts.dependencies import get_current_user
from app.modules.accounts.models import Customer
from app.modules.wallet.schemas import (
    WalletRead,
    WithdrawalCreate,
    WithdrawalRead,
)
from app.modules.wallet.services import WalletService

router = APIRouter(prefix="/wallet", tags=["Wallet & Payouts"])

@router.get("/", response_model=WalletRead)
async def get_my_wallet(
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Retrieve customer's wallet balance and ledger transaction history."""
    wallet = await WalletService.get_or_create_wallet(db, current_user.id)
    return WalletRead(
        id=wallet.id,
        customer_id=wallet.customer_id,
        available_balance=wallet.available_balance,
        pending_balance=wallet.pending_balance,
        updated_at=wallet.updated_at,
        recent_transactions=wallet.transactions[:20],
    )

@router.post("/withdraw", response_model=WithdrawalRead, status_code=status.HTTP_201_CREATED)
async def request_payout(
    data: WithdrawalCreate,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Request a payout / withdrawal from available wallet balance."""
    return await WalletService.request_withdrawal(db, current_user.id, data)
