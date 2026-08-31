"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ShoppingBag, Heart, ShieldCheck, Truck, Star, RotateCcw,
  ChevronLeft, ChevronRight, Package, CheckCircle2, AlertTriangle, Sparkles,
} from "lucide-react";
import { PRODUCTS_DATA, Product, ProductColor, ProductVariant } from "@/data/mockProducts";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();

  useEffect(() => {
    const found = PRODUCTS_DATA.find((p) => p.slug === slug) || PRODUCTS_DATA[0];
    setProduct(found);
    const defaultColor = found.colors[0];
    setSelectedColor(defaultColor);
    const firstInStock = defaultColor.variants.find((v) => v.stock > 0) || defaultColor.variants[0];
    setSelectedVariant(firstInStock || null);
    setActiveImageIndex(0);
  }, [slug]);

  const handleColorChange = (color: ProductColor) => {
    setSelectedColor(color);
    setActiveImageIndex(0);
    const firstInStock = color.variants.find((v) => v.stock > 0) || color.variants[0];
    setSelectedVariant(firstInStock || null);
  };

  const handleVariantSelect = (variant: ProductVariant) => {
    if (variant.stock <= 0) return;
    setSelectedVariant(variant);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (!product || !selectedColor || !selectedVariant || selectedVariant.stock <= 0) return;
    const finalPrice = selectedVariant.priceBeforeDiscount * (1 - selectedVariant.discount / 100);
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      colorId: selectedColor.id,
      colorName: selectedColor.colorName,
      colorImage: selectedColor.images[0],
      variantId: selectedVariant.id,
      size: selectedVariant.size,
      quantity: quantity,
      price: Math.round(finalPrice),
      mrp: selectedVariant.priceBeforeDiscount,
      discount: selectedVariant.discount,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  if (!product || !selectedColor) {
    return <div className="flex items-center justify-center py-32 text-slate-500 font-bold text-sm">Loading product details...</div>;
  }

  const currentImages = selectedColor.images;
  const activeImage = currentImages[activeImageIndex] || currentImages[0];
  const relatedProducts = PRODUCTS_DATA.filter((p) => p.category.slug === product.category.slug && p.id !== product.id).slice(0, 4);

  const isInStock = selectedVariant && selectedVariant.stock > 0;
  const isLowStock = selectedVariant && selectedVariant.stock > 0 && selectedVariant.stock <= 5;
  const currentFinalPrice = selectedVariant
    ? Math.round(selectedVariant.priceBeforeDiscount * (1 - selectedVariant.discount / 100))
    : 0;

  return (
    <div className="space-y-10 max-w-7xl mx-auto py-2">
      {/* ── Breadcrumb Navigation: Category -> Subcategory -> ProductType -> Product ── */}
      <nav className="text-xs text-slate-400 flex items-center gap-1.5 flex-wrap bg-white rounded-2xl px-4 py-3 border border-slate-100 shadow-sm">
        <Link href="/" className="hover:text-blue-600 font-semibold transition">Home</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category.slug}`} className="hover:text-blue-600 font-semibold transition">
          {product.category.name}
        </Link>
        <span>/</span>
        <Link href={`/products?subcategory=${product.subcategory.slug}`} className="hover:text-blue-600 font-semibold transition">
          {product.subcategory.name}
        </Link>
        <span>/</span>
        <Link href={`/products?type=${product.productType.slug}`} className="hover:text-blue-600 font-semibold transition">
          {product.productType.name}
        </Link>
        <span>/</span>
        <span className="text-slate-700 font-bold truncate max-w-[220px]">{product.name}</span>
      </nav>

      {/* ── Main Product Detail Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Left Gallery (5 images per color) */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-lg group">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            {selectedVariant && selectedVariant.discount > 0 && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                {selectedVariant.discount}% OFF
              </span>
            )}
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur rounded-full text-slate-700 hover:text-rose-500 transition shadow-md"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`} />
            </button>
          </div>

          {/* 5 Thumbnails Strip per Color */}
          <div className="flex gap-3 overflow-x-auto pb-1">
            {currentImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition flex-shrink-0 ${
                  activeImageIndex === idx ? "border-blue-600 scale-105 shadow-md" : "border-slate-200 opacity-70 hover:opacity-100"
                }`}
              >
                <img src={img} alt="Thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Info Panel with Live Variant Price Dynamic Calculation */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                {product.brand}
              </span>
              <span className="text-[11px] font-mono text-slate-400">SKU: {product.sku}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 pt-1">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-600">
                {product.rating} ({product.reviewsCount} verified reviews)
              </span>
            </div>
          </div>

          {/* Price Box */}
          {selectedVariant && (
            <div className="bg-gradient-to-r from-slate-50 to-blue-50/50 p-5 rounded-3xl border border-slate-200 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-slate-900">₹{currentFinalPrice}</span>
                  {selectedVariant.discount > 0 && (
                    <span className="text-base text-slate-400 line-through font-semibold">
                      ₹{selectedVariant.priceBeforeDiscount}
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-bold text-emerald-600 pt-0.5">
                  Inclusive of all taxes • Free Delivery Available
                </p>
              </div>

              {selectedVariant.discount > 0 && (
                <span className="bg-rose-100 text-rose-700 text-xs font-black px-3 py-1.5 rounded-xl border border-rose-200">
                  Save ₹{selectedVariant.priceBeforeDiscount - currentFinalPrice}
                </span>
              )}
            </div>
          )}

          {/* Color Selector */}
          <div className="space-y-3">
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
              Color: <span className="text-blue-600">{selectedColor.colorName}</span>
            </label>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleColorChange(c)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold border transition flex items-center gap-2 ${
                    selectedColor.id === c.id
                      ? "border-blue-600 bg-blue-50 text-blue-700 shadow-md ring-2 ring-blue-600/20"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/10 shadow-inner"
                    style={{ backgroundColor: c.colorCode }}
                  />
                  {c.colorName}
                </button>
              ))}
            </div>
          </div>

          {/* Size & Stock Variant Selector */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                Select Size: <span className="text-slate-900">{selectedVariant?.size}</span>
              </label>
              {isLowStock && (
                <span className="text-[11px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> Only {selectedVariant?.stock} left!
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {selectedColor.variants.map((v) => {
                const isSelected = selectedVariant?.id === v.id;
                const isOutOfStock = v.stock <= 0;
                return (
                  <button
                    key={v.id}
                    disabled={isOutOfStock}
                    onClick={() => handleVariantSelect(v)}
                    className={`min-w-[54px] h-12 px-4 rounded-2xl font-black text-sm border flex items-center justify-center transition relative ${
                      isSelected
                        ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                        : isOutOfStock
                        ? "border-slate-200 text-slate-300 bg-slate-100 cursor-not-allowed line-through"
                        : "border-slate-200 text-slate-800 hover:border-slate-400 bg-white shadow-sm"
                    }`}
                  >
                    {v.size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Stepper */}
          <div className="flex items-center gap-4">
            <label className="text-xs font-black text-slate-700 uppercase">Quantity:</label>
            <div className="flex items-center border border-slate-200 bg-slate-50 rounded-xl overflow-hidden font-extrabold text-xs">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 hover:bg-slate-200 text-slate-700"
              >
                -
              </button>
              <span className="px-4 py-2 text-slate-900">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(selectedVariant?.stock || 10, quantity + 1))}
                className="px-3 py-2 hover:bg-slate-200 text-slate-700"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="pt-2">
            <button
              disabled={!isInStock}
              onClick={handleAddToCart}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-extrabold rounded-2xl shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2 transition transform active:scale-98 text-sm"
            >
              <ShoppingBag className="w-5 h-5" />
              {addedToCart ? "Added to Shopping Cart! ✓" : !isInStock ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>

          {/* Trust Perks */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-600">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <span><strong>Free Delivery</strong> &gt; ₹2600</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span><strong>7 Days Return</strong> Pickup</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
