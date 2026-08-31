"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, ShieldCheck, ShoppingBag } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        if (email.toLowerCase().includes("admin")) {
          window.location.href = "/admin/sellers";
        } else {
          window.location.href = "/";
        }
      } else {
        setError(res.error || "Invalid email or password.");
        setLoading(false);
      }
    } catch (err: any) {
      setError("Login failed. Please try again.");
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    await login("demo@yourbaazar.com", "demo123");
    window.location.href = "/";
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-10 px-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Side Banner (Ajio / Flipkart Theme) */}
        <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-950 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-white text-blue-900 p-2 rounded-xl font-black text-xl shadow-lg">
                YB
              </div>
              <span className="text-2xl font-black tracking-tight">
                Your<span className="text-amber-400">Baazar</span>
              </span>
            </Link>

            <div className="pt-6 space-y-2">
              <span className="bg-white/10 text-amber-300 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> India's Hype Store
              </span>
              <h2 className="text-3xl sm:text-4xl font-black leading-tight">
                Welcome Back to Premium Shopping
              </h2>
              <p className="text-blue-200 text-xs sm:text-sm leading-relaxed">
                Login to access exclusive flash drops, track live orders & enjoy member-only discounts.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-white/10 space-y-3">
            <div className="flex items-center gap-3 text-xs text-blue-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>100% Safe & Secure Login with 256-bit encryption</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-blue-200">
              <ShoppingBag className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>Sync Wishlist & Cart across all your devices</span>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-center">
          <div className="space-y-2 mb-8">
            <h3 className="text-2xl font-black text-slate-900">Sign In</h3>
            <p className="text-xs text-slate-500">
              New to YourBaazar?{" "}
              <Link href="/register" className="text-blue-600 font-bold hover:underline">
                Create an account
              </Link>
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none transition"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <a href="#" className="text-[11px] font-bold text-blue-600 hover:underline">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none transition"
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
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 text-sm transition transform active:scale-98 disabled:opacity-70"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Sign In <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Quick 1-Click Demo Login button */}
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              1-Click Demo Login (demo@yourbaazar.com)
            </button>
          </form>

          <p className="text-[11px] text-slate-400 text-center mt-6">
            By logging in, you agree to YourBaazar's{" "}
            <a href="#" className="underline font-semibold">Terms of Use</a> and{" "}
            <a href="#" className="underline font-semibold">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
