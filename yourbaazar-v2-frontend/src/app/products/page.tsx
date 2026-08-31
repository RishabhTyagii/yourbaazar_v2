"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Star, Filter, X, ChevronDown } from "lucide-react";
import { CATEGORIES_DATA, CATEGORIES_HIERARCHY, PRODUCTS_DATA, Product } from "@/data/mockProducts";
import { useCart } from "@/context/CartContext";

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams?.get("category") || "";
  const initialSubcategory = searchParams?.get("subcategory") || "";
  const initialType = searchParams?.get("type") || "";
  const initialQ = searchParams?.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState(initialSubcategory);
  const [selectedType, setSelectedType] = useState(initialType);
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [sortBy, setSortBy] = useState("popular");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [addedItems, setAddedItems] = useState<{ [id: number]: boolean }>({});
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Get active category object for subcategory nav
  const activeCat = CATEGORIES_HIERARCHY.find((c) => c.slug === selectedCategory);

  // Filter products
  let filtered = PRODUCTS_DATA.filter((p) => {
    if (selectedCategory && p.category.slug !== selectedCategory) return false;
    if (selectedSubcategory && p.subcategory.slug !== selectedSubcategory) return false;
    if (selectedType && p.productType.slug !== selectedType) return false;

    // Price check: use lowest variant price
    const minPrice = Math.min(...p.colors.flatMap((c) => c.variants.map((v) => Math.round(v.priceBeforeDiscount * (1 - v.discount / 100)))));
    if (minPrice > maxPrice) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q) ||
        p.subcategory.name.toLowerCase().includes(q) ||
        p.productType.name.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Sort
  if (sortBy === "price_asc") {
    filtered.sort((a, b) => {
      const aMin = Math.min(...a.colors.flatMap((c) => c.variants.map((v) => Math.round(v.priceBeforeDiscount * (1 - v.discount / 100)))));
      const bMin = Math.min(...b.colors.flatMap((c) => c.variants.map((v) => Math.round(v.priceBeforeDiscount * (1 - v.discount / 100)))));
      return aMin - bMin;
    });
  } else if (sortBy === "price_desc") {
    filtered.sort((a, b) => {
      const aMin = Math.min(...a.colors.flatMap((c) => c.variants.map((v) => Math.round(v.priceBeforeDiscount * (1 - v.discount / 100)))));
      const bMin = Math.min(...b.colors.flatMap((c) => c.variants.map((v) => Math.round(v.priceBeforeDiscount * (1 - v.discount / 100)))));
      return bMin - aMin;
    });
  } else if (sortBy === "discount") {
    filtered.sort((a, b) => {
      const aMax = Math.max(...a.colors.flatMap((c) => c.variants.map((v) => v.discount)));
      const bMax = Math.max(...b.colors.flatMap((c) => c.variants.map((v) => v.discount)));
      return bMax - aMax;
    });
  } else if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  const { addToCart } = useCart();

  const handleAddToCart = (id: number) => {
    const prod = PRODUCTS_DATA.find((p) => p.id === id);
    if (!prod) return;
    const color = prod.colors[0];
    const variant = color?.variants.find((v) => v.stock > 0) || color?.variants[0];
    if (!variant || variant.stock <= 0) return;

    addToCart({
      productId: prod.id,
      slug: prod.slug,
      name: prod.name,
      brand: prod.brand,
      colorId: color.id,
      colorName: color.colorName,
      colorImage: color.images[0],
      variantId: variant.id,
      size: variant.size,
      quantity: 1,
      price: Math.round(variant.priceBeforeDiscount * (1 - variant.discount / 100)),
      mrp: variant.priceBeforeDiscount,
      discount: variant.discount,
    });

    setAddedItems((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => setAddedItems((prev) => ({ ...prev, [id]: false })), 2000);
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
        <p className="text-xs font-black text-slate-900 uppercase tracking-wider mb-3">Categories</p>
        <button
          onClick={() => { setSelectedCategory(""); setSelectedSubcategory(""); setSelectedType(""); }}
          className={`w-full text-left text-xs py-2 px-3 rounded-xl font-bold transition ${
            !selectedCategory ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          All Products ({PRODUCTS_DATA.length})
        </button>
        {CATEGORIES_HIERARCHY.map((cat) => {
          const count = PRODUCTS_DATA.filter((p) => p.category.slug === cat.slug).length;
          return (
            <div key={cat.id}>
              <button
                onClick={() => { setSelectedCategory(cat.slug); setSelectedSubcategory(""); setSelectedType(""); }}
                className={`w-full text-left text-xs py-2 px-3 rounded-xl font-bold transition flex items-center justify-between ${
                  selectedCategory === cat.slug ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] ${selectedCategory === cat.slug ? "text-blue-100" : "text-slate-400"}`}>
                  {count}
                </span>
              </button>

              {/* Subcategories (expand when category selected) */}
              {selectedCategory === cat.slug && cat.subcategories.map((sub) => (
                <div key={sub.id} className="ml-3 mt-1 space-y-1">
                  <button
                    onClick={() => { setSelectedSubcategory(sub.slug); setSelectedType(""); }}
                    className={`w-full text-left text-[11px] py-1.5 px-3 rounded-xl font-bold transition flex items-center justify-between ${
                      selectedSubcategory === sub.slug ? "bg-blue-100 text-blue-800" : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <span>↳ {sub.name}</span>
                  </button>

                  {/* Product Types (expand when subcategory selected) */}
                  {selectedSubcategory === sub.slug && (
                    <div className="ml-3 space-y-0.5">
                      {sub.productTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => setSelectedType(type.slug)}
                          className={`w-full text-left text-[10px] py-1 px-3 rounded-xl font-semibold transition ${
                            selectedType === type.slug ? "text-blue-600 font-black" : "text-slate-400 hover:text-slate-700"
                          }`}
                        >
                          → {type.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Price Range */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
        <p className="text-xs font-black text-slate-900 uppercase tracking-wider">
          Max Price: <span className="text-blue-600">₹{maxPrice}</span>
        </p>
        <input
          type="range" min={500} max={15000} step={250}
          value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
          <span>₹500</span><span>₹15,000</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header + Search + Sort */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              {selectedType
                ? CATEGORIES_HIERARCHY.flatMap((c) => c.subcategories).flatMap((s) => s.productTypes).find((t) => t.slug === selectedType)?.name || "Products"
                : selectedSubcategory
                ? CATEGORIES_HIERARCHY.flatMap((c) => c.subcategories).find((s) => s.slug === selectedSubcategory)?.name || "Products"
                : selectedCategory
                ? CATEGORIES_HIERARCHY.find((c) => c.slug === selectedCategory)?.name || "Products"
                : "All Products"}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              <strong>{filtered.length}</strong> products {searchQuery ? `for "${searchQuery}"` : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}
            <div className="relative flex-1 sm:flex-initial min-w-[200px]">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search products, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-500 focus:outline-none"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2">
                  <X className="w-3.5 h-3.5 text-slate-400" />
                </button>
              )}
            </div>

            {/* Sort */}
            <select
              value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 focus:outline-none"
            >
              <option value="popular">Most Popular</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
              <option value="rating">Highest Rated</option>
            </select>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowMobileFilter(!showMobileFilter)}
              className="sm:hidden flex items-center gap-1.5 px-3 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl"
            >
              <Filter className="w-3.5 h-3.5" /> Filter
            </button>
          </div>
        </div>

        {/* Mobile filter panel */}
        {showMobileFilter && (
          <div className="sm:hidden mt-4 pt-4 border-t border-slate-100">
            <FilterSidebar />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Desktop Sidebar */}
        <aside className="hidden sm:block">
          <FilterSidebar />
        </aside>

        {/* Product Grid */}
        <div className="md:col-span-3">
          {filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 space-y-4">
              <p className="text-slate-500 font-semibold text-sm">No products found.</p>
              <button
                onClick={() => { setSelectedCategory(""); setSelectedSubcategory(""); setSelectedType(""); setSearchQuery(""); setMaxPrice(10000); }}
                className="bg-blue-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filtered.map((prod) => {
                const defaultColor = prod.colors[0];
                const defaultVariant = defaultColor?.variants.find((v) => v.stock > 0) || defaultColor?.variants[0];
                const inStock = defaultColor?.variants.some((v) => v.stock > 0);

                return (
                  <div
                    key={prod.id}
                    className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    {/* Product Image */}
                    <div className="relative aspect-square overflow-hidden bg-slate-100">
                      <img
                        src={defaultColor?.images[0]}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />

                      {/* Top tags */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1">
                        <span className="bg-slate-900/90 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                          POPULAR
                        </span>
                        {!inStock && (
                          <span className="bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full">
                            Out of Stock
                          </span>
                        )}
                      </div>

                      {/* Discount badge */}
                      {defaultVariant && (
                        <span className="absolute top-3 right-10 bg-rose-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full">
                          {defaultVariant.discount}% OFF
                        </span>
                      )}

                      {/* Wishlist button */}
                      <button
                        onClick={() => toggleWishlist(prod.id)}
                        className="absolute top-2.5 right-2.5 p-2 bg-white/90 backdrop-blur rounded-full text-slate-600 hover:text-rose-500 transition shadow-sm"
                      >
                        <Heart className={`w-3.5 h-3.5 ${wishlist.includes(prod.id) ? "fill-rose-500 text-rose-500" : ""}`} />
                      </button>

                      {/* Color dots row */}
                      <div className="absolute bottom-2 left-2 flex gap-1">
                        {prod.colors.slice(0, 4).map((c) => (
                          <span
                            key={c.id}
                            className="w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm"
                            style={{ backgroundColor: c.colorCode }}
                            title={c.colorName}
                          />
                        ))}
                        {prod.colors.length > 4 && (
                          <span className="text-[9px] text-white font-bold bg-black/50 px-1 rounded">+{prod.colors.length - 4}</span>
                        )}
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">{prod.brand}</span>
                          <div className="flex items-center gap-0.5 text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" /> {prod.rating}
                          </div>
                        </div>
                        <Link href={`/products/${prod.slug}`}>
                          <h3 className="font-bold text-xs sm:text-sm text-slate-800 hover:text-blue-600 line-clamp-2 leading-snug transition">
                            {prod.name}
                          </h3>
                        </Link>
                        <p className="text-[10px] text-slate-400 mt-0.5">{prod.productType.name}</p>
                      </div>

                      {/* Price + Cart */}
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-base sm:text-lg font-black text-slate-900">
                              ₹{Math.round((defaultVariant?.priceBeforeDiscount || 0) * (1 - (defaultVariant?.discount || 0) / 100))}
                            </span>
                            <span className="text-[11px] text-slate-400 line-through">
                              ₹{defaultVariant?.priceBeforeDiscount}
                            </span>
                          </div>
                          <p className="text-[10px] text-emerald-600 font-bold">
                            FREE Delivery
                          </p>
                        </div>

                        <button
                          onClick={() => handleAddToCart(prod.id)}
                          disabled={!inStock}
                          className={`p-2.5 rounded-2xl shadow-md transition transform active:scale-95 ${
                            !inStock ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                            : addedItems[prod.id] ? "bg-green-600 text-white"
                            : "bg-blue-600 hover:bg-blue-700 text-white"
                          }`}
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsCatalogPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-xs text-slate-500 font-bold">Loading catalog...</div>}>
      <ProductsCatalogContent />
    </Suspense>
  );
}


