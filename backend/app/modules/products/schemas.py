from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from decimal import Decimal
from datetime import datetime

# --- Category & Hierarchy Schemas ---

class CategoryBase(BaseModel):
    name: str
    image: Optional[str] = None
    is_active: bool = True

class CategoryCreate(CategoryBase):
    pass

class CategoryRead(CategoryBase):
    id: int
    slug: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class SubCategoryBase(BaseModel):
    category_id: int
    name: str
    image: Optional[str] = None
    description: Optional[str] = None
    is_active: bool = True

class SubCategoryCreate(SubCategoryBase):
    pass

class SubCategoryRead(SubCategoryBase):
    id: int
    slug: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class ProductTypeBase(BaseModel):
    category_id: int
    subcategory_id: int
    name: str
    image: Optional[str] = None
    description: Optional[str] = None
    is_active: bool = True

class ProductTypeCreate(ProductTypeBase):
    pass

class ProductTypeRead(ProductTypeBase):
    id: int
    slug: str
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

# --- Variant & Color Schemas ---

class ProductVariantBase(BaseModel):
    size: str
    stock: int = Field(default=0, ge=0)
    price_before_discount: Decimal = Field(..., gt=0)
    discount: Decimal = Field(default=Decimal("0.00"), ge=0, le=100)
    price_we_buy: Optional[Decimal] = None

class ProductVariantCreate(ProductVariantBase):
    pass

class ProductVariantRead(ProductVariantBase):
    id: int
    color_id: int
    final_price: Decimal
    model_config = ConfigDict(from_attributes=True)

class ProductColorBase(BaseModel):
    color_name: str
    color_code: Optional[str] = None
    image_main: Optional[str] = None
    image1: Optional[str] = None
    image2: Optional[str] = None
    image3: Optional[str] = None

class ProductColorCreate(ProductColorBase):
    variants: List[ProductVariantCreate] = []

class ProductColorRead(ProductColorBase):
    id: int
    product_id: int
    variants: List[ProductVariantRead] = []
    model_config = ConfigDict(from_attributes=True)

# --- Product Schemas ---

class ProductBase(BaseModel):
    sku: str
    category_id: int
    subcategory_id: int
    product_type_id: Optional[int] = None
    name: str
    brand: Optional[str] = ""
    short_description: Optional[str] = None
    description: Optional[str] = None
    thumbnail: Optional[str] = None
    image: Optional[str] = None
    base_price: Optional[Decimal] = None
    shipping_charge: Decimal = Decimal("40.00")
    length_cm: float = 10.0
    width_cm: float = 10.0
    height_cm: float = 10.0
    weight_kg: float = 0.5
    is_available: bool = True
    cod_available: bool = True

class ProductCreate(ProductBase):
    colors: List[ProductColorCreate] = []

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    brand: Optional[str] = None
    short_description: Optional[str] = None
    description: Optional[str] = None
    thumbnail: Optional[str] = None
    image: Optional[str] = None
    base_price: Optional[Decimal] = None
    shipping_charge: Optional[Decimal] = None
    is_available: Optional[bool] = None
    cod_available: Optional[bool] = None

class ProductListRead(BaseModel):
    id: int
    sku: str
    name: str
    slug: str
    brand: Optional[str] = ""
    short_description: Optional[str] = None
    thumbnail: Optional[str] = None
    image: Optional[str] = None
    base_price: Optional[Decimal] = None
    shipping_charge: Decimal
    is_available: bool
    cod_available: bool
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class ProductDetailRead(ProductListRead):
    description: Optional[str] = None
    category_id: int
    subcategory_id: int
    product_type_id: Optional[int] = None
    length_cm: float
    width_cm: float
    height_cm: float
    weight_kg: float
    colors: List[ProductColorRead] = []
    model_config = ConfigDict(from_attributes=True)

class PaginatedProducts(BaseModel):
    total: int
    page: int
    limit: int
    total_pages: int
    items: List[ProductListRead]
