export interface ProductVariant {
  id: number;
  size: string;
  stock: number;
  priceBeforeDiscount: number;
  discount: number; // e.g. 20 for 20%
}

export interface ProductColor {
  id: number;
  colorName: string;
  colorCode: string; // e.g. "#000000"
  images: string[]; // Exactly 4-5 high res images per color
  variants: ProductVariant[];
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  slug: string;
  brand: string;
  category: { id: number; name: string; slug: string };
  subcategory: { id: number; name: string; slug: string };
  productType: { id: number; name: string; slug: string };
  description: string;
  shortDescription: string;
  rating: number;
  reviewsCount: number;
  codAvailable: boolean;
  colors: ProductColor[];
}

export interface CategoryHierarchy {
  id: number;
  name: string;
  slug: string;
  image: string;
  subcategories: {
    id: number;
    name: string;
    slug: string;
    productTypes: { id: number; name: string; slug: string }[];
  }[];
}

export const CATEGORIES_HIERARCHY: CategoryHierarchy[] = [
  {
    id: 1,
    name: "Fashion & Apparel",
    slug: "fashion",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80",
    subcategories: [
      {
        id: 101,
        name: "Men's Wear",
        slug: "mens-wear",
        productTypes: [
          { id: 1001, name: "Casual Shirts", slug: "casual-shirts" },
          { id: 1002, name: "Graphic T-Shirts", slug: "graphic-tshirts" },
          { id: 1003, name: "Denim Jeans", slug: "denim-jeans" },
          { id: 1004, name: "Hoodies & Sweatshirts", slug: "hoodies" },
        ],
      },
      {
        id: 102,
        name: "Women's Ethnic & Western",
        slug: "womens-wear",
        productTypes: [
          { id: 1005, name: "Designer Sarees", slug: "designer-sarees" },
          { id: 1006, name: "Anarkali Suits", slug: "anarkali-suits" },
          { id: 1007, name: "Floral Dresses", slug: "floral-dresses" },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Footwear & Kicks",
    slug: "footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    subcategories: [
      {
        id: 103,
        name: "Sneakers & Sports",
        slug: "sneakers-sports",
        productTypes: [
          { id: 1008, name: "Running Shoes", slug: "running-shoes" },
          { id: 1009, name: "High-Top Sneakers", slug: "hightop-sneakers" },
        ],
      },
    ],
  },
  {
    id: 3,
    name: "Electronics & Tech",
    slug: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    subcategories: [
      {
        id: 104,
        name: "Audio & Wearables",
        slug: "audio-wearables",
        productTypes: [
          { id: 1010, name: "Wireless Headphones", slug: "wireless-headphones" },
          { id: 1011, name: "Smartwatches", slug: "smartwatches" },
        ],
      },
    ],
  },
];

export const CATEGORIES_DATA = CATEGORIES_HIERARCHY.map((c) => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
  image: c.image,
  count: 12,
}));

