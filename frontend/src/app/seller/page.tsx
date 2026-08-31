"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import SellerDashboardPage from "./dashboard/page";
import {
  TrendingUp, ShieldCheck, DollarSign, Package, Truck, ArrowRight,
  Users, CheckCircle2, Star, HelpCircle, ChevronDown, ChevronUp, Sparkles
} from "lucide-react";

export default function SellerRootPage() {
  const { isLoggedIn, user } = useAuth();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [monthlySales, setMonthlySales] = useState(150000);

  // If user is logged in as a seller, render the Seller Dashboard directly
  if (isLoggedIn && (user as any)?.is_seller) {
    return <SellerDashboardPage />;
  }

  const estimatedProfit = Math.round(monthlySales * 0.85);

  const FAQS = [
    {
      q: "Why should I sell on YourBaazar?",
      a: "YourBaazar offers zero onboarding fees, 0% listing commission for the first 30 days, integrated Shiprocket logistics pickup from your doorstep, and guaranteed 7-day weekly bank payouts directly to your account.",
    },
    {
      q: "What documents do I need to register as a seller?",
      a: "You only need: 1) Active GSTIN, 2) Bank Account Details / Cancelled Cheque, and 3) Registered Business Email & Phone Number.",
    },
    {
      q: "How does shipping and order delivery work?",
      a: "Once an order is placed, our Shiprocket courier partner automatically arrives at your warehouse/store address for package pickup. Tracking AWBs are generated automatically.",
    },
    {
      q: "When and how do I get paid for my sales?",
      a: "Payouts are settled directly to your registered bank account every 7 business days following delivery confirmation.",
    },
  ];

  return (
    <div className="space-y-16 py-4">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white p-8 sm:p-14 md:p-20 shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-blue-300">
            <Sparkles className="w-4 h-4 text-amber-300" /> India's Fastest Growing Merchant Hub
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
            Boost Your <span className="text-blue-400">Online Sales</span> with YourBaazar
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            YourBaazar provides everything you need to start, manage and grow your e-commerce business. Join thousands of sellers who trust our platform.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/seller/register"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-xl shadow-blue-500/30 text-sm transition transform active:scale-95 inline-flex items-center gap-2"
            >
              Get Started for Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/seller/login"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-black rounded-2xl border border-white/20 text-sm transition backdrop-blur"
            >
              Seller Login
            </Link>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: DollarSign, title: "0% First Month Fee", desc: "No listing charges. Sell maximum units with zero upfront cost." },
          { icon: Truck, title: "Automated Logistics", desc: "Doorstep pickup across 28,000+ Indian PIN codes via Shiprocket." },
          { icon: ShieldCheck, title: "Guaranteed 7-Day Payouts", desc: "Weekly on-time settlement directly into your bank account." },
          { icon: Users, title: "Dedicated Seller Support", desc: "Account manager on WhatsApp & phone to scale your sales." },
        ].map((perk, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3 hover:shadow-md transition">
            <div className="p-3 w-fit rounded-2xl bg-blue-50 text-blue-600">
              <perk.icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900">{perk.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{perk.desc}</p>
          </div>
        ))}
      </section>

      {/* 4-Step Onboarding */}
      <section className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-sm space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest">SIMPLE ONBOARDING</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">How to Start Selling in 4 Easy Steps</h2>
          <p className="text-xs text-slate-500">Go live and start receiving orders within 24 hours.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: "01", title: "Create Account", desc: "Enter your GSTIN, Business Name, Bank Details and pickup address." },
            { step: "02", title: "Upload Catalog", desc: "Upload multi-angle photos to AWS S3 and set your sizes, stock & prices." },
            { step: "03", title: "Receive Orders", desc: "Get instant order notifications. Pack the item and paste the generated AWB label." },
            { step: "04", title: "Receive Weekly Payouts", desc: "Our courier picks up from your shop and payments reach your bank in 7 days." },
          ].map((s, idx) => (
            <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 space-y-2 relative">
              <span className="text-3xl font-black text-blue-600/30 block font-mono">{s.step}</span>
              <h3 className="font-black text-sm text-slate-900">{s.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Earnings Calculator */}
      <section className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-950 text-white p-8 sm:p-12 rounded-3xl shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-black text-amber-300 uppercase tracking-wider">EARNINGS CALCULATOR</span>
            <h2 className="text-2xl sm:text-4xl font-black">Estimate Your Monthly Revenue</h2>
            <p className="text-blue-200 text-xs sm:text-sm leading-relaxed">
              See how much you can take home each month by selling fashion, streetwear, kitchen appliances, and footwear on YourBaazar.
            </p>

            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-bold">
                <span>Expected Monthly Sales:</span>
                <span className="text-amber-300 font-mono text-base">₹{monthlySales.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={20000}
                max={1000000}
                step={10000}
                value={monthlySales}
                onChange={(e) => setMonthlySales(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/20 text-center space-y-3">
            <span className="text-xs text-blue-200 font-bold uppercase">Estimated Monthly Payout</span>
            <p className="text-4xl sm:text-5xl font-black text-emerald-400 font-mono">
              ₹{estimatedProfit.toLocaleString()}
            </p>
            <p className="text-xs text-slate-300">
              *Calculated with average 85% net vendor payout after GST & shipping.
            </p>
            <Link
              href="/seller/register"
              className="inline-block px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black rounded-xl text-xs shadow-lg transition mt-2"
            >
              Start Earning Today →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-blue-600" /> Seller Frequently Asked Questions
        </h2>
        <div className="divide-y divide-slate-100">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="py-3.5">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left font-bold text-xs sm:text-sm text-slate-800 hover:text-blue-600 transition"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-4 h-4 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 flex-shrink-0" />}
              </button>
              {openFaq === idx && (
                <p className="mt-2 text-xs text-slate-500 leading-relaxed bg-slate-50 p-4 rounded-xl">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
