from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Text, Numeric, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from decimal import Decimal
from app.core.database import Base

class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), nullable=False, unique=True, index=True)
    slug = Column(String(120), nullable=False, unique=True, index=True)
    image = Column(String(500), nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    subcategories = relationship("SubCategory", back_populates="category", cascade="all, delete-orphan")
    products = relationship("Product", back_populates="category")

    def __repr__(self):
        return f"<Category {self.name}>"

class SubCategory(Base):
    __tablename__ = "subcategories"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    category_id = Column(Integer, ForeignKey("categories.id", ondelete="CASCADE"), nullable=False, index=True)
    name = Column(String(100), nullable=False, index=True)
    slug = Column(String(120), nullable=False, unique=True, index=True)
    image = Column(String(500), nullable=True)
    description = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    category = relationship("Category", back_populates="subcategories")
    product_types = relationship("ProductType", back_populates="subcategory", cascade="all, delete-orphan")
    products = relationship("Product", back_populates="subcategory")

    def __repr__(self):
        return f"<SubCategory {self.name}>"

class ProductType(Base):
    __tablename__ = "product_types"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    category_id = Column(Integer, ForeignKey("categories.id", ondelete="CASCADE"), nullable=False, index=True)
    subcategory_id = Column(Integer, ForeignKey("subcategories.id", ondelete="CASCADE"), nullable=False, index=True)
    name = Column(String(100), nullable=False, index=True)
    slug = Column(String(120), nullable=False, unique=True, index=True)
    image = Column(String(500), nullable=True)
    description = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    subcategory = relationship("SubCategory", back_populates="product_types")
    products = relationship("Product", back_populates="product_type")

    def __repr__(self):
        return f"<ProductType {self.name}>"

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    sku = Column(String(100), nullable=False, unique=True, index=True)
    seller_id = Column(Integer, ForeignKey("customers.id", ondelete="SET NULL"), nullable=True, index=True)
    category_id = Column(Integer, ForeignKey("categories.id", ondelete="CASCADE"), nullable=False, index=True)
    subcategory_id = Column(Integer, ForeignKey("subcategories.id", ondelete="CASCADE"), nullable=False, index=True)
    product_type_id = Column(Integer, ForeignKey("product_types.id", ondelete="SET NULL"), nullable=True, index=True)
    
    name = Column(String(200), nullable=False, index=True)
    slug = Column(String(220), nullable=False, unique=True, index=True)
    brand = Column(String(100), nullable=True, index=True, default="")
    short_description = Column(String(300), nullable=True)
    description = Column(Text, nullable=True)
    
    thumbnail = Column(String(500), nullable=True)
    image = Column(String(500), nullable=True)
    
    base_price = Column(Numeric(10, 2), nullable=True)
    shipping_charge = Column(Numeric(10, 2), default=Decimal("40.00"), nullable=False)
    
    # Package Dimensions for Logistics (Shiprocket)
    length_cm = Column(Float, default=10.0, nullable=False)
    width_cm = Column(Float, default=10.0, nullable=False)
    height_cm = Column(Float, default=10.0, nullable=False)
    weight_kg = Column(Float, default=0.5, nullable=False)
    
    is_available = Column(Boolean, default=True, nullable=False)
    cod_available = Column(Boolean, default=True, nullable=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

    category = relationship("Category", back_populates="products")
    subcategory = relationship("SubCategory", back_populates="products")
    product_type = relationship("ProductType", back_populates="products")
    colors = relationship("ProductColor", back_populates="product", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Product {self.name} (SKU: {self.sku})>"

class ProductColor(Base):
    __tablename__ = "product_colors"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    product_id = Column(Integer, ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True)
    color_name = Column(String(50), nullable=False)
    color_code = Column(String(10), nullable=True)  # Hex code e.g. #FF0000
    
    image_main = Column(String(500), nullable=True)
    image1 = Column(String(500), nullable=True)
    image2 = Column(String(500), nullable=True)
    image3 = Column(String(500), nullable=True)

    product = relationship("Product", back_populates="colors")
    variants = relationship("ProductVariant", back_populates="color", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<ProductColor {self.color_name}>"

class ProductVariant(Base):
    __tablename__ = "product_variants"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    color_id = Column(Integer, ForeignKey("product_colors.id", ondelete="CASCADE"), nullable=False, index=True)
    size = Column(String(50), nullable=False)  # S, M, L, XL, 8, 9, etc.
    stock = Column(Integer, default=0, nullable=False)
    
    price_before_discount = Column(Numeric(10, 2), nullable=False)
    discount = Column(Numeric(5, 2), default=Decimal("0.00"), nullable=False) # % discount
    price_we_buy = Column(Numeric(10, 2), nullable=True) # Purchase cost for margin calculations

    color = relationship("ProductColor", back_populates="variants")

    def __repr__(self):
        return f"<ProductVariant {self.size} - ₹{self.price_before_discount}>"

    @property
    def final_price(self) -> Decimal:
        if not self.price_before_discount:
            return Decimal("0.00")
        disc = self.discount or Decimal("0.00")
        return self.price_before_discount * (Decimal("1") - disc / Decimal("100"))
