"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  ArrowLeft, CheckCircle2, XCircle, Clock, AlertCircle,
  Image as ImageIcon, Package, RefreshCw, Edit
} from "lucide-react";

export default function SellerDraftDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const draftId = resolvedParams.id;

  const [draft] = useState({
    id: draftId,
    name: "Oversized Vintage Washed Graphic Heavy Tee",
    brand: "Urban Vibe Street",
    sku: `YB-DRAFT-${draftId}`,
    category: "Men's Fashion",
    subcategory: "Topwear",
    productType: "Heavy Graphic Tees",
    hsnCode: "6203",
    description: "100% heavyweight 240 GSM combed cotton with acid-washed vintage fade and high-definition screen printed streetwear graphic.",
    status: "PENDING_APPROVAL" as "PENDING_APPROVAL" | "APPROVED" | "REJECTED",
    rejectionReason: "",
    submittedAt: "30 Aug 2026, 11:20 AM",
    colors: [
      {
        colorName: "Acid Washed Charcoal",
        colorCode: "#27272a",
        images: [
          "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800",
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800",
          "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800",
          "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
        ],
        variants: [
          { size: "S", stock: 15, mrp: 1999, discount: 55, sellingPrice: 899 },
          { size: "M", stock: 25, mrp: 1999, discount: 55, sellingPrice: 899 },
          { size: "L", stock: 20, mrp: 1999, discount: 55, sellingPrice: 899 },
          { size: "XL", stock: 10, mrp: 1999, discount: 55, sellingPrice: 899 },
        ],
      },
    ],
  });

  const [inspectImg, setInspectImg] = useState<string | null>(null);

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
        <Link href="/seller/dashboard" className="hover:text-blue-600">Dashboard</Link>
        <span>/</span>
        <Link href="/seller/drafts" className="hover:text-blue-600">Drafts</Link>
        <span>/</span>
        <span className="text-slate-900">Draft #{draft.id}</span>
      </div>

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 sm:p-8 rounded-3xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black">{draft.name}</h1>
          </div>
          <p className="text-blue-100 text-xs">SKU: {draft.sku} | Submitted: {draft.submittedAt}</p>
        </div>
        <div>
          {draft.status === "APPROVED" && (
            <span className="inline-flex items-center gap-1.5 bg-white text-emerald-700 font-black text-xs px-4 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4" /> APPROVED & LIVE
            </span>
          )}
          {draft.status === "PENDING_APPROVAL" && (
            <span className="inline-flex items-center gap-1.5 bg-amber-400 text-amber-900 font-black text-xs px-4 py-2 rounded-full">
              <Clock className="w-4 h-4" /> UNDER ADMIN REVIEW
            </span>
          )}
          {draft.status === "REJECTED" && (
            <span className="inline-flex items-center gap-1.5 bg-rose-100 text-rose-800 font-black text-xs px-4 py-2 rounded-full">
              <XCircle className="w-4 h-4" /> REJECTED
            </span>
          )}
        </div>
      </div>

      {/* Rejection Alert */}
      {draft.status === "REJECTED" && draft.rejectionReason && (
        <div className="p-4 bg-rose-50 border-l-4 border-rose-500 rounded-2xl flex items-start gap-3 text-xs">
          <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-black text-rose-900 mb-1">Rejection Reason from Admin QA</h3>
            <p className="text-rose-700 font-medium">{draft.rejectionReason}</p>
            <Link
              href="/seller/products/new"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Edit & Resubmit Product Draft
            </Link>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 cols: Product Info + Color Variants */}
        <div className="lg:col-span-2 space-y-6">
          {/* Product Information Card */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Package className="w-4 h-4 text-blue-600" /> Product Information
            </h2>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Category</span>
                <span className="font-bold text-slate-900">{draft.category}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Subcategory</span>
                <span className="font-bold text-slate-900">{draft.subcategory}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Product Type</span>
                <span className="font-bold text-slate-900">{draft.productType}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">HSN Code</span>
                <span className="font-mono font-bold text-slate-900">{draft.hsnCode}</span>
              </div>
            </div>

            <div className="text-xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Description</span>
              <p className="text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                {draft.description}
              </p>
            </div>
          </div>

          {/* Colors & Images */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <ImageIcon className="w-4 h-4 text-purple-600" /> Colors & 4-Angle Product Photos
            </h2>

            {draft.colors.map((c, cIdx) => (
              <div key={cIdx} className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <span
                    className="w-5 h-5 rounded-full border-2 border-white shadow"
                    style={{ backgroundColor: c.colorCode }}
                  />
                  <span className="font-bold text-sm text-slate-900">{c.colorName}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {c.images.map((img, iIdx) => (
                    <div
                      key={iIdx}
                      onClick={() => setInspectImg(img)}
                      className="aspect-square rounded-xl overflow-hidden bg-white border border-slate-200 cursor-pointer relative group hover:shadow-md transition"
                    >
                      <img src={img} alt={`Angle ${iIdx + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition" />
                      <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        Angle {iIdx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-500 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="p-2">Size</th>
                        <th className="p-2">Stock</th>
                        <th className="p-2">MRP (₹)</th>
                        <th className="p-2">Discount</th>
                        <th className="p-2">Selling Price (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {c.variants.map((v, vIdx) => (
                        <tr key={vIdx} className="font-medium">
                          <td className="p-2 font-bold">{v.size}</td>
                          <td className="p-2">{v.stock} units</td>
                          <td className="p-2 line-through text-slate-400">₹{v.mrp}</td>
                          <td className="p-2 text-rose-600 font-bold">{v.discount}% OFF</td>
                          <td className="p-2 font-black text-slate-900">₹{v.sellingPrice}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right col: Actions Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-black text-slate-900 uppercase">Draft Actions</h3>

            <Link
              href="/seller/products/new"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow"
            >
              <Edit className="w-3.5 h-3.5" /> Edit & Resubmit Draft
            </Link>

            <Link
              href="/seller/drafts"
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Drafts Queue
            </Link>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 text-xs space-y-2">
            <h3 className="font-black text-amber-900 uppercase">📋 Review Process</h3>
            <ul className="space-y-1 text-amber-800 font-medium list-none">
              <li>✅ Product submitted for QA review</li>
              <li>⏳ Admin photo & specification audit (24-48h)</li>
              <li>🔔 You receive approval notification via email</li>
              <li>🛒 Product goes live on customer store!</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {inspectImg && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-black text-slate-900">Product Photo Zoom</h3>
              <button onClick={() => setInspectImg(null)} className="text-slate-400 hover:text-slate-700 font-bold">✕</button>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100">
              <img src={inspectImg} alt="Zoomed" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
