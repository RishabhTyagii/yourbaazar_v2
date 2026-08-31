"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  Plus, List, FileText, ShoppingCart, Bell, Wallet, TrendingUp, Star,
  ClipboardList, RefreshCw, Truck, UserCheck, Users, ShieldCheck,
  ShoppingBag, LogOut, ArrowRight
} from "lucide-react";

export default function SellerDashboardPage() {
  const router = useRouter();
  const { user, isLoggedIn, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"seller" | "admin">("seller");
  const walletBalance = "48,500";

  // Auth Guard: If not logged in, redirect to seller login page
  if (typeof window !== "undefined" && !isLoggedIn) {
    window.location.href = "/seller/login";
    return null;
  }

  const isSuperUser = (user as any)?.is_superuser;

  const handleLogout = () => {
    logout();
    window.location.href = "/seller/login";
  };

  const SELLER_NAV_ITEMS = [
    { label: "Add Product", href: "/seller/products/new", icon: Plus, badge: null },
    { label: "Seller Products", href: "/seller/products", icon: List, badge: null },
    { label: "Drafts", href: "/seller/drafts", icon: FileText, badge: "2" },
    { label: "Orders", href: "/seller/orders", icon: ShoppingCart, badge: null },
    { label: "Notifications", href: "/seller/notifications", icon: Bell, badge: "3" },
    { label: "Seller Wallet", href: "/seller/wallet", icon: Wallet, badge: null },
    { label: "Profit Analysis", href: "/seller/reports/profit", icon: TrendingUp, badge: null },
    { label: "Share Review", href: "/seller/reviews/new", icon: Star, badge: null },
  ];

  const ADMIN_NAV_ITEMS = [
    { label: "Admin Product List", href: "/admin/products/drafts", icon: ClipboardList },
    { label: "Admin Transactions", href: "/admin/wallet", icon: RefreshCw },
    { label: "Order Status Management", href: "/admin/orders", icon: Truck },
    { label: "Seller Approval", href: "/admin/sellers", icon: UserCheck },
    { label: "Seller Management", href: "/admin/sellers", icon: Users },
    { label: "Review Management", href: "/seller/reviews", icon: Star },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-2">
      {/* Top Banner Header (Matches Screenshot 2 & 3 with Logout Button) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-md">
            YB
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              YourBaazar Seller Hub
            </h1>
            <p className="text-xs text-slate-500 font-medium">Verified Merchant Portal • Urban Vibe Apparels</p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <Link
            href="/seller/wallet"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5"
          >
            <Wallet className="w-4 h-4" /> ₹{walletBalance}
          </Link>
          <Link
            href="/"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow transition"
          >
            Home
          </Link>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1.5"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      {/* Navigation Tabs Switcher (Seller Navigation vs Admin Navigation if SuperUser) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-2">
        <div className={`grid ${isSuperUser ? "grid-cols-2" : "grid-cols-1"} text-center text-sm font-extrabold border-b border-slate-100 pb-2`}>
          <button
            onClick={() => setActiveTab("seller")}
            className={`py-3.5 rounded-2xl transition flex items-center justify-center gap-2 ${
              activeTab === "seller"
                ? "bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <ShoppingBag className="w-4 h-4" /> Seller Navigation
          </button>

          {isSuperUser && (
            <button
              onClick={() => setActiveTab("admin")}
              className={`py-3.5 rounded-2xl transition flex items-center justify-center gap-2 ${
                activeTab === "admin"
                  ? "bg-cyan-50 text-cyan-700 border-b-2 border-cyan-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> Admin Navigation
            </button>
          )}
        </div>

        {/* Tab Content Cards */}
        <div className="p-6">
          {(activeTab === "seller" || !isSuperUser) && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {SELLER_NAV_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={idx}
                    href={item.href}
                    className="bg-slate-50/80 hover:bg-white hover:border-indigo-400 border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition group shadow-sm hover:shadow-md text-center relative"
                  >
                    {item.badge && (
                      <span className="absolute top-3 right-3 bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}

          {activeTab === "admin" && isSuperUser && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {ADMIN_NAV_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={idx}
                    href={item.href}
                    className="bg-slate-50/80 hover:bg-white hover:border-cyan-400 border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition group shadow-sm hover:shadow-md text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-cyan-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 group-hover:text-cyan-700 transition">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
        <h2 className="text-lg font-black text-indigo-600 flex items-center gap-2">
          How It Works
        </h2>
        <ol className="space-y-2.5 text-xs text-slate-700 font-semibold list-decimal list-inside pl-2 leading-relaxed">
          <li>Create your seller account</li>
          <li>Complete KYC: GST/PAN, pickup address, bank details</li>
          <li>List your products with images and pricing</li>
          <li>Ship orders using our logistics partners</li>
          <li>Get paid directly to your bank account</li>
        </ol>
      </div>
    </div>
  );
}
