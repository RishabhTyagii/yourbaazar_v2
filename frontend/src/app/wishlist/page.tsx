"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart, ShoppingBag, Trash2, ArrowRight, Star,
  ShieldCheck, Sparkles, AlertCircle
} from "lucide-react";
import { PRODUCTS_DATA, Product } from "@/data/mockProducts";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { addToCart } = useCart();
  const [wishlistItems, setWishlistItems] = useState<Product[]>(PRODUCTS_DATA.slice(0, 4));
  const [addedItems, setAddedItems] = useState<{ [id: number]: boolean }>({});

  const handleRemove = (id: number) => {
    setWishlistItems((prev) => prev.filter((p) => p.id !== id));
  };

  const handleMoveToCart = (prod: Product) => {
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

    setAddedItems((prev) => ({ ...prev, [prod.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [prod.id]: false }));
      handleRemove(prod.id); // Remove from wishlist once moved to cart
    }, 1200);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 shadow-sm space-y-6 flex flex-col items-center">
          <div className="w-24 h-24 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center shadow-inner">
            <Heart className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Your Wishlist is Empty</h2>
            <p className="text-sm text-slate-500 max-w-md">
              Save your favorite streetwear, ethnic sarees, sneakers and luxury watches here to buy later.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-8 py-3.5 rounded-2xl shadow-lg shadow-blue-500/20 text-sm transition transform active:scale-95"
          >
            Explore Trending Drops <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <nav className="text-xs text-slate-400 flex items-center gap-1.5 bg-white rounded-2xl px-4 py-3 border border-slate-100 shadow-sm">
        <Link href="/" className="hover:text-blue-600 font-semibold transition">Home</Link>
        <span>/</span>
        <span className="text-slate-700 font-bold">My Wishlist ({wishlistItems.length} items)</span>
      </nav>

      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              My Saved Items <span className="text-sm font-bold text-slate-400">({wishlistItems.length})</span>
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">Move items to cart before stocks run out!</p>
          </div>

          <button
            onClick={() => setWishlistItems([])}
            className="text-xs font-bold text-rose-600 hover:underline"
          >
            Clear All
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((prod) => {
            const color = prod.colors[0];
            const variant = color?.variants.find((v) => v.stock > 0) || color?.variants[0];
            const inStock = color?.variants.some((v) => v.stock > 0);

            return (
              <div
                key={prod.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-slate-100">
                  <img
                    src={color?.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemove(prod.id)}
                    className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 shadow-md transition"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  {/* Stock tag */}
                  {!inStock ? (
                    <span className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase">
                      Out of Stock
                    </span>
                  ) : variant && variant.discount > 0 ? (
                    <span className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full">
                      {variant.discount}% OFF
                    </span>
                  ) : null}

                  {/* Available Colors Dot preview */}
                  <div className="absolute bottom-2.5 left-2.5 flex gap-1 bg-black/40 backdrop-blur p-1 rounded-full">
                    {prod.colors.map((c) => (
                      <span
                        key={c.id}
                        className="w-2.5 h-2.5 rounded-full border border-white"
                        style={{ backgroundColor: c.colorCode }}
                        title={c.colorName}
                      />
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">{prod.brand}</span>
                      <div className="flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded text-[10px] font-bold text-amber-700">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {prod.rating}
                      </div>
                    </div>
                    <Link href={`/products/${prod.slug}`}>
                      <h3 className="font-bold text-slate-800 text-xs sm:text-sm hover:text-blue-600 line-clamp-2 transition leading-snug">
                        {prod.name}
                      </h3>
                    </Link>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base sm:text-lg font-black text-slate-900">
                        ₹{variant ? Math.round(variant.priceBeforeDiscount * (1 - variant.discount / 100)) : ""}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{variant?.priceBeforeDiscount}
                      </span>
                    </div>

                    {/* Move to Cart button */}
                    <button
                      onClick={() => handleMoveToCart(prod)}
                      disabled={!inStock}
                      className={`w-full py-2.5 rounded-xl font-black text-xs shadow-md transition flex items-center justify-center gap-2 transform active:scale-95 ${
                        !inStock
                          ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                          : addedItems[prod.id]
                          ? "bg-emerald-600 text-white"
                          : "bg-blue-600 hover:bg-blue-700 text-white"
                      }`}
                    >
                      {addedItems[prod.id] ? (
                        "Moved to Cart! ✓"
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" /> Move to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

