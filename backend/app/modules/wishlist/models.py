from sqlalchemy import Column, Integer, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base

class Wishlist(Base):
    __tablename__ = "wishlists"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    customer_id = Column(Integer, ForeignKey("customers.id", ondelete="CASCADE"), nullable=False, index=True)
    product_id = Column(Integer, ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True)
    color_id = Column(Integer, ForeignKey("product_colors.id", ondelete="SET NULL"), nullable=True)
    variant_id = Column(Integer, ForeignKey("product_variants.id", ondelete="SET NULL"), nullable=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    __table_args__ = (
        UniqueConstraint("customer_id", "product_id", "color_id", "variant_id", name="uq_wishlist_customer_product_variant"),
    )

    customer = relationship("Customer")
    product = relationship("Product")
    color = relationship("ProductColor")
    variant = relationship("ProductVariant")

    def __repr__(self):
        return f"<Wishlist customer_id={self.customer_id} product_id={self.product_id}>"
