"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import SellerNavbar from "./SellerNavbar";
import {
  Search,
  ShoppingBag,
  Heart,
  User as UserIcon,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  ArrowRight,
  TrendingUp,
  LogOut,
  Package,
  ShieldCheck,
  Video,
} from "lucide-react";
import { CATEGORIES_DATA, CATEGORIES_HIERARCHY, PRODUCTS_DATA, Product } from "@/data/mockProducts";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount } = useCart();
  const { user, isLoggedIn, logout } = useAuth();

  const isAuthPage =
    pathname === "/seller/login" ||
    pathname === "/seller/register" ||
    pathname === "/admin/login" ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password";

  if (isAuthPage) {
    return null;
  }

  if (pathname.startsWith("/seller") || pathname.startsWith("/admin")) {
    if (!isLoggedIn) {
      return null;
    }
    return <SellerNavbar />;
  }

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeCategoryDropdown, setActiveCategoryDropdown] = useState<number | null>(null);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Real-time live search logic
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setIsSearchOpen(false);
      return;
    }

    const q = searchQuery.toLowerCase();
    const matches = PRODUCTS_DATA.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q) ||
        p.subcategory.name.toLowerCase().includes(q) ||
        p.productType.name.toLowerCase().includes(q)
      );
    }).slice(0, 6);

    setSearchResults(matches);
    setIsSearchOpen(true);
  }, [searchQuery]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsSearchOpen(false);
      }
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      router.push(`/products?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top Notification Bar */}
      <div className="bg-slate-900 text-white text-[11px] font-semibold py-1.5 px-4 text-center tracking-wide">
        <span>⚡ India's Best Shopping Destination | Free Delivery above ₹2,600 | 7 Days Easy Returns</span>
      </div>

      <div className="max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Custom User Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
            <img
              src="/logo.png"
              alt="YourBaazar Logo"
              className="h-10 sm:h-14 w-auto object-contain rounded-xl shadow-sm group-hover:scale-105 transition"
            />
            <span className="text-xl sm:text-2xl font-black bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight hidden sm:inline">
              YourBaazar
            </span>
          </Link>

          {/* Real-time Live Search Input Bar */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-xl mx-2 hidden sm:block">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search for denim, sneakers, kurtas, watches, audio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim() && setIsSearchOpen(true)}
                className="w-full pl-11 pr-4 py-2.5 bg-slate-100/90 border border-slate-200 rounded-full text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none transition shadow-inner"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </form>

            {/* Live Autocomplete Dropdown */}
            {isSearchOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500 font-bold">
                  <span className="flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-600" /> Live Search Results
                  </span>
                  <span>{searchResults.length} items found</span>
                </div>

                {searchResults.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500">
                    No matching products found for "{searchQuery}"
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                    {searchResults.map((p) => {
                      const defaultColor = p.colors[0];
                      const defaultVariant = defaultColor?.variants[0];
                      return (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          onClick={() => setIsSearchOpen(false)}
                          className="p-3 flex items-center gap-3 hover:bg-blue-50/60 transition group"
                        >
                          <img
                            src={defaultColor?.images[0] || "/placeholder.jpg"}
                            alt={p.name}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-100 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-extrabold text-blue-600 uppercase">
                              {p.brand} • {p.category.name}
                            </p>
                            <h4 className="font-bold text-xs text-slate-800 truncate group-hover:text-blue-600 transition">
                              {p.name}
                            </h4>
                            <p className="text-[11px] text-slate-400">
                              Type: <strong>{p.productType.name}</strong>
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <span className="font-black text-xs sm:text-sm text-slate-900 block">
                              ₹{Math.round((defaultVariant?.priceBeforeDiscount || 0) * (1 - (defaultVariant?.discount || 0) / 100)) || 0}
                            </span>
                            <span className="text-[10px] text-rose-600 font-bold">
                              {defaultVariant?.discount}% OFF
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

            {/* Go to Admin buttons when logged in as admin (Desktop only in top header bar to prevent mobile overflow) */}
            {(user?.is_superuser || user?.is_staff) && (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  href="/admin/sellers"
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 whitespace-nowrap"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-300" /> Go to Admin
                </Link>
                <a
                  href="http://localhost:8000/admin"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1.5 border border-purple-400/40 whitespace-nowrap"
                  title="Open Django Admin Panel on Port 8000"
                >
                  <ShieldCheck className="w-4 h-4 text-purple-300" /> Django Admin
                </a>
              </div>
            )}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/wishlist"
              className="p-2.5 text-slate-700 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition relative"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </Link>

            {/* Cart Icon with Live Count Badge */}
            <Link
              href="/cart"
              className="p-2.5 text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition relative"
              title="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-in zoom-in-50">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Account / Auth menu */}
            {isLoggedIn && user ? (
              <div ref={userMenuRef} className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-full text-xs font-bold transition border border-slate-200"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-[80px] truncate hidden md:inline">{user.name}</span>
                  <ChevronDown className="w-3 h-3 text-slate-500" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-black text-slate-900 truncate">{user.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/orders"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                    >
                      <Package className="w-4 h-4 text-blue-600" /> My Orders
                    </Link>
                    <Link
                      href="/wishlist"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                    >
                      <Heart className="w-4 h-4 text-rose-500" /> My Wishlist
                    </Link>
                    <Link
                      href="/account/profile"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                    >
                      <UserIcon className="w-4 h-4 text-slate-500" /> My Profile
                    </Link>
                    {/* Seller Studio: only visible to sellers */}
                    {(user as any)?.is_seller && (
                      <Link
                        href="/seller/dashboard"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50 transition"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-600" /> Seller Studio
                      </Link>
                    )}
                    {/* Admin Panel links */}
                    {(user as any)?.is_superuser && (
                      <>
                        <Link
                          href="/admin/sellers"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50 transition"
                        >
                          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Admin Studio
                        </Link>
                        <Link
                          href="/admin/reels"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50 transition"
                        >
                          <Video className="w-4 h-4 text-blue-600" /> Video Reels Manager
                        </Link>
                        <a
                          href="http://localhost:8000/admin"
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-purple-700 hover:bg-purple-50 transition"
                        >
                          <ShieldCheck className="w-4 h-4 text-purple-600" /> Django Admin (8000)
                        </a>
                      </>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 transition border-t border-slate-100"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-blue-600 text-white rounded-full text-xs font-bold transition shadow-sm"
              >
                <UserIcon className="w-3.5 h-3.5" /> Sign In
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="sm:hidden p-2 text-slate-700"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Multi-Tier Category Nav Bar with Subcategories & Product Types */}
        <nav className="hidden sm:flex items-center justify-between border-t border-slate-100 py-2.5 text-xs font-bold text-slate-700">
          <Link href="/products" className="hover:text-blue-600 transition flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> All Categories
          </Link>

          {CATEGORIES_HIERARCHY.map((cat) => (
            <div
              key={cat.id}
              className="relative group py-1"
              onMouseEnter={() => setActiveCategoryDropdown(cat.id)}
              onMouseLeave={() => setActiveCategoryDropdown(null)}
            >
              <Link
                href={`/products?category=${cat.slug}`}
                className="hover:text-blue-600 transition flex items-center gap-1 group-hover:text-blue-600"
              >
                {cat.name}
                <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform" />
              </Link>

              {/* Mega Dropdown with Subcategories & Types */}
              {activeCategoryDropdown === cat.id && (
                <div className="absolute left-0 top-full mt-1 bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 min-w-[340px] z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="space-y-4">
                    {cat.subcategories.map((sub) => (
                      <div key={sub.id} className="space-y-2">
                        <Link
                          href={`/products?category=${cat.slug}&subcategory=${sub.slug}`}
                          className="font-black text-slate-900 text-xs uppercase tracking-wider block hover:text-blue-600"
                        >
                          {sub.name} &rarr;
                        </Link>
                        <div className="grid grid-cols-2 gap-1.5 pl-2 border-l-2 border-slate-100">
                          {sub.productTypes.map((type) => (
                            <Link
                              key={type.id}
                              href={`/products?category=${cat.slug}&type=${type.slug}`}
                              className="text-slate-500 hover:text-blue-600 font-semibold text-[11px] py-0.5"
                            >
                              {type.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          <Link href="/seller" className="text-blue-600 hover:underline font-bold">
            Sell on YourBaazar
          </Link>
        </nav>

        {/* Mobile Slide Menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden border-t border-slate-200 py-4 space-y-4 animate-in slide-in-from-top">
            <form onSubmit={handleSearchSubmit} className="relative px-2">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-100 rounded-xl text-xs"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2" />
            </form>

            <div className="space-y-1 px-2 text-xs font-bold text-slate-700">
              <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 px-3 rounded-lg hover:bg-slate-100">
                All Products
              </Link>
              {CATEGORIES_HIERARCHY.map((c) => (
                <Link key={c.id} href={`/products?category=${c.slug}`} onClick={() => setIsMobileMenuOpen(false)} className="block py-2 px-3 rounded-lg hover:bg-slate-100">
                  {c.name}
                </Link>
              ))}
              {user?.is_superuser && (
                <div className="pt-2 space-y-1 border-t border-slate-100">
                  <Link
                    href="/admin/sellers"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 px-3 bg-emerald-600 text-white font-extrabold rounded-lg text-center"
                  >
                    Go to Admin Studio
                  </Link>
                  <a
                    href="http://localhost:8000/admin"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 px-3 bg-purple-700 text-white font-extrabold rounded-lg text-center"
                  >
                    Django Admin (8000)
                  </a>
                </div>
              )}
              {!isLoggedIn ? (
                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 px-3 bg-blue-600 text-white rounded-lg text-center mt-2">
                  Sign In / Register
                </Link>
              ) : (
                <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="w-full py-2 px-3 text-rose-600 text-left rounded-lg hover:bg-rose-50">
                  Sign Out ({user?.name})
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}




