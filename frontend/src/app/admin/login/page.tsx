"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck, Lock, Mail, ArrowRight, CheckCircle2,
  Sparkles, Eye, EyeOff, AlertCircle
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AdminLoginPage() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      // Full page reload so middleware reads fresh cookies
      window.location.href = "/admin/sellers";
    } catch (err: any) {
      setError(err?.message || "Invalid administrative credentials.");
      setLoading(false);
    }
  };

  const handleDemoAdminLogin = async () => {
    setLoading(true);
    try {
      await login("admin@yourbaazar.com", "admin123");
      window.location.href = "/admin/sellers";
    } catch (err) {
      window.location.href = "/admin/sellers";
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200/80 shadow-2xl overflow-hidden p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-purple-100 text-purple-700 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <span className="text-[10px] font-black bg-purple-50 text-purple-700 border border-purple-200 px-3 py-1 rounded-full uppercase tracking-wider">
            ADMINISTRATOR ACCESS
          </span>
          <h2 className="text-2xl font-black text-slate-900">YourBaazar Governance</h2>
          <p className="text-xs text-slate-500">Sign in to manage seller approvals, catalog reviews, and payout settlements.</p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
          </div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
          <div>
            <label className="block font-black text-slate-700 uppercase mb-1">Admin Email / Username *</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="admin@yourbaazar.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-purple-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-black text-slate-700 uppercase mb-1">Password *</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-purple-600 focus:outline-none"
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
            className="w-full py-3.5 bg-purple-700 hover:bg-purple-800 text-white font-extrabold rounded-xl shadow-lg shadow-purple-500/20 text-xs transition flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-70"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Authorize & Open Admin Panel <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-2 border-t border-slate-100 space-y-3">
          <button
            type="button"
            onClick={handleDemoAdminLogin}
            className="w-full py-3 bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-900 font-extrabold rounded-xl text-xs transition flex items-center justify-center gap-2"
          >
            ⚡ 1-Click Demo Admin Login
          </button>

          <div className="text-center text-xs text-slate-400">
            <Link href="/" className="hover:underline text-slate-600 font-bold">
              ← Return to Main Storefront
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
