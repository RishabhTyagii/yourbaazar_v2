"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText, Plus, Clock, CheckCircle2, XCircle,
  Eye, ArrowRight, Package, AlertCircle
} from "lucide-react";

export default function SellerDraftsPage() {
  const [drafts, setDrafts] = useState([
    {
      id: 501,
      name: "Oversized Vintage Washed Graphic Heavy Tee",
      brand: "Urban Vibe Street",
      sku: "YB-DRAFT-101",
      category: "Men's Fashion > Topwear > Heavy Graphic Tees",
      colorsCount: 2,
      totalUnits: 70,
      price: 899,
      mrp: 1999,
      status: "PENDING_APPROVAL",
      submittedAt: "30 Aug 2026, 11:20 AM",
      thumbnail: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400",
    },
    {
      id: 502,
      name: "Premium Suede Penny Loafers",
      brand: "Urban Vibe Luxury",
      sku: "YB-DRAFT-102",
      category: "Footwear > Formal & Boots > Penny Loafers",
      colorsCount: 1,
      totalUnits: 20,
      price: 2499,
      mrp: 5999,
      status: "REJECTED",
      rejectionReason: "Photo Angle #3 has poor lighting. Please upload high-res image.",
      submittedAt: "28 Aug 2026, 04:15 PM",
      thumbnail: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400",
    },
  ]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" /> My Product Drafts & Submission Queue
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track real-time admin review status for newly uploaded product catalogs.
          </p>
        </div>

        <Link
          href="/seller/products/new"
          className="inline-flex items-center gap-1.5 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs shadow-md transition"
        >
          <Plus className="w-4 h-4" /> Create New Draft
        </Link>
      </div>

      {/* Drafts List */}
      <div className="space-y-4">
        {drafts.map((d) => (
          <div
            key={d.id}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <img
                src={d.thumbnail}
                alt={d.name}
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-blue-600 uppercase">{d.brand}</span>
                  <span className="text-xs text-slate-400 font-mono">({d.sku})</span>
                </div>
                <h2 className="text-base font-black text-slate-900">{d.name}</h2>
                <p className="text-xs text-slate-500">{d.category}</p>
                <div className="flex items-center gap-3 pt-1 text-xs">
                  <span className="font-black text-slate-900">
                    ₹{d.price} <span className="text-[10px] text-slate-400 font-normal line-through">₹{d.mrp}</span>
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-600 font-bold">{d.colorsCount} Colors ({d.totalUnits} Units)</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
              {d.status === "PENDING_APPROVAL" && (
                <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-black px-3.5 py-1.5 rounded-full">
                  <Clock className="w-4 h-4 animate-spin" /> UNDER ADMIN REVIEW
                </span>
              )}
              {d.status === "REJECTED" && (
                <div className="space-y-1 sm:text-right">
                  <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-200 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <XCircle className="w-4 h-4" /> REJECTED
                  </span>
                  <p className="text-xs text-rose-600 max-w-xs">{d.rejectionReason}</p>
                </div>
              )}
              <span className="text-[10px] text-slate-400">Submitted on: {d.submittedAt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
