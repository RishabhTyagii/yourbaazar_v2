"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Heart, ShoppingBag, User, Store, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const { user, isLoggedIn } = useAuth();

  // Hide on standalone auth pages if needed
  const isAuthPage = [
    "/seller/login",
    "/seller/register",
    "/admin/login",
    "/login",
    "/register",
  ].includes(pathname);

  if (isAuthPage) return null;

  const NAV_ITEMS = [
    { label: "Home", href: "/", icon: Home },
    { label: "Explore", href: "/products", icon: Compass },
    { label: "Wishlist", href: "/wishlist", icon: Heart },
    {
      label: "Cart",
      href: "/cart",
      icon: ShoppingBag,
      badge: cartCount > 0 ? cartCount : null,
    },
    {
      label: isLoggedIn ? (user?.is_seller ? "Studio" : "Account") : "Login",
      href: isLoggedIn ? (user?.is_seller ? "/seller/dashboard" : "/account/profile") : "/login",
      icon: user?.is_seller ? Store : User,
    },
  ];

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-2xl py-1.5 px-3">
      <div className="flex items-center justify-around">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition relative ${
                isActive ? "text-blue-600 font-extrabold scale-105" : "text-slate-500 hover:text-slate-900 font-medium"
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : "stroke-[1.8]"}`} />
                {item.badge !== null && item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2 bg-rose-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-pulse">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
