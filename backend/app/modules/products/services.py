import re
import unicodedata
from typing import Optional, List, Tuple
from decimal import Decimal
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, desc, asc, or_
from sqlalchemy.orm import selectinload
from fastapi import HTTPException, status

from app.modules.products.models import (
    Category,
    SubCategory,
    ProductType,
    Product,
    ProductColor,
    ProductVariant,
)
from app.modules.products.schemas import (
    CategoryCreate,
    SubCategoryCreate,
    ProductCreate,
    ProductUpdate,
)

def slugify(text: str) -> str:
    """Convert any string into a clean URL-friendly slug."""
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("ascii")
    text = re.sub(r"[^\w\s-]", "", text).strip().lower()
    return re.sub(r"[-\s]+", "-", text)

class ProductsService:
    @staticmethod
    async def list_categories(db: AsyncSession, only_active: bool = True) -> List[Category]:
        query = select(Category)
        if only_active:
            query = query.where(Category.is_active == True)
        query = query.order_by(Category.name.asc())
        result = await db.execute(query)
        return result.scalars().all()

    @staticmethod
    async def create_category(db: AsyncSession, data: CategoryCreate) -> Category:
        base_slug = slugify(data.name)
        slug = base_slug
        counter = 1
        while (await db.execute(select(Category).where(Category.slug == slug))).scalar_one_or_none():
            slug = f"{base_slug}-{counter}"
            counter += 1

        category = Category(
            name=data.name,
            slug=slug,
            image=data.image,
            is_active=data.is_active,
        )
        db.add(category)
        await db.commit()
        await db.refresh(category)
        return category

    @staticmethod
    async def list_products(
        db: AsyncSession,
        query_str: Optional[str] = None,
        category_slug: Optional[str] = None,
        brand: Optional[str] = None,
        min_price: Optional[Decimal] = None,
        max_price: Optional[Decimal] = None,
        sort_by: str = "newest",
        page: int = 1,
        limit: int = 20,
    ) -> Tuple[List[Product], int]:
        stmt = select(Product).where(Product.is_available == True)

        if category_slug:
            cat_result = await db.execute(select(Category).where(Category.slug == category_slug))
            cat = cat_result.scalar_one_or_none()
            if cat:
                stmt = stmt.where(Product.category_id == cat.id)

        if brand:
            stmt = stmt.where(Product.brand.ilike(f"%{brand}%"))

        if query_str:
            search_pattern = f"%{query_str}%"
            stmt = stmt.where(
                or_(
                    Product.name.ilike(search_pattern),
                    Product.brand.ilike(search_pattern),
                    Product.short_description.ilike(search_pattern),
                    Product.sku.ilike(search_pattern),
                )
            )

        if min_price is not None:
            stmt = stmt.where(Product.base_price >= min_price)
        if max_price is not None:
            stmt = stmt.where(Product.base_price <= max_price)

        # Count total
        count_stmt = select(func.count()).select_from(stmt.subquery())
        total_result = await db.execute(count_stmt)
        total = total_result.scalar() or 0

        # Sorting
        if sort_by == "price_asc":
            stmt = stmt.order_by(asc(Product.base_price))
        elif sort_by == "price_desc":
            stmt = stmt.order_by(desc(Product.base_price))
        else:
            stmt = stmt.order_by(desc(Product.created_at))

        # Pagination
        offset = (page - 1) * limit
        stmt = stmt.offset(offset).limit(limit)

        result = await db.execute(stmt)
        items = result.scalars().all()

        return items, total

    @staticmethod
    async def get_product_by_slug(db: AsyncSession, slug: str) -> Optional[Product]:
        stmt = (
            select(Product)
            .where(Product.slug == slug)
            .options(
                selectinload(Product.colors).selectinload(ProductColor.variants),
                selectinload(Product.category),
                selectinload(Product.subcategory),
            )
        )
        result = await db.execute(stmt)
        return result.scalar_one_or_none()

    @staticmethod
    async def get_product_by_id(db: AsyncSession, product_id: int) -> Optional[Product]:
        stmt = (
            select(Product)
            .where(Product.id == product_id)
            .options(
                selectinload(Product.colors).selectinload(ProductColor.variants)
            )
        )
        result = await db.execute(stmt)
        return result.scalar_one_or_none()

    @staticmethod
    async def create_product(db: AsyncSession, data: ProductCreate, seller_id: Optional[int] = None) -> Product:
        # Check SKU uniqueness
        sku_check = await db.execute(select(Product).where(Product.sku == data.sku))
        if sku_check.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"A product with SKU '{data.sku}' already exists."
            )

        base_slug = slugify(data.name)
        slug = base_slug
        counter = 1
        while (await db.execute(select(Product).where(Product.slug == slug))).scalar_one_or_none():
            slug = f"{base_slug}-{counter}"
            counter += 1

        product = Product(
            sku=data.sku,
            seller_id=seller_id,
            category_id=data.category_id,
            subcategory_id=data.subcategory_id,
            product_type_id=data.product_type_id,
            name=data.name,
            slug=slug,
            brand=data.brand,
            short_description=data.short_description,
            description=data.description,
            thumbnail=data.thumbnail,
            image=data.image,
            base_price=data.base_price,
            shipping_charge=data.shipping_charge,
            length_cm=data.length_cm,
            width_cm=data.width_cm,
            height_cm=data.height_cm,
            weight_kg=data.weight_kg,
            is_available=data.is_available,
            cod_available=data.cod_available,
        )
        db.add(product)
        await db.flush()

        # Add Colors and Variants
        for color_data in data.colors:
            color = ProductColor(
                product_id=product.id,
                color_name=color_data.color_name,
                color_code=color_data.color_code,
                image_main=color_data.image_main,
                image1=color_data.image1,
                image2=color_data.image2,
                image3=color_data.image3,
            )
            db.add(color)
            await db.flush()

            for var_data in color_data.variants:
                variant = ProductVariant(
                    color_id=color.id,
                    size=var_data.size,
                    stock=var_data.stock,
                    price_before_discount=var_data.price_before_discount,
                    discount=var_data.discount,
                    price_we_buy=var_data.price_we_buy,
                )
                db.add(variant)

        await db.commit()
        return await ProductsService.get_product_by_id(db, product.id)
