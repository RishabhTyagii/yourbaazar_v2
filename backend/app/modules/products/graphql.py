import strawberry
from typing import Optional, List
from decimal import Decimal
from strawberry.types import Info
from app.modules.products.services import ProductsService

@strawberry.type
class CategoryGQL:
    id: int
    name: str
    slug: str
    image: Optional[str]
    is_active: bool

@strawberry.type
class ProductVariantGQL:
    id: int
    size: str
    stock: int
    price_before_discount: Decimal
    discount: Decimal
    final_price: Decimal

@strawberry.type
class ProductColorGQL:
    id: int
    color_name: str
    color_code: Optional[str]
    image_main: Optional[str]
    image1: Optional[str]
    image2: Optional[str]
    image3: Optional[str]
    variants: List[ProductVariantGQL]

@strawberry.type
class ProductGQL:
    id: int
    sku: str
    name: str
    slug: str
    brand: Optional[str]
    short_description: Optional[str]
    description: Optional[str]
    thumbnail: Optional[str]
    image: Optional[str]
    base_price: Optional[Decimal]
    shipping_charge: Decimal
    is_available: bool
    cod_available: bool
    colors: List[ProductColorGQL]

@strawberry.type
class PaginatedProductsGQL:
    total: int
    page: int
    limit: int
    items: List[ProductGQL]

@strawberry.type
class ProductQuery:
    @strawberry.field
    async def categories(self, info: Info) -> List[CategoryGQL]:
        db = info.context["db"]
        cats = await ProductsService.list_categories(db)
        return [
            CategoryGQL(
                id=c.id,
                name=c.name,
                slug=c.slug,
                image=c.image,
                is_active=c.is_active,
            )
            for c in cats
        ]

    @strawberry.field
    async def products(
        self,
        info: Info,
        query: Optional[str] = None,
        category: Optional[str] = None,
        brand: Optional[str] = None,
        min_price: Optional[Decimal] = None,
        max_price: Optional[Decimal] = None,
        page: int = 1,
        limit: int = 20,
    ) -> PaginatedProductsGQL:
        db = info.context["db"]
        items, total = await ProductsService.list_products(
            db=db,
            query_str=query,
            category_slug=category,
            brand=brand,
            min_price=min_price,
            max_price=max_price,
            page=page,
            limit=limit,
        )

        gql_items = []
        for p in items:
            gql_items.append(
                ProductGQL(
                    id=p.id,
                    sku=p.sku,
                    name=p.name,
                    slug=p.slug,
                    brand=p.brand,
                    short_description=p.short_description,
                    description=p.description,
                    thumbnail=p.thumbnail,
                    image=p.image,
                    base_price=p.base_price,
                    shipping_charge=p.shipping_charge,
                    is_available=p.is_available,
                    cod_available=p.cod_available,
                    colors=[],
                )
            )

        return PaginatedProductsGQL(
            total=total,
            page=page,
            limit=limit,
            items=gql_items,
        )

    @strawberry.field
    async def product(self, info: Info, slug: str) -> Optional[ProductGQL]:
        db = info.context["db"]
        p = await ProductsService.get_product_by_slug(db, slug)
        if not p:
            return None

        colors_gql = []
        for c in p.colors:
            variants_gql = [
                ProductVariantGQL(
                    id=v.id,
                    size=v.size,
                    stock=v.stock,
                    price_before_discount=v.price_before_discount,
                    discount=v.discount,
                    final_price=v.final_price,
                )
                for v in c.variants
            ]
            colors_gql.append(
                ProductColorGQL(
                    id=c.id,
                    color_name=c.color_name,
                    color_code=c.color_code,
                    image_main=c.image_main,
                    image1=c.image1,
                    image2=c.image2,
                    image3=c.image3,
                    variants=variants_gql,
                )
            )

        return ProductGQL(
            id=p.id,
            sku=p.sku,
            name=p.name,
            slug=p.slug,
            brand=p.brand,
            short_description=p.short_description,
            description=p.description,
            thumbnail=p.thumbnail,
            image=p.image,
            base_price=p.base_price,
            shipping_charge=p.shipping_charge,
            is_available=p.is_available,
            cod_available=p.cod_available,
            colors=colors_gql,
        )
