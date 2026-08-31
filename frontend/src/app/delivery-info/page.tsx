"use client";

import Link from "next/link";
import { Truck, Rocket, Store, MapPin, CheckCircle2, Clock, ShieldCheck, ArrowRight } from "lucide-react";

export default function DeliveryInfoPage() {
  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-950 text-white rounded-3xl p-6 sm:p-12 shadow-xl text-center space-y-3">
        <span className="text-xs font-black text-amber-300 uppercase tracking-widest bg-white/10 px-3.5 py-1 rounded-full inline-block">
          YourBaazar Delivery Promise
        </span>
        <h1 className="text-2xl sm:text-4xl font-black">Fast &amp; Reliable Delivery</h1>
        <p className="text-blue-200 text-xs sm:text-sm max-w-xl mx-auto font-medium">
          Simple, transparent, and efficient — just how delivery should be
        </p>
      </section>

      {/* 4-Step Process */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest">HOW IT WORKS</span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">Our Delivery Process</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: "1", title: "Order Processing", desc: "We pack your order within 24 hours. Orders placed before 2 PM dispatch same day." },
            { step: "2", title: "Express Shipping", desc: "Handed over to Shiprocket/Delhivery with live SMS & email tracking updates." },
            { step: "3", title: "Doorstep Delivery", desc: "Fast contactless delivery with OTP verification and real-time ETA updates." },
            { step: "4", title: "Happy Customer", desc: "Enjoy your products! 7-day doorstep return guarantee if anything is wrong." },
          ].map((item) => (
            <div key={item.step} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2 relative">
              <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-black text-sm flex items-center justify-center shadow">
                {item.step}
              </span>
              <h3 className="font-extrabold text-sm text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shipping Options */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest">DELIVERY MODES</span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">Shipping Options</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Express */}
          <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-200 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center">
              <Rocket className="w-5 h-5" />
            </div>
            <h3 className="font-black text-base text-slate-900">Express Delivery</h3>
            <span className="text-[11px] font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full inline-block">
              1-2 Business Days
            </span>
            <p className="text-xs text-slate-600 font-medium">Fastest option for urgent orders. Dispatched within 6 hours.</p>
            <ul className="text-xs text-slate-700 space-y-1 font-medium list-disc list-inside">
              <li>Order before 12 PM for same-day dispatch</li>
              <li>Priority courier routing</li>
              <li>Free above ₹2,600</li>
            </ul>
          </div>

          {/* Standard */}
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-black text-base text-slate-900">Standard Shipping</h3>
            <span className="text-[11px] font-bold text-slate-700 bg-slate-200 px-2.5 py-0.5 rounded-full inline-block">
              3-5 Business Days
            </span>
            <p className="text-xs text-slate-600 font-medium">Our most popular economical shipping option with tracking across 19,000+ pincodes.</p>
            <ul className="text-xs text-slate-700 space-y-1 font-medium list-disc list-inside">
              <li>Processed within 24 hours</li>
              <li>Full live tracking</li>
              <li>Deliveries Monday-Sunday</li>
            </ul>
          </div>

          {/* Store Pickup */}
          <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-200 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <h3 className="font-black text-base text-slate-900">Store Pickup</h3>
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full inline-block">
              Ready in 24 Hours
            </span>
            <p className="text-xs text-slate-600 font-medium">Pick up your order directly from our partner hub stores.</p>
            <ul className="text-xs text-slate-700 space-y-1 font-medium list-disc list-inside">
              <li>Instant SMS notification</li>
              <li>Zero shipping charges</li>
              <li>Convenient locations</li>
            </ul>
          </div>
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          <span className="text-xs text-slate-400 font-bold">Pincode support: 19,000+ Indian Pincodes</span>
          <Link href="/" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-2xl shadow transition inline-flex items-center gap-1.5">
            Start Shopping <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
