"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Store, Lock, Mail, ArrowRight, ShieldCheck, CheckCircle2,
  Sparkles, Eye, EyeOff, AlertCircle
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function SellerLoginPage() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSellerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      if (email.toLowerCase().includes("admin")) {
        window.location.href = "/admin/sellers";
      } else {
        window.location.href = "/seller/dashboard";
      }
    } catch (err: any) {
      setError(err?.message || "Invalid seller credentials. Please try again.");
      setLoading(false);
    }
  };

  const handleDemoSellerLogin = async () => {
    setLoading(true);
    await login("seller@yourbaazar.com", "seller123");
    window.location.href = "/seller/dashboard";
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8 px-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl border border-slate-200/80 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left: Seller Hero Branding */}
        <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl" />
          
          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center font-black text-white shadow-lg">
                <Store className="w-5 h-5" />
              </div>
              <span className="font-black text-lg tracking-tight">YourBaazar Merchant Studio</span>
            </div>

            <div className="space-y-2 pt-4">
              <span className="text-[10px] font-black text-amber-300 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider">
                ⚡ EXCLUSIVE SELLER PORTAL
              </span>
              <h2 className="text-2xl sm:text-3xl font-black leading-tight">
                Manage Your Store & Weekly Payouts
              </h2>
              <p className="text-blue-200 text-xs sm:text-sm leading-relaxed">
                Log in to upload products, manage live inventory, fulfill Shiprocket orders, and track your wallet settlements.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 space-y-2 text-xs text-slate-300 relative z-10">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Direct Bank Settlements & 0% First Month Fee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Automated 28,000+ PIN code pickup</span>
            </div>
          </div>
        </div>

        {/* Right: Login Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-center space-y-6">
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-slate-900">Seller Sign In</h3>
            <p className="text-xs text-slate-500">Enter your registered business credentials to enter Seller Studio.</p>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSellerLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-black text-slate-700 uppercase mb-1">Business Email / Username *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="seller@yourbaazar.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block font-black text-slate-700 uppercase">Password *</label>
                <a href="#" className="text-[11px] font-bold text-blue-600 hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-lg shadow-blue-500/20 text-xs transition flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-70"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Access Seller Studio <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* 1-Click Demo Seller Login Button */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleDemoSellerLogin}
              className="w-full py-3 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-extrabold rounded-xl text-xs transition flex items-center justify-center gap-2"
            >
              ⚡ 1-Click Demo Seller Login (Urban Vibe)
            </button>

            <div className="text-center text-xs text-slate-500">
              New merchant?{" "}
              <Link href="/seller/register" className="font-bold text-blue-600 hover:underline">
                Register as a Seller
              </Link>
            </div>

            <div className="text-center text-[11px] text-slate-400 pt-1">
              Looking for Customer Login?{" "}
              <Link href="/login" className="text-slate-600 font-semibold hover:underline">
                Customer Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
