"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ShoppingBag, Heart, ShieldCheck, Truck, Star, RotateCcw,
  ChevronLeft, ChevronRight, ZoomIn, Package, CheckCircle2, AlertTriangle,
} from "lucide-react";
import { PRODUCTS_DATA, Product, ProductColor, Variant } from "@/data/mockProducts";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // Get all images for current color (exactly like old Django template - color_images)
  const getColorImages = (color: ProductColor) => {
    return [
      color.image_main,
      color.image1,
      color.image2,
      color.image3,
      ...(color.image4 ? [color.image4] : []),
    ].filter(Boolean);
  };

  useEffect(() => {
    const found = PRODUCTS_DATA.find((p) => p.slug === slug) || PRODUCTS_DATA[0];
    setProduct(found);
    const defaultColor = found.colors[0];
    setSelectedColor(defaultColor);
    // Auto-select first IN-STOCK variant
    const firstInStock = defaultColor.variants.find((v) => v.stock > 0) || defaultColor.variants[0];
    setSelectedVariant(firstInStock || null);
    setActiveImageIndex(0);
  }, [slug]);

  // When color changes → reset gallery, update price from first in-stock variant (just like old Django changeColor())
  const handleColorChange = (color: ProductColor) => {
    setSelectedColor(color);
    setActiveImageIndex(0);
    const firstInStock = color.variants.find((v) => v.stock > 0) || color.variants[0];
    setSelectedVariant(firstInStock || null);
  };

  // When size/variant selected → update price live (like old selectSize())
  const handleVariantSelect = (variant: Variant) => {
    if (variant.stock <= 0) return; // Out of stock not selectable
    setSelectedVariant(variant);
    setQuantity(1);
  };

  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (!product || !selectedColor || !selectedVariant || selectedVariant.stock <= 0) return;
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      colorId: selectedColor.id,
      colorName: selectedColor.color_name,
      colorImage: selectedColor.image_main,
      variantId: selectedVariant.id,
      size: selectedVariant.size,
      quantity: quantity,
      price: selectedVariant.price_after_discount,
      mrp: selectedVariant.price_before_discount,
      discount: selectedVariant.discount,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  if (!product || !selectedColor) {
    return <div className="flex items-center justify-center py-32 text-slate-500 font-bold text-sm">Loading product...</div>;
  }

  const colorImages = getColorImages(selectedColor);
  const relatedProducts = PRODUCTS_DATA.filter((p) => p.category.slug === product.category.slug && p.id !== product.id).slice(0, 4);

  const isInStock = selectedVariant && selectedVariant.stock > 0;
  const isLowStock = selectedVariant && selectedVariant.stock > 0 && selectedVariant.stock <= 4;

  return (
    <div className="space-y-10 max-w-7xl mx-auto">
      {/* Breadcrumb: Category → Subcategory → Product Type → Product (exact old site logic) */}
      <nav className="text-xs text-slate-400 flex items-center gap-1.5 flex-wrap bg-white rounded-2xl px-4 py-3 border border-slate-100 shadow-sm">
        <Link href="/" className="hover:text-blue-600 font-semibold transition">Home</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category.slug}`} className="hover:text-blue-600 font-semibold transition">
          {product.category.name}
        </Link>
        <span>/</span>
        <Link href={`/products?category=${product.category.slug}&subcategory=${product.subcategory.slug}`} className="hover:text-blue-600 font-semibold transition">
          {product.subcategory.name}
        </Link>
        <span>/</span>
        <Link href={`/products?type=${product.product_type.slug}`} className="hover:text-blue-600 font-semibold transition">
          {product.product_type.name}
        </Link>
        <span>/</span>
        <span className="text-slate-700 font-bold truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

        {/* ── LEFT: Image Gallery (Exact logic from old Django productdetail.html) ── */}
        <div className="space-y-4">
          {/* Main Image Display */}
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-lg group">
            <img
              key={colorImages[activeImageIndex]}
              src={colorImages[activeImageIndex]}
              alt={`${product.name} - ${selectedColor.color_name}`}
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            />

            {/* Overlay Tags */}
            {product.tag && (
              <span className="absolute top-4 left-4 bg-slate-900/90 text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur">
                {product.tag}
              </span>
            )}

            {/* Image Nav Arrows */}
            {colorImages.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev - 1 + colorImages.length) % colorImages.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow text-slate-800 hover:bg-white transition opacity-0 group-hover:opacity-100"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev + 1) % colorImages.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow text-slate-800 hover:bg-white transition opacity-0 group-hover:opacity-100"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Wishlist FAB */}
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur rounded-full shadow-md text-slate-600 hover:text-rose-500 transition"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
            </button>

            {/* Image counter */}
            <span className="absolute bottom-3 right-3 bg-black/50 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {activeImageIndex + 1}/{colorImages.length}
            </span>
          </div>

          {/* Thumbnail Strip (like old Django thumbnail-container) */}
          <div className="flex gap-2.5 overflow-x-auto pb-1">
            {colorImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-[72px] h-[72px] flex-shrink-0 rounded-2xl overflow-hidden border-2 transition-all duration-200 ${
                  activeImageIndex === idx
                    ? "border-blue-600 scale-105 shadow-md"
                    : "border-slate-200 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Product Info + Controls ── */}
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">{product.brand}</span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">{product.name}</h1>
            <p className="text-sm text-slate-500">{product.short_description}</p>

            {/* Rating Row */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex items-center gap-1 bg-green-50 border border-green-200 px-2.5 py-1 rounded-lg text-green-700 text-xs font-black">
                {product.rating}
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <span className="text-xs text-slate-500 font-semibold">{product.reviews_count} Verified Reviews</span>
              {product.cod_available && (
                <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">COD Available</span>
              )}
            </div>
          </div>

          {/* Live Dynamic Price Display (exactly like old site currentPrice / originalPrice) */}
          <div className="bg-gradient-to-r from-slate-50 to-blue-50/30 p-4 rounded-2xl border border-slate-200">
            {selectedVariant ? (
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-4xl font-black text-slate-900">
                  ₹{selectedVariant.price_after_discount}
                </span>
                <span className="text-lg text-slate-400 line-through font-semibold">
                  ₹{selectedVariant.price_before_discount}
                </span>
                <span className="bg-rose-600 text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-sm">
                  {selectedVariant.discount}% OFF
                </span>
              </div>
            ) : (
              <p className="text-slate-500 text-sm font-semibold">Select size to see price</p>
            )}
            {selectedVariant && (
              <p className="text-xs text-slate-500 mt-1">
                You save ₹{selectedVariant.price_before_discount - selectedVariant.price_after_discount} on this item!
              </p>
            )}
          </div>

          {/* ── COLOR / VARIANT SELECTOR (like old Django all_colors loop with image previews) ── */}
          <div className="space-y-3">
            <p className="text-xs font-black text-slate-700 uppercase tracking-wider">
              Color / Variant: <span className="text-slate-900 normal-case font-bold">{selectedColor.color_name}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => handleColorChange(color)}
                  title={color.color_name}
                  className={`relative w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all duration-200 ${
                    selectedColor.id === color.id
                      ? "border-blue-600 scale-105 shadow-lg ring-2 ring-blue-200"
                      : "border-slate-200 hover:border-slate-400 hover:scale-105"
                  }`}
                >
                  {/* Shows color's image_main just like old onmouseover previewColor() */}
                  <img src={color.image_main} alt={color.color_name} className="w-full h-full object-cover" />
                  <span
                    className="absolute bottom-0 left-0 right-0 py-0.5 text-[8px] font-bold text-white text-center truncate px-0.5"
                    style={{ background: "rgba(0,0,0,0.55)" }}
                  >
                    {color.color_name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── SIZE / VARIANT SELECTOR (like old Django variants loop with stock + price) ── */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-black text-slate-700 uppercase tracking-wider">Select Size / Pack</p>
              <button className="text-xs text-blue-600 font-bold hover:underline">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedColor.variants.map((variant) => {
                const isOOS = variant.stock <= 0;
                const isLow = variant.stock > 0 && variant.stock <= 4;
                const isActive = selectedVariant?.id === variant.id;

                return (
                  <button
                    key={variant.id}
                    onClick={() => handleVariantSelect(variant)}
                    disabled={isOOS}
                    title={isOOS ? "Out of Stock" : `₹${variant.price_after_discount} | ${variant.stock} left`}
                    className={`relative min-w-[56px] h-14 px-3 rounded-2xl font-bold text-sm border-2 flex flex-col items-center justify-center transition-all duration-200 ${
                      isOOS
                        ? "border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed line-through"
                        : isActive
                        ? "border-blue-600 bg-blue-600 text-white shadow-lg scale-105"
                        : "border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50"
                    }`}
                  >
                    <span className="text-sm font-black">{variant.size}</span>
                    {/* Show "X left" badge for low stock (like old variant.stock < 5 logic) */}
                    {isLow && !isOOS && (
                      <span className={`text-[9px] font-bold ${isActive ? "text-blue-100" : "text-rose-500"}`}>
                        {variant.stock} left!
                      </span>
                    )}
                    {isOOS && (
                      <span className="text-[9px] text-slate-300">OOS</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Live price hint (variant price updates when selected) */}
            {selectedVariant && (
              <p className="text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 font-medium">
                {selectedVariant.size}: <strong className="text-slate-800">₹{selectedVariant.price_after_discount}</strong> · MRP ₹{selectedVariant.price_before_discount} · {selectedVariant.stock > 0 ? `${selectedVariant.stock} in stock` : "Out of Stock"}
              </p>
            )}
          </div>

          {/* Quantity Selector */}
          {selectedVariant && selectedVariant.stock > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-xs font-black text-slate-700 uppercase">Qty:</span>
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 text-slate-700 hover:bg-slate-100 flex items-center justify-center font-bold transition"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-black text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(selectedVariant.stock, q + 1))}
                  className="w-9 h-9 text-slate-700 hover:bg-slate-100 flex items-center justify-center font-bold transition"
                >
                  +
                </button>
              </div>
              <span className="text-xs text-slate-400">Max {selectedVariant.stock} units</span>
            </div>
          )}

          {/* Stock Alert */}
          {isLowStock && (
            <div className="flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2">
              <AlertTriangle className="w-4 h-4" />
              Hurry! Only {selectedVariant?.stock} units left in this size!
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={!isInStock}
              className={`flex-1 font-extrabold py-4 px-6 rounded-2xl shadow-xl transition flex items-center justify-center gap-2 text-sm ${
                !isInStock
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                  : addedToCart
                  ? "bg-green-600 text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {addedToCart ? (
                <><CheckCircle2 className="w-5 h-5" /> Added to Cart!</>
              ) : (
                <><ShoppingBag className="w-5 h-5" /> Add to Cart</>
              )}
            </button>

            <Link
              href="/checkout"
              className="flex-1 bg-slate-900 hover:bg-black text-white font-extrabold py-4 px-6 rounded-2xl shadow-xl transition flex items-center justify-center gap-2 text-sm text-center"
            >
              Buy Now
            </Link>
          </div>

          {/* Delivery Info Badges */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2.5 text-xs">
            <div className="flex items-center gap-2.5 text-slate-700">
              <Truck className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <span><strong>Free Express Delivery</strong> · Orders above ₹2,600</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700">
              <RotateCcw className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span><strong>7 Days Easy Return</strong> · Doorstep pickup & instant refund</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700">
              <ShieldCheck className="w-4 h-4 text-purple-600 flex-shrink-0" />
              <span><strong>100% Authentic</strong> · Verified seller — {product.brand}</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700">
              <Package className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span>Shipping: {product.shipping_charge === 0 ? <strong>FREE</strong> : `₹${product.shipping_charge}`}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Description */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-black text-slate-900">Product Details & Description</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 bg-slate-50 rounded-2xl p-4">
          <div><span className="font-bold text-slate-900 block mb-0.5">SKU</span>{product.sku}</div>
          <div><span className="font-bold text-slate-900 block mb-0.5">Category</span>{product.category.name}</div>
          <div><span className="font-bold text-slate-900 block mb-0.5">Subcategory</span>{product.subcategory.name}</div>
          <div><span className="font-bold text-slate-900 block mb-0.5">Product Type</span>{product.product_type.name}</div>
          <div><span className="font-bold text-slate-900 block mb-0.5">Brand</span>{product.brand}</div>
          <div><span className="font-bold text-slate-900 block mb-0.5">Colors Available</span>{product.colors.length} Variants</div>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
      </div>

      {/* Customer Ratings & Reviews Section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              Customer Ratings & Reviews
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Verified purchaser opinions & ratings</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 px-3 py-1.5 rounded-xl text-green-800 font-black text-base">
              <span>{product.rating}</span>
              <Star className="w-4 h-4 fill-green-600 text-green-600" />
            </div>
            <span className="text-xs text-slate-500 font-bold">{product.reviews_count} Reviews</span>
          </div>
        </div>

        {/* Rating Breakdown Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-100">
          <div className="space-y-2">
            {[
              { stars: 5, pct: "75%", count: 180 },
              { stars: 4, pct: "18%", count: 42 },
              { stars: 3, pct: "5%", count: 12 },
              { stars: 2, pct: "1%", count: 2 },
              { stars: 1, pct: "1%", count: 1 },
            ].map((bar) => (
              <div key={bar.stars} className="flex items-center gap-2 text-xs">
                <span className="w-10 font-bold text-slate-600">{bar.stars} ★</span>
                <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: bar.pct }} />
                </div>
                <span className="w-8 text-[11px] text-slate-400 font-semibold">{bar.count}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-center items-center text-center space-y-2 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-6">
            <p className="text-xs font-bold text-slate-700">Have you purchased this item?</p>
            <button className="px-5 py-2.5 bg-slate-900 hover:bg-blue-600 text-white rounded-xl text-xs font-black transition shadow-md">
              Write a Review
            </button>
          </div>
        </div>

        {/* Recent Reviews */}
        <div className="space-y-4 pt-2">
          {[
            {
              author: "Aman Sharma",
              date: "24 Aug 2026",
              rating: 5,
              title: "Amazing quality & true to size!",
              comment: "The denim wash and stitching is top notch. Looks exactly like the picture. Fits oversized perfectly as described.",
              verified: true,
            },
            {
              author: "Priya Malhotra",
              date: "18 Aug 2026",
              rating: 5,
              title: "Value for money product",
              comment: "Super comfortable fabric and fast 2-day delivery by Shiprocket. Highly recommend this brand!",
              verified: true,
            },
          ].map((rev, idx) => (
            <div key={idx} className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-slate-900">{rev.author}</span>
                  {rev.verified && (
                    <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      Verified Buyer
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-slate-400 font-medium">{rev.date}</span>
              </div>

              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < rev.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"
                    }`}
                  />
                ))}
                <span className="text-xs font-bold text-slate-800 ml-1.5">{rev.title}</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            More from {product.category.name}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((p) => {
              const defaultColor = p.colors[0];
              const defaultVariant = defaultColor?.variants.find((v) => v.stock > 0) || defaultColor?.variants[0];
              return (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition group"
                >
                  <div className="aspect-square overflow-hidden bg-slate-100">
                    <img
                      src={defaultColor?.image_main}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-3 sm:p-4 space-y-1">
                    <p className="text-[10px] font-extrabold text-blue-600 uppercase">{p.brand}</p>
                    <h3 className="font-bold text-xs text-slate-800 line-clamp-2">{p.name}</h3>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm font-black text-slate-900">₹{defaultVariant?.price_after_discount}</span>
                      <span className="text-xs text-slate-400 line-through">₹{defaultVariant?.price_before_discount}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
