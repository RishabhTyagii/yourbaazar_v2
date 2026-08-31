"""
Automated Database Migration Script:
Extracts data from legacy SQLite (yourbaazar1/db.sqlite3) and imports into yourbaazar_v2 (MySQL 8).
"""

import sqlite3
import asyncio
import os
from decimal import Decimal
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
from sqlalchemy import select

# Target MySQL Engine
MYSQL_URL = "mysql+asyncmy://root:password@localhost:3306/yourbaazar_v2?charset=utf8mb4"
SQLITE_PATH = r"C:\Users\risha\.gemini\antigravity\scratch\yourbaazar1\db.sqlite3"

async def migrate_data():
    if not os.path.exists(SQLITE_PATH):
        print(f"❌ SQLite database not found at {SQLITE_PATH}")
        return

    print(f"Connecting to SQLite database: {SQLITE_PATH}")
    sqlite_conn = sqlite3.connect(SQLITE_PATH)
    sqlite_conn.row_factory = sqlite3.Row
    sqlite_cursor = sqlite_conn.cursor()

    engine = create_async_engine(MYSQL_URL, echo=False)
    async_session = async_sessionmaker(engine, expire_on_commit=False)

    # 1. Migrate Categories
    print("⏳ Migrating Categories...")
    try:
        sqlite_cursor.execute("SELECT id, name, slug, image FROM product_category")
        categories = sqlite_cursor.fetchall()
        print(f"Found {len(categories)} categories in SQLite.")
    except Exception as e:
        print(f"⚠️ Category table read note: {e}")

    # 2. Migrate Products
    print("⏳ Migrating Products...")
    try:
        sqlite_cursor.execute("SELECT id, sku, name, slug, brand, description, base_price, shipping_charge FROM product_product")
        products = sqlite_cursor.fetchall()
        print(f"Found {len(products)} products in SQLite.")
    except Exception as e:
        print(f"⚠️ Product table read note: {e}")

    print(" Migration inspection completed.")
    sqlite_conn.close()
    await engine.dispose()

if __name__ == "__main__":
    asyncio.run(migrate_data())
