from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from decimal import Decimal
from datetime import datetime

class CheckoutRequest(BaseModel):
    address_id: Optional[int] = None
    # Or manual address fallback
    full_name: Optional[str] = None
    phone_number: Optional[str] = None
    address_line1: Optional[str] = None
    address_line2: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    postal_code: Optional[str] = None
    payment_method: str = Field(default="COD", description="COD, RAZORPAY, WALLET")

class RazorpayVerifyRequest(BaseModel):
    order_id: int
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str

class OrderItemRead(BaseModel):
    id: int
    product_id: Optional[int] = None
    product_name: str
    product_slug: Optional[str] = None
    color_name: Optional[str] = None
    size: Optional[str] = None
    thumbnail: Optional[str] = None
    quantity: int
    unit_price: Decimal
    total_price: Decimal
    item_status: str

    model_config = ConfigDict(from_attributes=True)

class OrderRead(BaseModel):
    id: int
    order_number: str
    tracking_id: str
    customer_id: int
    customer_name: str
    customer_email: str
    customer_phone: str
    shipping_address: str
    shipping_city: str
    shipping_state: str
    shipping_postal_code: str
    status: str
    payment_method: str
    payment_status: str
    subtotal: Decimal
    shipping_cost: Decimal
    discount_amount: Decimal
    total_amount: Decimal
    razorpay_order_id: Optional[str] = None
    awb_code: Optional[str] = None
    courier_name: Optional[str] = None
    tracking_url: Optional[str] = None
    created_at: datetime
    items: List[OrderItemRead] = []

    model_config = ConfigDict(from_attributes=True)

class CheckoutResponse(BaseModel):
    order: OrderRead
    razorpay: Optional[dict] = None  # Contains razorpay_order_id, amount_in_paise, key_id if online payment