export const PRODUCTS_DATA: Product[] = [
  {
    id: 1,
    sku: "YB-TSHIRT-001",
    name: "Urban Vibe Heavyweight Oversized Graphic Tee",
    slug: "urban-vibe-heavyweight-oversized-graphic-tee",
    brand: "Urban Vibe",
    category: { id: 1, name: "Fashion & Apparel", slug: "fashion" },
    subcategory: { id: 101, name: "Men's Wear", slug: "mens-wear" },
    productType: { id: 1002, name: "Graphic T-Shirts", slug: "graphic-tshirts" },
    description: "Crafted from 240 GSM 100% combed cotton, featuring high-density vintage back print and drop-shoulder oversized fit. Pre-shrunk fabric ensures colors and fit remain crisp after multiple washes.",
    shortDescription: "Premium 240 GSM Oversized Cotton T-Shirt with Vintage Cyberpunk Print.",
    rating: 4.8,
    reviewsCount: 142,
    codAvailable: true,
    colors: [
      {
        id: 1,
        colorName: "Midnight Black",
        colorCode: "#0f172a",
        images: [
          "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80",
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80",
          "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
          "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80",
          "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80",
        ],
        variants: [
          { id: 101, size: "S", stock: 15, priceBeforeDiscount: 1999, discount: 50 },
          { id: 102, size: "M", stock: 24, priceBeforeDiscount: 1999, discount: 50 },
          { id: 103, size: "L", stock: 18, priceBeforeDiscount: 2199, discount: 50 },
          { id: 104, size: "XL", stock: 8, priceBeforeDiscount: 2299, discount: 45 },
          { id: 105, size: "XXL", stock: 5, priceBeforeDiscount: 2499, discount: 40 },
        ],
      },
      {
        id: 2,
        colorName: "Off-White Beige",
        colorCode: "#f5f5dc",
        images: [
          "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80",
          "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&q=80",
          "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
          "https://images.unsplash.com/photo-1622445268465-843d63d64c09?w=800&q=80",
          "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
        ],
        variants: [
          { id: 106, size: "S", stock: 10, priceBeforeDiscount: 1999, discount: 50 },
          { id: 107, size: "M", stock: 12, priceBeforeDiscount: 1999, discount: 50 },
          { id: 108, size: "L", stock: 30, priceBeforeDiscount: 2199, discount: 50 },
          { id: 109, size: "XL", stock: 14, priceBeforeDiscount: 2299, discount: 50 },
        ],
      },
      {
        id: 3,
        colorName: "Sage Lavender",
        colorCode: "#967bb6",
        images: [
          "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80",
          "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
          "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80",
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80",
          "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80",
        ],
        variants: [
          { id: 110, size: "M", stock: 7, priceBeforeDiscount: 2099, discount: 55 },
          { id: 111, size: "L", stock: 9, priceBeforeDiscount: 2299, discount: 55 },
          { id: 112, size: "XL", stock: 4, priceBeforeDiscount: 2399, discount: 50 },
        ],
      },
    ],
  },
  {
    id: 2,
    sku: "YB-SNK-AIR-002",
    name: "AeroGlide Retro Low-Top Leather Sneakers",
    slug: "aeroglide-retro-lowtop-leather-sneakers",
    brand: "AeroGlide",
    category: { id: 2, name: "Footwear & Kicks", slug: "footwear" },
    subcategory: { id: 103, name: "Sneakers & Sports", slug: "sneakers-sports" },
    productType: { id: 1009, name: "High-Top Sneakers", slug: "hightop-sneakers" },
    description: "Crafted with full-grain Italian leather paneling, memory foam cushioned insoles, and vulcanized anti-slip rubber outsoles. Designed for all-day comfort and street hype status.",
    shortDescription: "Italian Full-Grain Leather Streetwear Sneakers with Ortholite Comfort.",
    rating: 4.9,
    reviewsCount: 289,
    codAvailable: true,
    colors: [
      {
        id: 4,
        colorName: "Crimson Red / White",
        colorCode: "#dc2626",
        images: [
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
          "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&q=80",
          "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
          "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800&q=80",
          "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80",
        ],
        variants: [
          { id: 201, size: "UK 7", stock: 6, priceBeforeDiscount: 6999, discount: 40 },
          { id: 202, size: "UK 8", stock: 12, priceBeforeDiscount: 6999, discount: 40 },
          { id: 203, size: "UK 9", stock: 15, priceBeforeDiscount: 7499, discount: 40 },
          { id: 204, size: "UK 10", stock: 4, priceBeforeDiscount: 7999, discount: 35 },
        ],
      },
      {
        id: 5,
        colorName: "Cobalt Blue / Silver",
        colorCode: "#2563eb",
        images: [
          "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
          "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&q=80",
          "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80",
          "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800&q=80",
        ],
        variants: [
          { id: 205, size: "UK 7", stock: 3, priceBeforeDiscount: 6999, discount: 45 },
          { id: 206, size: "UK 8", stock: 8, priceBeforeDiscount: 6999, discount: 45 },
          { id: 207, size: "UK 9", stock: 10, priceBeforeDiscount: 7499, discount: 45 },
        ],
      },
    ],
  },
  {
    id: 3,
    sku: "YB-SAR-SARE-003",
    name: "Kanjivaram Pure Silk Zari Woven Saree with Blouse Piece",
    slug: "kanjivaram-pure-silk-zari-woven-saree",
    brand: "Vedic Weaves",
    category: { id: 1, name: "Fashion & Apparel", slug: "fashion" },
    subcategory: { id: 102, name: "Women's Ethnic & Western", slug: "womens-wear" },
    productType: { id: 1005, name: "Designer Sarees", slug: "designer-sarees" },
    description: "Handcrafted pure Kanjivaram silk saree featuring rich gold zari pallu, traditional temple border work, and an unstitched blouse piece. Silk mark certified.",
    shortDescription: "Silk Mark Certified Pure Kanjivaram Silk Saree with Rich Gold Zari Work.",
    rating: 4.95,
    reviewsCount: 310,
    codAvailable: true,
    colors: [
      {
        id: 6,
        colorName: "Royal Magenta / Gold",
        colorCode: "#be185d",
        images: [
          "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
          "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80",
          "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80",
          "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
          "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80",
        ],
        variants: [
          { id: 301, size: "Free Size (6.3m)", stock: 8, priceBeforeDiscount: 12999, discount: 60 },
        ],
      },
      {
        id: 7,
        colorName: "Emerald Green / Gold",
        colorCode: "#047857",
        images: [
          "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80",
          "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
          "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80",
          "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80",
          "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
        ],
        variants: [
          { id: 302, size: "Free Size (6.3m)", stock: 12, priceBeforeDiscount: 12999, discount: 60 },
        ],
      },
    ],
  },
  {
    id: 4,
    sku: "YB-AUDIO-ANC-004",
    name: "SonicPro Active Noise Cancelling Wireless Headphones",
    slug: "sonicpro-active-noise-cancelling-headphones",
    brand: "SonicPro",
    category: { id: 3, name: "Electronics & Tech", slug: "electronics" },
    subcategory: { id: 104, name: "Audio & Wearables", slug: "audio-wearables" },
    productType: { id: 1010, name: "Wireless Headphones", slug: "wireless-headphones" },
    description: "40mm custom neodymium drivers with Hybrid Active Noise Cancellation up to 42dB. Features 60-hour playtime, Bluetooth 5.4 multi-point pairing, and ultra-plush protein leather earcups.",
    shortDescription: "42dB Hybrid ANC Headphones with 60H Battery Life & Hi-Res Audio.",
    rating: 4.7,
    reviewsCount: 512,
    codAvailable: true,
    colors: [
      {
        id: 8,
        colorName: "Matte Black",
        colorCode: "#18181b",
        images: [
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
          "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80",
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
        ],
        variants: [
          { id: 401, size: "Standard ANC", stock: 25, priceBeforeDiscount: 8999, discount: 55 },
        ],
      },
      {
        id: 9,
        colorName: "Silver Platinum",
        colorCode: "#e4e4e7",
        images: [
          "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80",
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
          "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80",
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        ],
        variants: [
          { id: 402, size: "Standard ANC", stock: 19, priceBeforeDiscount: 8999, discount: 55 },
        ],
      },
    ],
  },
];
