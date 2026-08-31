from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from decimal import Decimal
from datetime import datetime

class SellerProfileCreate(BaseModel):
    store_name: str
    business_email: Optional[str] = None
    business_phone: Optional[str] = None
    gst_number: Optional[str] = None
    pan_number: Optional[str] = None
    pickup_address: Optional[str] = None
    pickup_city: Optional[str] = None
    pickup_state: Optional[str] = None
    pickup_pincode: Optional[str] = None
    bank_account_number: Optional[str] = None
    bank_ifsc: Optional[str] = None
    bank_account_name: Optional[str] = None

class SellerProfileRead(SellerProfileCreate):
    id: int
    customer_id: int
    is_approved: bool
    commission_rate: Decimal
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class SellerDashboardAnalytics(BaseModel):
    total_revenue: Decimal
    total_orders: int
    pending_orders: int
    delivered_orders: int
    total_products: int
    available_wallet_balance: Decimal
