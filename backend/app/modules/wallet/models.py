from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Numeric, Text, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from decimal import Decimal
from app.core.database import Base

class Wallet(Base):
    __tablename__ = "wallets"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    customer_id = Column(Integer, ForeignKey("customers.id", ondelete="CASCADE"), unique=True, nullable=False, index=True)
    available_balance = Column(Numeric(12, 2), default=Decimal("0.00"), nullable=False)
    pending_balance = Column(Numeric(12, 2), default=Decimal("0.00"), nullable=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    customer = relationship("Customer")
    transactions = relationship("WalletTransaction", back_populates="wallet", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Wallet customer_id={self.customer_id} balance={self.available_balance}>"

class WalletTransaction(Base):
    __tablename__ = "wallet_transactions"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    wallet_id = Column(Integer, ForeignKey("wallets.id", ondelete="CASCADE"), nullable=False, index=True)
    order_id = Column(Integer, ForeignKey("orders.id", ondelete="SET NULL"), nullable=True, index=True)
    
    txn_type = Column(String(20), nullable=False)  # CREDIT, DEBIT, HOLD, RELEASE, REVERT
    source = Column(String(30), nullable=False)    # ORDER_PAYMENT, ORDER_SETTLEMENT, WITHDRAWAL, REFUND, CASHBACK
    amount = Column(Numeric(12, 2), nullable=False)
    balance_after = Column(Numeric(12, 2), nullable=False)
    status = Column(String(20), default="SUCCESS", nullable=False)  # SUCCESS, PENDING, FAILED
    reference_id = Column(String(100), nullable=True)
    description = Column(String(255), nullable=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    wallet = relationship("Wallet", back_populates="transactions")
    order = relationship("Order")

    def __repr__(self):
        return f"<WalletTxn {self.txn_type} ₹{self.amount} -> {self.status}>"

class WithdrawalRequest(Base):
    __tablename__ = "withdrawal_requests"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    customer_id = Column(Integer, ForeignKey("customers.id", ondelete="CASCADE"), nullable=False, index=True)
    amount = Column(Numeric(12, 2), nullable=False)
    
    account_holder_name = Column(String(150), nullable=True)
    bank_account_no = Column(String(50), nullable=True)
    ifsc_code = Column(String(20), nullable=True)
    upi_id = Column(String(100), nullable=True)
    
    status = Column(String(20), default="REQUESTED", nullable=False)  # REQUESTED, PROCESSING, COMPLETED, REJECTED
    admin_note = Column(Text, nullable=True)
    
    requested_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    processed_at = Column(DateTime(timezone=True), nullable=True)

    customer = relationship("Customer")

    def __repr__(self):
        return f"<WithdrawalRequest customer_id={self.customer_id} ₹{self.amount} ({self.status})>"
