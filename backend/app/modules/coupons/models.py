from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Numeric, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from decimal import Decimal
from app.core.database import Base

class Coupon(Base):
    __tablename__ = "coupons"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    code = Column(String(50), unique=True, index=True, nullable=False)
    description = Column(String(255), nullable=True)
    terms_conditions = Column(Text, nullable=True)
    image = Column(String(500), nullable=True)
    
    # Type: PERCENT, FIXED, FREE_SHIPPING, CASHBACK
    coupon_type = Column(String(30), default="PERCENT", nullable=False)
    discount_value = Column(Numeric(10, 2), nullable=True)
    min_cart_value = Column(Numeric(10, 2), default=Decimal("0.00"), nullable=False)
    max_uses = Column(Integer, nullable=True)
    uses_per_user = Column(Integer, default=1, nullable=False)
    
    valid_from = Column(DateTime(timezone=True), nullable=True)
    valid_to = Column(DateTime(timezone=True), nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    usages = relationship("CouponUsage", back_populates="coupon", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Coupon {self.code} ({self.coupon_type})>"

class CouponUsage(Base):
    __tablename__ = "coupon_usages"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    coupon_id = Column(Integer, ForeignKey("coupons.id", ondelete="CASCADE"), nullable=False, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id", ondelete="CASCADE"), nullable=False, index=True)
    order_id = Column(Integer, ForeignKey("orders.id", ondelete="SET NULL"), nullable=True, index=True)
    discount_applied = Column(Numeric(10, 2), default=Decimal("0.00"), nullable=False)
    used_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    coupon = relationship("Coupon", back_populates="usages")
    customer = relationship("Customer")
    order = relationship("Order")

    def __repr__(self):
        return f"<CouponUsage coupon_id={self.coupon_id} customer_id={self.customer_id}>"
