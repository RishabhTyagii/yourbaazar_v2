from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from strawberry.fastapi import GraphQLRouter
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional

from app.core.config import settings
from app.core.database import engine, Base, AsyncSessionLocal, get_db
from app.core.redis import redis_client
from app.core.security import decode_token
from app.modules.accounts.models import Customer
from app.modules.accounts.router import router as accounts_router
from app.modules.products.router import router as products_router
from app.modules.cart.router import router as cart_router
from app.modules.wishlist.router import router as wishlist_router
from app.modules.orders.router import router as orders_router
from app.modules.wallet.router import router as wallet_router
from app.modules.coupons.router import router as coupons_router
from app.modules.reviews.router import router as reviews_router
from app.modules.seller.router import router as seller_router
from app.modules.basicinfo.router import router as basicinfo_router
from app.modules.media.router import router as media_router
from app.graphql_schema import schema
from sqlalchemy import select

# Import all models to ensure complete DB Schema discovery
import app.modules.accounts.models
import app.modules.products.models
import app.modules.cart.models
import app.modules.wishlist.models
import app.modules.orders.models
import app.modules.wallet.models
import app.modules.coupons.models
import app.modules.reviews.models
import app.modules.seller.models
import app.modules.basicinfo.models

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await redis_client.connect()
    # Auto-create tables in development mode
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    # Shutdown
    await redis_client.close()
    await engine.dispose()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Context dependency for GraphQL
async def get_graphql_context(
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    current_user: Optional[Customer] = None
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        token = auth_header.split(" ")[1]
        payload = decode_token(token)
        if payload and "sub" in payload:
            user_id = payload["sub"]
            result = await db.execute(select(Customer).where(Customer.id == int(user_id)))
            current_user = result.scalar_one_or_none()

    return {
        "request": request,
        "db": db,
        "current_user": current_user,
    }

# GraphQL Router
graphql_app = GraphQLRouter(
    schema,
    context_getter=get_graphql_context,
)

# Mount all REST Routers
app.include_router(accounts_router, prefix=settings.API_V1_STR)
app.include_router(products_router, prefix=settings.API_V1_STR)
app.include_router(cart_router, prefix=settings.API_V1_STR)
app.include_router(wishlist_router, prefix=settings.API_V1_STR)
app.include_router(orders_router, prefix=settings.API_V1_STR)
app.include_router(wallet_router, prefix=settings.API_V1_STR)
app.include_router(coupons_router, prefix=settings.API_V1_STR)
app.include_router(reviews_router, prefix=settings.API_V1_STR)
app.include_router(seller_router, prefix=settings.API_V1_STR)
app.include_router(basicinfo_router, prefix=settings.API_V1_STR)
app.include_router(media_router, prefix=settings.API_V1_STR)

# Mount GraphQL Endpoint
app.include_router(graphql_app, prefix="/graphql")

@app.get("/health", tags=["System"])
async def health_check():
    """Health check endpoint for Docker / Kubernetes / Cloud monitoring."""
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "environment": settings.ENVIRONMENT,
    }

@app.get("/", tags=["System"])
async def root():
    return {
        "message": "Welcome to YourBaazar High-Performance API V2",
        "docs": "/docs",
        "graphql": "/graphql",
    }
