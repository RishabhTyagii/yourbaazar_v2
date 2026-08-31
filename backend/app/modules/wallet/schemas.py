from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from decimal import Decimal
from datetime import datetime

class WalletTransactionRead(BaseModel):
    id: int
    wallet_id: int
    order_id: Optional[int] = None
    txn_type: str
    source: str
    amount: Decimal
    balance_after: Decimal
    status: str
    reference_id: Optional[str] = None
    description: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class WalletRead(BaseModel):
    id: int
    customer_id: int
    available_balance: Decimal
    pending_balance: Decimal
    updated_at: datetime
    recent_transactions: List[WalletTransactionRead] = []

    model_config = ConfigDict(from_attributes=True)

class WithdrawalCreate(BaseModel):
    amount: Decimal = Field(..., gt=0)
    account_holder_name: Optional[str] = None
    bank_account_no: Optional[str] = None
    ifsc_code: Optional[str] = None
    upi_id: Optional[str] = None

class WithdrawalRead(BaseModel):
    id: int
    customer_id: int
    amount: Decimal
    status: str
    account_holder_name: Optional[str] = None
    bank_account_no: Optional[str] = None
    upi_id: Optional[str] = None
    admin_note: Optional[str] = None
    requested_at: datetime
    processed_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)
