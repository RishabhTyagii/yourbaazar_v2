import asyncio
import datetime
from decimal import Decimal
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import engine, Base, AsyncSessionLocal
from app.core.security import get_password_hash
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

from app.modules.accounts.models import Customer, CustomerAddress
from app.modules.seller.models import SellerProfile
from app.modules.products.models import Category, SubCategory, ProductType, Product, ProductColor, ProductVariant
from app.modules.coupons.models import Coupon
from app.modules.wallet.models import Wallet

async def seed_database():
    print("[SEED] Initializing Database Tables...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as db:
        # 1. Check if already seeded
        result = await db.execute(select(Category))
        if result.scalars().first():
            print("[SEED] Database already has data. Skipping duplicate seed.")
            return

        print("[SEED] Seeding Dedicated Admin, Seller & Customer Accounts...")
        
        # 1. Admin Account
        admin_pwd = get_password_hash("admin123")
        admin_user = Customer(
            first_name="Admin",
            last_name="Superuser",
            username="admin",
            email="admin@yourbaazar.com",
            hashed_password=admin_pwd,
            phone_number="+91 99999 00001",
            is_active=True,
            is_verified=True,
            is_superuser=True,
            is_seller=False,
        )
        db.add(admin_user)

        # 2. Dedicated Seller Account
        seller_pwd = get_password_hash("seller123")
        seller_user = Customer(
            first_name="Urban",
            last_name="Seller",
            username="urbanseller",
            email="seller@yourbaazar.com",
            hashed_password=seller_pwd,
            phone_number="+91 91234 56789",
            is_active=True,
            is_verified=True,
            is_superuser=False,
            is_seller=True,
        )
        db.add(seller_user)
        await db.flush()

        seller_profile = SellerProfile(
            customer_id=seller_user.id,
            store_name="Urban Vibe Apparels",
            business_email="seller@yourbaazar.com",
            business_phone="+91 91234 56789",
            gst_number="07AAAAA0000A1Z5",
            pan_number="AAFCU8821B",
            pickup_address="Plot No. 42, Sector 62, Electronic City",
            pickup_city="Noida",
            pickup_state="Uttar Pradesh",
            pickup_pincode="201301",
            bank_account_name="Urban Vibe Apparels",
            bank_account_number="987654321098",
            bank_ifsc="HDFC0001234",
            is_approved=True,
        )
        db.add(seller_profile)

        # 3. Regular Customer Account
        customer_pwd = get_password_hash("demo123")
        customer = Customer(
            first_name="Rishabh",
            last_name="Tyagi",
            username="rishabhtyagi",
            email="demo@yourbaazar.com",
            hashed_password=customer_pwd,
            phone_number="+91 98765 43210",
            is_active=True,
            is_verified=True,
            is_superuser=False,
            is_seller=False,
        )
        db.add(customer)
        await db.flush()

        wallet = Wallet(customer_id=customer.id, available_balance=Decimal("1500.00"), pending_balance=Decimal("0.00"))
        db.add(wallet)

        address = CustomerAddress(
            customer_id=customer.id,
            full_name="Rishabh Tyagi",
            phone_number="+91 98765 43210",
            address_line1="B-402, Royal Palms Residency",
            city="New Delhi",
            state="Delhi",
            postal_code="110001",
            is_default=True,
        )
        db.add(address)
        await db.flush()

        # 2. Categories, Subcategories & Types
        print("[SEED] Seeding Categories & Hierarchies...")
        cat_men = Category(name="Men's Fashion", slug="mens-fashion", image="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=400")
        cat_women = Category(name="Women's Fashion", slug="womens-fashion", image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400")
        cat_footwear = Category(name="Footwear", slug="footwear", image="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400")
        db.add_all([cat_men, cat_women, cat_footwear])
        await db.flush()

        sub_men_top = SubCategory(category_id=cat_men.id, name="Topwear", slug="men-topwear")
        sub_women_eth = SubCategory(category_id=cat_women.id, name="Ethnic Wear", slug="women-ethnic")
        sub_shoes = SubCategory(category_id=cat_footwear.id, name="Sneakers & Casuals", slug="sneakers-casuals")
        db.add_all([sub_men_top, sub_women_eth, sub_shoes])
        await db.flush()

        type_denim = ProductType(category_id=cat_men.id, subcategory_id=sub_men_top.id, name="Denim Jackets", slug="denim-jackets")
        type_saree = ProductType(category_id=cat_women.id, subcategory_id=sub_women_eth.id, name="Silk Sarees", slug="silk-sarees")
        type_sneaker = ProductType(category_id=cat_footwear.id, subcategory_id=sub_shoes.id, name="Retro Sneakers", slug="retro-sneakers")
        db.add_all([type_denim, type_saree, type_sneaker])
        await db.flush()

        # 3. Products + Colors + Variants
        print("[SEED] Seeding Products with Multi-Image Colors & Size Variants...")
        p1 = Product(
            seller_id=seller.id,
            category_id=cat_men.id,
            subcategory_id=sub_men_top.id,
            product_type_id=type_denim.id,
            sku="YB-DENIM-001",
            name="Vintage Washed Oversized Denim Jacket",
            slug="vintage-washed-oversized-denim-jacket",
            brand="Roadster X",
            short_description="Premium heavyweight denim jacket with custom metal hardware.",
            description="Crafted from 100% sustainable heavy cotton twill, this vintage washed trucker jacket offers a modern boxy silhouette.",
            is_available=True,
            cod_available=True,
            shipping_charge=0.0,
        )
        db.add(p1)
        await db.flush()

        p1_c1 = ProductColor(
            product_id=p1.id,
            color_name="Washed Indigo Blue",
            color_code="#2d4a7a",
            image_main="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800",
            image1="https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800",
            image2="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800",
            image3="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
        )
        p1_c2 = ProductColor(
            product_id=p1.id,
            color_name="Charcoal Acid Wash",
            color_code="#383838",
            image_main="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
            image1="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800",
            image2="https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800",
            image3="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800",
        )
        db.add_all([p1_c1, p1_c2])
        await db.flush()

        # Variants for color 1
        db.add_all([
            ProductVariant(color_id=p1_c1.id, size="M", stock=15, price_before_discount=4999.0, discount=60.0),
            ProductVariant(color_id=p1_c1.id, size="L", stock=3, price_before_discount=4999.0, discount=60.0),
            ProductVariant(color_id=p1_c1.id, size="XL", stock=0, price_before_discount=4999.0, discount=60.0),
            ProductVariant(color_id=p1_c2.id, size="M", stock=8, price_before_discount=5499.0, discount=58.0),
            ProductVariant(color_id=p1_c2.id, size="L", stock=12, price_before_discount=5499.0, discount=58.0),
        ])

        # Coupons
        c1 = Coupon(
            code="FESTIVE50",
            description="Extra 15% off on festive items",
            coupon_type="PERCENT",
            discount_value=Decimal("15.00"),
            min_cart_value=Decimal("999.00"),
            valid_to=datetime.datetime.utcnow() + datetime.timedelta(days=60),
            is_active=True,
        )
        c2 = Coupon(
            code="WELCOME500",
            description="Flat 200 off on first order",
            coupon_type="FIXED",
            discount_value=Decimal("200.00"),
            min_cart_value=Decimal("1499.00"),
            valid_to=datetime.datetime.utcnow() + datetime.timedelta(days=90),
            is_active=True,
        )
        db.add_all([c1, c2])

        await db.commit()
        print("[SUCCESS] Database successfully seeded with demo categories, products, colors, sizes, and coupons!")

if __name__ == "__main__":
    asyncio.run(seed_database())
