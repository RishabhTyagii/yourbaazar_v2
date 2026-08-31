from fastapi import APIRouter, Depends, Query, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from decimal import Decimal
import math

from app.core.database import get_db
from app.modules.products.schemas import (
    CategoryRead,
    CategoryCreate,
    ProductListRead,
    ProductDetailRead,
    ProductCreate,
    PaginatedProducts,
)
from app.modules.products.services import ProductsService
from app.modules.accounts.dependencies import get_current_active_seller, get_current_user
from app.modules.accounts.models import Customer

router = APIRouter(prefix="/products", tags=["Product Catalog"])

@router.get("/categories", response_model=List[CategoryRead])
async def get_categories(
    db: AsyncSession = Depends(get_db),
):
    """Retrieve all active product categories."""
    return await ProductsService.list_categories(db)

@router.post("/categories", response_model=CategoryRead, status_code=status.HTTP_201_CREATED)
async def create_category(
    data: CategoryCreate,
    current_seller: Customer = Depends(get_current_active_seller),
    db: AsyncSession = Depends(get_db),
):
    """Create a new category (Seller/Admin permission required)."""
    return await ProductsService.create_category(db, data)

@router.get("/", response_model=PaginatedProducts)
async def list_products(
    q: Optional[str] = Query(None, description="Search term in title, brand, or SKU"),
    category: Optional[str] = Query(None, description="Category slug filter"),
    brand: Optional[str] = Query(None, description="Brand name filter"),
    min_price: Optional[Decimal] = Query(None, description="Minimum base price"),
    max_price: Optional[Decimal] = Query(None, description="Maximum base price"),
    sort: str = Query("newest", description="Sort order: newest, price_asc, price_desc"),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
):
    """List products with advanced multi-filter, search, and pagination."""
    items, total = await ProductsService.list_products(
        db=db,
        query_str=q,
        category_slug=category,
        brand=brand,
        min_price=min_price,
        max_price=max_price,
        sort_by=sort,
        page=page,
        limit=limit,
    )
    total_pages = math.ceil(total / limit) if total > 0 else 1

    return PaginatedProducts(
        total=total,
        page=page,
        limit=limit,
        total_pages=total_pages,
        items=items,
    )

@router.get("/{slug}", response_model=ProductDetailRead)
async def get_product_by_slug(
    slug: str,
    db: AsyncSession = Depends(get_db),
):
    """Get complete product details including colors, images, and sized variants."""
    product = await ProductsService.get_product_by_slug(db, slug)
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return product

@router.post("/", response_model=ProductDetailRead, status_code=status.HTTP_201_CREATED)
async def create_product(
    data: ProductCreate,
    current_seller: Customer = Depends(get_current_active_seller),
    db: AsyncSession = Depends(get_db),
):
    """Create a new product with colors and variants (Seller/Admin only)."""
    return await ProductsService.create_product(db, data, seller_id=current_seller.id)
