from typing import Optional, List
from decimal import Decimal
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update
from sqlalchemy.orm import selectinload
from fastapi import HTTPException, status

from app.modules.wallet.models import Wallet, WalletTransaction, WithdrawalRequest
from app.modules.wallet.schemas import WithdrawalCreate, WalletRead, WalletTransactionRead

class WalletService:
    @staticmethod
    async def get_or_create_wallet(db: AsyncSession, customer_id: int) -> Wallet:
        stmt = (
            select(Wallet)
            .where(Wallet.customer_id == customer_id)
            .options(selectinload(Wallet.transactions))
        )
        result = await db.execute(stmt)
        wallet = result.scalar_one_or_none()

        if not wallet:
            wallet = Wallet(customer_id=customer_id, available_balance=Decimal("0.00"), pending_balance=Decimal("0.00"))
            db.add(wallet)
            await db.commit()
            result = await db.execute(stmt)
            wallet = result.scalar_one()

        return wallet

    @staticmethod
    async def credit_wallet(
        db: AsyncSession,
        customer_id: int,
        amount: Decimal,
        source: str,
        order_id: Optional[int] = None,
        description: Optional[str] = None,
    ) -> Wallet:
        wallet = await WalletService.get_or_create_wallet(db, customer_id)
        wallet.available_balance += amount

        txn = WalletTransaction(
            wallet_id=wallet.id,
            order_id=order_id,
            txn_type="CREDIT",
            source=source,
            amount=amount,
            balance_after=wallet.available_balance,
            status="SUCCESS",
            description=description or f"Wallet credited with ₹{amount}",
        )
        db.add(txn)
        await db.commit()
        await db.refresh(wallet)
        return wallet

    @staticmethod
    async def debit_wallet(
        db: AsyncSession,
        customer_id: int,
        amount: Decimal,
        source: str,
        order_id: Optional[int] = None,
        description: Optional[str] = None,
    ) -> Wallet:
        wallet = await WalletService.get_or_create_wallet(db, customer_id)
        if wallet.available_balance < amount:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Insufficient wallet balance. Available: ₹{wallet.available_balance}, Required: ₹{amount}"
            )

        wallet.available_balance -= amount

        txn = WalletTransaction(
            wallet_id=wallet.id,
            order_id=order_id,
            txn_type="DEBIT",
            source=source,
            amount=amount,
            balance_after=wallet.available_balance,
            status="SUCCESS",
            description=description or f"Wallet debited for ₹{amount}",
        )
        db.add(txn)
        await db.commit()
        await db.refresh(wallet)
        return wallet

    @staticmethod
    async def request_withdrawal(
        db: AsyncSession,
        customer_id: int,
        data: WithdrawalCreate,
    ) -> WithdrawalRequest:
        wallet = await WalletService.get_or_create_wallet(db, customer_id)
        if wallet.available_balance < data.amount:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Cannot withdraw ₹{data.amount}. Available balance is ₹{wallet.available_balance}."
            )

        # Deduct from available and move to pending
        wallet.available_balance -= data.amount
        wallet.pending_balance += data.amount

        withdrawal = WithdrawalRequest(
            customer_id=customer_id,
            amount=data.amount,
            account_holder_name=data.account_holder_name,
            bank_account_no=data.bank_account_no,
            ifsc_code=data.ifsc_code,
            upi_id=data.upi_id,
            status="REQUESTED",
        )
        db.add(withdrawal)

        txn = WalletTransaction(
            wallet_id=wallet.id,
            txn_type="HOLD",
            source="WITHDRAWAL",
            amount=data.amount,
            balance_after=wallet.available_balance,
            status="PENDING",
            description=f"Withdrawal request of ₹{data.amount} placed",
        )
        db.add(txn)

        await db.commit()
        await db.refresh(withdrawal)
        return withdrawal
