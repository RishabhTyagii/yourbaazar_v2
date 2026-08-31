from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Text, Numeric
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from decimal import Decimal
from app.core.database import Base

class SellerProfile(Base):
    __tablename__ = "seller_profiles"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    customer_id = Column(Integer, ForeignKey("customers.id", ondelete="CASCADE"), unique=True, nullable=False, index=True)
    
    store_name = Column(String(150), unique=True, index=True, nullable=False)
    business_email = Column(String(255), nullable=True)
    business_phone = Column(String(20), nullable=True)
    gst_number = Column(String(30), nullable=True)
    pan_number = Column(String(20), nullable=True)
    
    pickup_address = Column(Text, nullable=True)
    pickup_city = Column(String(100), nullable=True)
    pickup_state = Column(String(100), nullable=True)
    pickup_pincode = Column(String(20), nullable=True)
    
    bank_account_number = Column(String(50), nullable=True)
    bank_ifsc = Column(String(20), nullable=True)
    bank_account_name = Column(String(150), nullable=True)
    
    is_approved = Column(Boolean, default=True, nullable=False)
    commission_rate = Column(Numeric(5, 2), default=Decimal("5.00"), nullable=False)  # 5% default marketplace commission
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    customer = relationship("Customer")

    def __repr__(self):
        return f"<SellerProfile {self.store_name}>"
