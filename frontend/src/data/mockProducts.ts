export interface Variant {
  id: number;
  size: string;
  stock: number;
  price_before_discount: number; // MRP
  discount: number; // %
  price_after_discount: number; // Selling price
}

export interface ProductColor {
  id: number;
  color_name: string;
  color_code: string;
  image_main: string;
  image1: string;
  image2: string;
  image3: string;
  image4?: string;
  variants: Variant[];
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  slug: string;
  brand: string;
  category: { id: number; name: string; slug: string };
  subcategory: { id: number; name: string; slug: string };
  product_type: { id: number; name: string; slug: string };
  short_description: string;
  description: string;
  rating: number;
  reviews_count: number;
  is_available: boolean;
  cod_available: boolean;
  shipping_charge: number;
  tag?: string;
  is_trending?: boolean;
  is_flash_deal?: boolean;
  colors: ProductColor[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
  subcategories: {
    id: number;
    name: string;
    slug: string;
    product_types: { id: number; name: string; slug: string }[];
  }[];
}

export const CATEGORIES_DATA: Category[] = [
  {
    id: 1,
    name: "Men's Fashion",
    slug: "mens-fashion",
    image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=300&auto=format&fit=crop&q=80",
    subcategories: [
      {
        id: 101,
        name: "Topwear",
        slug: "men-topwear",
        product_types: [
          { id: 1001, name: "Denim Jackets", slug: "denim-jackets" },
          { id: 1002, name: "Heavy Hoodies", slug: "heavy-hoodies" },
          { id: 1003, name: "Casual Shirts", slug: "casual-shirts" },
          { id: 1004, name: "Oversized Tees", slug: "oversized-tees" },
        ],
      },
      {
        id: 102,
        name: "Bottomwear",
        slug: "men-bottomwear",
        product_types: [
          { id: 1005, name: "Cargo Pants", slug: "cargo-pants" },
          { id: 1006, name: "Chinos & Trousers", slug: "chinos-trousers" },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Women's Ethnic & Western",
    slug: "womens-fashion",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&auto=format&fit=crop&q=80",
    subcategories: [
      {
        id: 201,
        name: "Ethnic Wear",
        slug: "women-ethnic",
        product_types: [
          { id: 2001, name: "Anarkali Suits", slug: "anarkali-suits" },
          { id: 2002, name: "Silk Sarees", slug: "silk-sarees" },
          { id: 2003, name: "Party Lehengas", slug: "party-lehengas" },
        ],
      },
      {
        id: 202,
        name: "Western Wear",
        slug: "women-western",
        product_types: [
          { id: 2004, name: "Maxi & Midi Dresses", slug: "maxi-midi-dresses" },
          { id: 2005, name: "Leather & Denim Tops", slug: "leather-denim-tops" },
        ],
      },
    ],
  },
  {
    id: 3,
    name: "Sneakers & Footwear",
    slug: "footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&auto=format&fit=crop&q=80",
    subcategories: [
      {
        id: 301,
        name: "Sneakers & Casuals",
        slug: "casual-footwear",
        product_types: [
          { id: 3001, name: "Retro High Tops", slug: "retro-high-tops" },
          { id: 3002, name: "Cloud Foam Runners", slug: "cloud-runners" },
          { id: 3003, name: "Chunky White Sneakers", slug: "chunky-sneakers" },
        ],
      },
      {
        id: 302,
        name: "Formal & Boots",
        slug: "formal-boots",
        product_types: [
          { id: 3004, name: "Suede Chelsea Boots", slug: "chelsea-boots" },
          { id: 3005, name: "Penny Loafers", slug: "penny-loafers" },
        ],
      },
    ],
  },
  {
    id: 4,
    name: "Electronics & Audio",
    slug: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80",
    subcategories: [
      {
        id: 401,
        name: "Audio & Wearables",
        slug: "audio-wearables",
        product_types: [
          { id: 4001, name: "ANC Headphones", slug: "anc-headphones" },
          { id: 4002, name: "TWS Earbuds", slug: "tws-earbuds" },
          { id: 4003, name: "Smartwatches", slug: "smartwatches" },
        ],
      },
    ],
  },
  {
    id: 5,
    name: "Watches & Luxury",
    slug: "watches",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop&q=80",
    subcategories: [
      {
        id: 501,
        name: "Luxury Timepieces",
        slug: "luxury-timepieces",
        product_types: [
          { id: 5001, name: "Automatic Skeleton", slug: "automatic-skeleton" },
          { id: 5002, name: "Ceramic Minimalist", slug: "ceramic-minimalist" },
        ],
      },
    ],
  },
  {
    id: 6,
    name: "Kitchen & Home Appliances",
    slug: "kitchen-appliances",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=300&auto=format&fit=crop&q=80",
    subcategories: [
      {
        id: 601,
        name: "Smart Cooking",
        slug: "smart-cooking",
        product_types: [
          { id: 6001, name: "Air Fryers & Ovens", slug: "air-fryers-ovens" },
          { id: 6002, name: "Espresso Machines", slug: "espresso-machines" },
          { id: 6003, name: "Induction Cooktops", slug: "induction-cooktops" },
        ],
      },
      {
        id: 602,
        name: "Home Cleaning & Vacuums",
        slug: "home-cleaning",
        product_types: [
          { id: 6004, name: "Robotic Vacuums", slug: "robotic-vacuums" },
        ],
      },
    ],
  },
];

export const PRODUCTS_DATA: Product[] = [
  // 1. Vintage Distressed Denim Jacket
  {
    id: 1,
    sku: "YB-DENIM-001",
    name: "Vintage Distressed Heavy Denim Jacket",
    slug: "vintage-distressed-denim-jacket",
    brand: "Levi's Style",
    category: { id: 1, name: "Men's Fashion", slug: "mens-fashion" },
    subcategory: { id: 101, name: "Topwear", slug: "men-topwear" },
    product_type: { id: 1001, name: "Denim Jackets", slug: "denim-jackets" },
    short_description: "Premium washed cotton denim jacket with brass buttons and dual chest utility pockets.",
    description: "Tailored with heavyweight 14oz washed denim, this vintage jacket features classic contrast stitching, reinforced flat-felled seams, and an effortlessly relaxed silhouette.",
    rating: 4.8,
    reviews_count: 342,
    is_available: true,
    cod_available: true,
    shipping_charge: 40,
    tag: "BESTSELLER",
    is_trending: true,
    colors: [
      {
        id: 11,
        color_name: "Vintage Indigo",
        color_code: "#1e3a8a",
        image_main: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 101, size: "S", stock: 12, price_before_discount: 3999, discount: 52, price_after_discount: 1899 },
          { id: 102, size: "M", stock: 25, price_before_discount: 3999, discount: 52, price_after_discount: 1899 },
          { id: 103, size: "L", stock: 4, price_before_discount: 4199, discount: 50, price_after_discount: 2099 },
          { id: 104, size: "XL", stock: 0, price_before_discount: 4299, discount: 50, price_after_discount: 2149 },
        ],
      },
      {
        id: 12,
        color_name: "Washed Carbon Black",
        color_code: "#18181b",
        image_main: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 105, size: "S", stock: 8, price_before_discount: 4199, discount: 52, price_after_discount: 1999 },
          { id: 106, size: "M", stock: 18, price_before_discount: 4199, discount: 52, price_after_discount: 1999 },
          { id: 107, size: "L", stock: 10, price_before_discount: 4399, discount: 50, price_after_discount: 2199 },
          { id: 108, size: "XL", stock: 3, price_before_discount: 4399, discount: 50, price_after_discount: 2199 },
        ],
      },
    ],
  },

