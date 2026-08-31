"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard, Package, ShoppingCart, Wallet, Bell,
  User, ShieldCheck, Plus, ExternalLink, LogOut,
  FileText, TrendingUp, HelpCircle, CheckSquare, MessageSquare, Truck, Star
} from "lucide-react";

export default function SellerNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const SELLER_LINKS = [
    { label: "Dashboard", href: "/seller/dashboard", icon: LayoutDashboard },
    { label: "My Wallet", href: "/seller/wallet", icon: Wallet },
    { label: "Raise Withdrawal", href: "/seller/wallet/withdraw", icon: TrendingUp },
    { label: "My Orders", href: "/seller/orders", icon: ShoppingCart },
    { label: "Add Product", href: "/seller/products/new", icon: Plus },
    { label: "My Products", href: "/seller/products", icon: Package },
    { label: "Drafts", href: "/seller/drafts", icon: FileText, badge: "2" },
    { label: "Notifications", href: "/seller/notifications", icon: Bell, badge: "3" },
    { label: "Profit Analysis", href: "/seller/reports/profit", icon: TrendingUp },
    { label: "Share Review", href: "/seller/reviews/new", icon: Star },
    { label: "Contact Us", href: "/contact", icon: HelpCircle },
    { label: "View Profile", href: "/seller/profile", icon: User },
  ];

  const ADMIN_LINKS = [
    { label: "Admin Dashboard", href: "/admin/sellers", icon: ShieldCheck },
    { label: "Wallet & Add Transaction", href: "/admin/wallet", icon: Wallet },
    { label: "Order Status Management", href: "/admin/orders", icon: Truck },
    { label: "Product Approval", href: "/admin/products/drafts", icon: CheckSquare, badge: "4" },
    { label: "Seller Approvals", href: "/admin/sellers", icon: ShieldCheck, badge: "2" },
    { label: "Contact Queries", href: "/admin/queries", icon: MessageSquare, badge: "2" },
    { label: "About Us", href: "/about", icon: ExternalLink },
    { label: "View Profile", href: "/seller/profile", icon: User },
  ];

  const isAdminSection = pathname.startsWith("/admin");
  const isSuperUser = (user as any)?.is_superuser;

  const handleLogout = () => {
    logout();
    router.push(isAdminSection ? "/admin/login" : "/seller/login");
  };

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50 shadow-md">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/seller/dashboard" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-black text-white shadow-md">
              YB
            </div>
            <div>
              <span className="font-black text-base text-white tracking-tight">YourBaazar</span>
              <span className="text-[10px] font-black text-amber-400 bg-amber-400/10 border border-amber-400/20 px-1.5 rounded ml-1.5 uppercase">
                {isAdminSection ? "ADMIN PANEL" : "SELLER STUDIO"}
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {!isAdminSection && (
            <Link
              href="/seller/products/new"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow transition"
            >
              <Plus className="w-3.5 h-3.5" /> List New Product
            </Link>
          )}

          {/* Admin panel link only shown if user is superuser */}
          {isSuperUser && (
            <Link
              href={isAdminSection ? "/seller/dashboard" : "/admin/sellers"}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                isAdminSection
                  ? "bg-purple-600 text-white border-purple-500"
                  : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              {isAdminSection ? "Seller Studio" : "Admin Panel"}
            </Link>
          )}

          <Link
            href="/"
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition"
            title="View Live Storefront"
          >
            <ExternalLink className="w-4 h-4" />
          </Link>

          {/* Explicit Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 px-3 py-1.5 bg-rose-600/90 hover:bg-rose-600 text-white text-xs font-bold rounded-xl transition shadow"
            title="Sign Out of Portal"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </div>

      {/* Sub Nav — horizontal scroll on mobile */}
      <div className="bg-slate-950 border-t border-slate-800/80 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex gap-1 overflow-x-auto py-2 scrollbar-none">
          {(isAdminSection ? ADMIN_LINKS : SELLER_LINKS).map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition relative ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <link.icon className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{link.label}</span>
                {link.badge && (
                  <span className="bg-rose-500 text-white text-[9px] font-black px-1.5 rounded-full leading-tight">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
