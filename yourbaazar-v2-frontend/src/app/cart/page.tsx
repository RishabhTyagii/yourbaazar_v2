"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck,
  Truck, Tag, Sparkles, CheckCircle2, ChevronRight
} from "lucide-react";

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    cartMrpTotal,
    cartSavings,
    deliveryCharge,
    grandTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    const code = couponCode.trim().toUpperCase();
    if (code === "FESTIVE50" || code === "WELCOME500" || code === "YB100") {
      const discountVal = code === "FESTIVE50" ? Math.min(500, Math.round(cartTotal * 0.15)) : 200;
      setCouponDiscount(discountVal);
      setCouponApplied(true);
    } else {
      setCouponError("Invalid coupon code. Try FESTIVE50 or WELCOME500");
    }
  };

  const handleRemoveCoupon = () => {
    setCouponApplied(false);
    setCouponDiscount(0);
    setCouponCode("");
  };

  const finalGrandTotal = Math.max(0, grandTotal - couponDiscount);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 shadow-sm space-y-6 flex flex-col items-center">
          <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shadow-inner">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Your Shopping Cart is Empty</h2>
            <p className="text-sm text-slate-500 max-w-md">
              Looks like you haven't added anything to your cart yet. Explore our latest drops and trending fashion!
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-8 py-3.5 rounded-2xl shadow-lg shadow-blue-500/20 text-sm transition transform active:scale-95"
          >
            Start Shopping Now <ArrowRight className="w-4 h-4" />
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
        <span className="text-slate-700 font-bold">Shopping Cart ({cartCount} items)</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex items-center justify-between">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              Shopping Cart <span className="text-sm font-bold text-slate-400">({cartCount} items)</span>
            </h1>
            <button
              onClick={clearCart}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline"
            >
              Clear Cart
            </button>
          </div>

          {/* Items */}
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4 sm:gap-6 group transition hover:shadow-md"
              >
                {/* Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <img
                    src={item.colorImage}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 space-y-1 text-center sm:text-left">
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest">{item.brand}</span>
                  <Link href={`/products/${item.slug}`}>
                    <h3 className="text-sm sm:text-base font-bold text-slate-800 hover:text-blue-600 transition line-clamp-1">
                      {item.name}
                    </h3>
                  </Link>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                    <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                      Color: {item.colorName}
                    </span>
                    <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                      Size: {item.size}
                    </span>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-baseline justify-center sm:justify-start gap-2 pt-2">
                    <span className="text-base sm:text-lg font-black text-slate-900">
                      ₹{item.price}
                    </span>
                    {item.mrp > item.price && (
                      <>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{item.mrp}
                        </span>
                        <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
                          {item.discount}% OFF
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Quantity Controls & Remove */}
                <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-4 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition font-bold"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-xs font-black text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Delivery Note */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3 text-xs text-blue-900">
            <Truck className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <div>
              <p className="font-bold">
                {cartTotal >= 2600 ? "Yay! You unlocked FREE Express Delivery 🎉" : `Add ₹${2600 - cartTotal} more for FREE Delivery!`}
              </p>
              <p className="text-[11px] text-blue-700">Estimated delivery within 3-4 business days.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary (Sticky) */}
        <div className="space-y-4 lg:sticky lg:top-24">
          {/* Coupon Box */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm space-y-3">
            <p className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-blue-600" /> Apply Discount Coupon
            </p>

            {couponApplied ? (
              <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 p-3 rounded-2xl text-emerald-800 text-xs font-bold">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>'{couponCode.toUpperCase()}' applied (-₹{couponDiscount})</span>
                </div>
                <button
                  onClick={handleRemoveCoupon}
                  className="text-[11px] text-rose-600 font-bold hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. FESTIVE50"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 uppercase text-xs font-bold px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-slate-900 hover:bg-blue-600 text-white text-xs font-extrabold rounded-xl transition"
                >
                  Apply
                </button>
              </form>
            )}

            {couponError && (
              <p className="text-[11px] text-rose-600 font-bold">{couponError}</p>
            )}
          </div>

          {/* Summary Card */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <h2 className="text-base font-black text-slate-900 uppercase tracking-wider pb-3 border-b border-slate-100">
              Price Details
            </h2>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Total MRP ({cartCount} items)</span>
                <span className="font-semibold text-slate-800">₹{cartMrpTotal}</span>
              </div>

              {cartSavings > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount on MRP</span>
                  <span>− ₹{cartSavings}</span>
                </div>
              )}

              {couponApplied && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Coupon Discount</span>
                  <span>− ₹{couponDiscount}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600">
                <span>Delivery Charge</span>
                {deliveryCharge === 0 ? (
                  <span className="text-emerald-600 font-bold">FREE</span>
                ) : (
                  <span className="font-semibold text-slate-800">₹{deliveryCharge}</span>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline">
                <span className="text-sm font-black text-slate-900">Total Amount</span>
                <span className="text-2xl font-black text-slate-900">₹{finalGrandTotal}</span>
              </div>

              {cartSavings + couponDiscount > 0 && (
                <p className="text-[11px] text-emerald-700 bg-emerald-50 p-2 rounded-xl text-center font-bold">
                  🎉 You will save ₹{cartSavings + couponDiscount} on this order!
                </p>
              )}
            </div>

            <Link
              href="/checkout"
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 text-sm transition transform active:scale-98"
            >
              Proceed to Checkout <ChevronRight className="w-4 h-4" />
            </Link>

            <div className="pt-2 flex items-center justify-center gap-2 text-[10px] text-slate-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Safe & Secure Payments with Razorpay
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
