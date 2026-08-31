"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, CheckCircle2, ArrowLeft } from "lucide-react";

export default function SellerTestimonialListPage() {
  const testimonials = [
    {
      id: 1,
      storeName: "Urban Vibe Apparels",
      category: "Men's Streetwear & Denim",
      rating: 5,
      content:
        "YourBaazar ki 0% first month commission aur automated Shiprocket pickup ne mere business ko 3x kardia! Weekly payouts bhi bahot transparent hain.",
      isApproved: true,
      createdAt: "28 Aug 2026",
    },
    {
      id: 2,
      storeName: "Royal Heritage Textiles",
      category: "Ethnic Wear & Sarees",
      rating: 4,
      content:
        "Admin KYC process thodi slow thi lekin jab approval mila toh platform bahot smooth raha. Banarasi sarees ko nationwide reach mili jo pehle impossible tha.",
      isApproved: true,
      createdAt: "22 Aug 2026",
    },
    {
      id: 3,
      storeName: "My Test Store",
      category: "Footwear",
      rating: 5,
      content: "Best marketplace for independent sellers in India!",
      isApproved: false,
      createdAt: "30 Aug 2026",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-slate-900">My Seller Reviews & Testimonials</h1>
          <p className="text-xs text-slate-500">Approved reviews are featured on the YourBaazar Merchant homepage.</p>
        </div>
        <Link
          href="/seller/reviews/new"
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow transition"
        >
          <Star className="w-4 h-4" /> Write New Review
        </Link>
      </div>

      <div className="space-y-4">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-black text-sm text-slate-900">{t.storeName}</h3>
                <p className="text-xs text-slate-500">{t.category} • {t.createdAt}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${s <= t.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}`}
                    />
                  ))}
                </div>
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                    t.isApproved
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {t.isApproved ? "✓ APPROVED & LIVE" : "⏳ PENDING REVIEW"}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed font-medium">
              "{t.content}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