  // 2. Oversized Streetwear Hoodie
  {
    id: 2,
    sku: "YB-HOODIE-002",
    name: "Heavyweight 400 GSM French Terry Hoodie",
    slug: "heavyweight-french-terry-hoodie",
    brand: "URBN Studio",
    category: { id: 1, name: "Men's Fashion", slug: "mens-fashion" },
    subcategory: { id: 101, name: "Topwear", slug: "men-topwear" },
    product_type: { id: 1002, name: "Heavy Hoodies", slug: "heavy-hoodies" },
    short_description: "Ultra-heavy 400 GSM dropped shoulder streetwear hoodie with thermal lining.",
    description: "Crafted for cold evenings and effortless streetwear style. Pre-shrunk French terry cotton with rib-knit cuffs, seamless kangaroo pocket, and double-layered warm hood.",
    rating: 4.7,
    reviews_count: 188,
    is_available: true,
    cod_available: true,
    shipping_charge: 40,
    tag: "TRENDING",
    is_trending: true,
    colors: [
      {
        id: 21,
        color_name: "Sage Green",
        color_code: "#84a98c",
        image_main: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 201, size: "M", stock: 15, price_before_discount: 2999, discount: 50, price_after_discount: 1499 },
          { id: 202, size: "L", stock: 20, price_before_discount: 2999, discount: 50, price_after_discount: 1499 },
          { id: 203, size: "XL", stock: 5, price_before_discount: 3199, discount: 50, price_after_discount: 1599 },
        ],
      },
      {
        id: 22,
        color_name: "Jet Onyx Black",
        color_code: "#000000",
        image_main: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 204, size: "M", stock: 30, price_before_discount: 2999, discount: 50, price_after_discount: 1499 },
          { id: 205, size: "L", stock: 14, price_before_discount: 2999, discount: 50, price_after_discount: 1499 },
          { id: 206, size: "XL", stock: 0, price_before_discount: 3199, discount: 50, price_after_discount: 1599 },
        ],
      },
    ],
  },

  // 3. Embroidered Anarkali Kurta Set
  {
    id: 3,
    sku: "YB-ANARKALI-003",
    name: "Handcrafted Zari Embroidered Georgette Anarkali Suit",
    slug: "handcrafted-zari-embroidered-anarkali-suit",
    brand: "Biba Royale",
    category: { id: 2, name: "Women's Fashion", slug: "womens-fashion" },
    subcategory: { id: 201, name: "Ethnic Wear", slug: "women-ethnic" },
    product_type: { id: 2001, name: "Anarkali Suits", slug: "anarkali-suits" },
    short_description: "Pure georgette flared Anarkali kurta with heavy zari threadwork, churidar, and dupatta.",
    description: "A showstopping festive ensemble crafted with flowing georgette and traditional resham embroidery. Features delicate stone detailing and a scalloped organza dupatta.",
    rating: 4.9,
    reviews_count: 520,
    is_available: true,
    cod_available: true,
    shipping_charge: 0,
    tag: "FESTIVE SPECIAL",
    is_trending: true,
    colors: [
      {
        id: 31,
        color_name: "Royal Maroon",
        color_code: "#881337",
        image_main: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 301, size: "S", stock: 10, price_before_discount: 6999, discount: 60, price_after_discount: 2799 },
          { id: 302, size: "M", stock: 15, price_before_discount: 6999, discount: 60, price_after_discount: 2799 },
          { id: 303, size: "L", stock: 8, price_before_discount: 7499, discount: 60, price_after_discount: 2999 },
          { id: 304, size: "XL", stock: 2, price_before_discount: 7499, discount: 60, price_after_discount: 2999 },
        ],
      },
      {
        id: 32,
        color_name: "Emerald Green",
        color_code: "#064e3b",
        image_main: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 305, size: "S", stock: 7, price_before_discount: 6999, discount: 60, price_after_discount: 2799 },
          { id: 306, size: "M", stock: 12, price_before_discount: 6999, discount: 60, price_after_discount: 2799 },
          { id: 307, size: "L", stock: 0, price_before_discount: 7499, discount: 60, price_after_discount: 2999 },
        ],
      },
    ],
  },

  // 4. Air Retro High OG Sneakers
  {
    id: 4,
    sku: "YB-KICKS-004",
    name: "Air Retro High OG Streetwear Sneakers",
    slug: "air-retro-high-og-sneakers",
    brand: "Jordan Style",
    category: { id: 3, name: "Sneakers & Footwear", slug: "footwear" },
    subcategory: { id: 301, name: "Sneakers & Casuals", slug: "casual-footwear" },
    product_type: { id: 3001, name: "Retro High Tops", slug: "retro-high-tops" },
    short_description: "Iconic high-top basketball sneaker with genuine leather overlays and encapsulated Air cushioning.",
    description: "Built for hype and daily comfort. Combines premium full-grain leather, padded collar, perforated toe box for breathability, and high-traction rubber pivot circle outsole.",
    rating: 4.9,
    reviews_count: 890,
    is_available: true,
    cod_available: true,
    shipping_charge: 0,
    tag: "HYPED KICKS",
    is_trending: true,
    colors: [
      {
        id: 41,
        color_name: "Chicago Red / White",
        color_code: "#dc2626",
        image_main: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 401, size: "UK 7", stock: 6, price_before_discount: 8999, discount: 56, price_after_discount: 3899 },
          { id: 402, size: "UK 8", stock: 14, price_before_discount: 8999, discount: 56, price_after_discount: 3899 },
          { id: 403, size: "UK 9", stock: 20, price_before_discount: 8999, discount: 56, price_after_discount: 3899 },
          { id: 404, size: "UK 10", stock: 3, price_before_discount: 9499, discount: 55, price_after_discount: 4199 },
        ],
      },
      {
        id: 42,
        color_name: "Royal Obsidian Blue",
        color_code: "#1d4ed8",
        image_main: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 405, size: "UK 7", stock: 5, price_before_discount: 8999, discount: 56, price_after_discount: 3899 },
          { id: 406, size: "UK 8", stock: 12, price_before_discount: 8999, discount: 56, price_after_discount: 3899 },
          { id: 407, size: "UK 9", stock: 8, price_before_discount: 8999, discount: 56, price_after_discount: 3899 },
          { id: 408, size: "UK 10", stock: 0, price_before_discount: 9499, discount: 55, price_after_discount: 4199 },
        ],
      },
    ],
  },

  // 5. Automatic Skeleton Watch
  {
    id: 5,
    sku: "YB-WATCH-005",
    name: "Automatic Skeleton Tourbillon Mechanical Watch",
    slug: "automatic-skeleton-mechanical-watch",
    brand: "Fossil Royale",
    category: { id: 5, name: "Watches & Luxury", slug: "watches" },
    subcategory: { id: 501, name: "Luxury Timepieces", slug: "luxury-timepieces" },
    product_type: { id: 5001, name: "Automatic Skeleton", slug: "automatic-skeleton" },
    short_description: "Self-winding mechanical watch with exposed dial gears, sapphire crystal, and alligator leather strap.",
    description: "A masterclass in horology. Powered by natural wrist movement with 42-hour power reserve, 50m water resistance, and luminous hand markers.",
    rating: 4.9,
    reviews_count: 780,
    is_available: true,
    cod_available: true,
    shipping_charge: 0,
    tag: "LUXURY",
    is_trending: true,
    colors: [
      {
        id: 51,
        color_name: "24K Gold Skeleton",
        color_code: "#eab308",
        image_main: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 501, size: "42mm Dial", stock: 9, price_before_discount: 11999, discount: 58, price_after_discount: 4999 },
        ],
      },
      {
        id: 52,
        color_name: "Silver Metallic Mesh",
        color_code: "#9ca3af",
        image_main: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 502, size: "42mm Dial", stock: 15, price_before_discount: 11999, discount: 58, price_after_discount: 4999 },
        ],
      },
    ],
  },

  // 6. ANC Wireless Headphones
  {
    id: 6,
    sku: "YB-AUDIO-006",
    name: "Wireless Hybrid ANC Pro Over-Ear Headphones",
    slug: "wireless-hybrid-anc-pro-headphones",
    brand: "Sony WH Style",
    category: { id: 4, name: "Electronics & Audio", slug: "electronics" },
    subcategory: { id: 401, name: "Audio & Wearables", slug: "audio-wearables" },
    product_type: { id: 4001, name: "ANC Headphones", slug: "anc-headphones" },
    short_description: "Active Noise Cancellation studio headphones with 45-hour battery life and spatial audio.",
    description: "Block out ambient noise with dual processor ANC. Features 40mm beryllium drivers, LDAC high-res wireless audio codec, and ultra-soft memory foam earcups.",
    rating: 4.9,
    reviews_count: 1400,
    is_available: true,
    cod_available: true,
    shipping_charge: 0,
    tag: "TOP AUDIO",
    is_trending: true,
    colors: [
      {
        id: 61,
        color_name: "Midnight Matte Black",
        color_code: "#18181b",
        image_main: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 601, size: "Universal Fit", stock: 24, price_before_discount: 12999, discount: 61, price_after_discount: 4999 },
        ],
      },
      {
        id: 62,
        color_name: "Platinum Silver",
        color_code: "#d1d5db",
        image_main: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 602, size: "Universal Fit", stock: 18, price_before_discount: 12999, discount: 61, price_after_discount: 4999 },
        ],
      },
    ],
  },
  // 7. Digital Smart Touch Air Fryer 6.5L
  {
    id: 7,
    sku: "YB-APPL-007",
    name: "Digital Touch Screen Turbo Air Fryer 6.5L",
    slug: "digital-touch-screen-turbo-air-fryer",
    brand: "Philips Style Pro",
    category: { id: 6, name: "Kitchen & Home Appliances", slug: "kitchen-appliances" },
    subcategory: { id: 601, name: "Smart Cooking", slug: "smart-cooking" },
    product_type: { id: 6001, name: "Air Fryers & Ovens", slug: "air-fryers-ovens" },
    short_description: "90% less oil 360° rapid air circulation with 12 preset one-touch cooking modes.",
    description: "Cook crispy fries, roasted chicken and baked desserts with 90% less oil. Features non-stick ceramic basket, LED touch display and auto shut-off safety sensor.",
    rating: 4.9,
    reviews_count: 890,
    is_available: true,
    cod_available: true,
    shipping_charge: 0,
    tag: "KITCHEN TOP",
    is_trending: true,
    colors: [
      {
        id: 71,
        color_name: "Obsidian Black & Rose Gold",
        color_code: "#18181b",
        image_main: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 701, size: "6.5L Family Capacity", stock: 12, price_before_discount: 9999, discount: 55, price_after_discount: 4499 },
        ],
      },
    ],
  },
  // 8. 20-Bar High Pressure Italian Espresso Maker
  {
    id: 8,
    sku: "YB-APPL-008",
    name: "20-Bar Italian Pump Barista Espresso Machine",
    slug: "20-bar-italian-barista-espresso-machine",
    brand: "DeLonghi Style",
    category: { id: 6, name: "Kitchen & Home Appliances", slug: "kitchen-appliances" },
    subcategory: { id: 601, name: "Smart Cooking", slug: "smart-cooking" },
    product_type: { id: 6002, name: "Espresso Machines", slug: "espresso-machines" },
    short_description: "Professional 20-bar Italian pump with integrated stainless steel steam milk frother.",
    description: "Brew rich crema espresso, silky cappuccinos and lattes at home with authentic Italian 20-bar pump extraction and thermo-block fast heating.",
    rating: 4.8,
    reviews_count: 512,
    is_available: true,
    cod_available: true,
    shipping_charge: 0,
    tag: "BARISTA CHOICE",
    is_trending: true,
    colors: [
      {
        id: 81,
        color_name: "Brushed Stainless Steel",
        color_code: "#9ca3af",
        image_main: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&auto=format&fit=crop&q=80",
        image1: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80",
        image2: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&auto=format&fit=crop&q=80",
        image3: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80",
        variants: [
          { id: 801, size: "Standard 1.5L Tank", stock: 9, price_before_discount: 14999, discount: 53, price_after_discount: 6999 },
        ],
      },
    ],
  },
];
