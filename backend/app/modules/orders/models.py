import uuid
from datetime import datetime, timezone
from decimal import Decimal
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Numeric, Text, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base

def generate_order_number() -> str:
    date_part = datetime.now(timezone.utc).strftime("%Y%m%d")
    unique_part = uuid.uuid4().hex[:6].upper()
    return f"ORD-{date_part}-{unique_part}"

def generate_tracking_id() -> str:
    return str(uuid.uuid4())[:12].upper()

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    order_number = Column(String(30), unique=True, index=True, default=generate_order_number, nullable=False)
    tracking_id = Column(String(30), unique=True, index=True, default=generate_tracking_id, nullable=False)
    customer_id = Column(Integer, ForeignKey("customers.id", ondelete="CASCADE"), nullable=False, index=True)
    
    # Customer Details Snapshot
    customer_name = Column(String(150), nullable=False)
    customer_email = Column(String(255), nullable=False)
    customer_phone = Column(String(20), nullable=False)
    
    # Delivery Address Snapshot
    shipping_address = Column(Text, nullable=False)
    shipping_city = Column(String(100), nullable=False)
    shipping_state = Column(String(100), nullable=False)
    shipping_postal_code = Column(String(20), nullable=False, index=True)
    shipping_country = Column(String(100), default="India", nullable=False)

    # Order Status: PENDING, PROCESSING, SHIPPED, OUT_FOR_DELIVERY, DELIVERED, CANCELLED, RETURNED, REFUNDED
    status = Column(String(30), default="PENDING", nullable=False, index=True)
    
    # Payment Info
    payment_method = Column(String(20), default="COD", nullable=False)  # COD, RAZORPAY, WALLET
    payment_status = Column(String(20), default="PENDING", nullable=False, index=True)  # PENDING, COMPLETED, FAILED, REFUNDED
    razorpay_order_id = Column(String(100), nullable=True, index=True)
    razorpay_payment_id = Column(String(100), nullable=True)
    razorpay_signature = Column(String(255), nullable=True)
    
    # Financials
    subtotal = Column(Numeric(12, 2), default=Decimal("0.00"), nullable=False)
    shipping_cost = Column(Numeric(10, 2), default=Decimal("0.00"), nullable=False)
    discount_amount = Column(Numeric(10, 2), default=Decimal("0.00"), nullable=False)
    total_amount = Column(Numeric(12, 2), default=Decimal("0.00"), nullable=False)

    # Logistics & Tracking (Shiprocket)
    shipping_provider = Column(String(50), nullable=True)
    awb_code = Column(String(100), nullable=True, index=True)
    courier_name = Column(String(100), nullable=True)
    tracking_url = Column(String(500), nullable=True)
    shipment_id = Column(String(100), nullable=True)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    delivered_at = Column(DateTime(timezone=True), nullable=True)

    customer = relationship("Customer")
    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Order {self.order_number} - ₹{self.total_amount}>"

class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    order_id = Column(Integer, ForeignKey("orders.id", ondelete="CASCADE"), nullable=False, index=True)
    product_id = Column(Integer, ForeignKey("products.id", ondelete="SET NULL"), nullable=True, index=True)
    color_id = Column(Integer, ForeignKey("product_colors.id", ondelete="SET NULL"), nullable=True)
    variant_id = Column(Integer, ForeignKey("product_variants.id", ondelete="SET NULL"), nullable=True)
    seller_id = Column(Integer, ForeignKey("customers.id", ondelete="SET NULL"), nullable=True, index=True)

    # Snapshot data in case product details change later
    product_name = Column(String(200), nullable=False)
    product_slug = Column(String(220), nullable=True)
    color_name = Column(String(50), nullable=True)
    size = Column(String(50), nullable=True)
    thumbnail = Column(String(500), nullable=True)
    
    quantity = Column(Integer, default=1, nullable=False)
    unit_price = Column(Numeric(10, 2), nullable=False)
    total_price = Column(Numeric(12, 2), nullable=False)
    is_free = Column(Boolean, default=False, nullable=False)
    item_status = Column(String(30), default="PENDING", nullable=False)

    order = relationship("Order", back_populates="items")
    product = relationship("Product")
    color = relationship("ProductColor")
    variant = relationship("ProductVariant")
    seller = relationship("Customer", foreign_keys=[seller_id])

    def __repr__(self):
        return f"<OrderItem {self.product_name} x{self.quantity}>"
