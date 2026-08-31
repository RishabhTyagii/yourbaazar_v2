"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, CheckCircle2, XCircle, Clock, Eye,
  Layers, Package, DollarSign, AlertCircle, Sparkles,
  ShieldCheck, ExternalLink, Image as ImageIcon, Send
} from "lucide-react";

export default function AdminDraftDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const draftId = resolvedParams.id;

  const [draft, setDraft] = useState({
    id: draftId,
    sellerName: "Urban Vibe Apparels",
    sellerId: 103,
    sellerEmail: "seller@yourbaazar.com",
    name: "Oversized Vintage Washed Graphic Heavy Tee",
    brand: "Urban Vibe Street",
    sku: "YB-DRAFT-101",
    category: "Men's Fashion",
    subcategory: "Topwear",
    productType: "Heavy Graphic Tees",
    hsnCode: "6203",
    shippingCharge: 0,
    dimensions: "30 x 25 x 4 cm | 0.45 kg",
    description: "100% heavyweight 240 GSM combed cotton with acid-washed vintage fade and high-definition screen printed streetwear graphic.",
    status: "PENDING_APPROVAL" as "PENDING_APPROVAL" | "APPROVED" | "REJECTED",
    submittedAt: "30 Aug 2026, 11:20 AM",
    colors: [
      {
        colorName: "Acid Washed Charcoal",
        colorCode: "#27272a",
        images: [
          "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1000",
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1000",
          "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1000",
          "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1000",
        ],
        variants: [
          { size: "S", stock: 15, mrp: 1999, discount: 55, sellingPrice: 899, costPrice: 450 },
          { size: "M", stock: 25, mrp: 1999, discount: 55, sellingPrice: 899, costPrice: 450 },
          { size: "L", stock: 20, mrp: 1999, discount: 55, sellingPrice: 899, costPrice: 450 },
          { size: "XL", stock: 10, mrp: 1999, discount: 55, sellingPrice: 899, costPrice: 450 },
        ],
      },
      {
        colorName: "Off-White Sand Fade",
        colorCode: "#f5f5f4",
        images: [
          "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1000",
          "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1000",
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1000",
          "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1000",
        ],
        variants: [
          { size: "M", stock: 18, mrp: 1999, discount: 55, sellingPrice: 899, costPrice: 450 },
          { size: "L", stock: 15, mrp: 1999, discount: 55, sellingPrice: 899, costPrice: 450 },
        ],
      },
    ],
  });

  const [inspectingImg, setInspectingImg] = useState<string | null>(null);
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const handleApprove = () => {
    setDraft((prev) => ({ ...prev, status: "APPROVED" }));
    setActionSuccess("Product has been verified and published live to customer marketplace!");
  };

  const handleReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectionReason.trim()) return;
    setDraft((prev) => ({ ...prev, status: "REJECTED" }));
    setShowRejectForm(false);
    setActionSuccess(`Product draft rejected. Notification sent to seller: "${rejectionReason}"`);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-4">
      {/* Top Breadcrumb & Actions */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/products/drafts"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Product Draft Queue
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-mono">Draft Reference #{draft.id}</span>
        </div>
      </div>

      {actionSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-2xl flex items-center justify-between shadow-sm animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>{actionSuccess}</span>
          </div>
          <button onClick={() => setActionSuccess(null)} className="text-emerald-600 hover:text-emerald-900">✕</button>
        </div>
      )}

      {/* Main Review Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-8">
        {/* Header Title & Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-blue-600 uppercase tracking-wider">{draft.brand}</span>
              <span className="text-xs text-slate-400 font-mono">({draft.sku})</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">{draft.name}</h1>
            <p className="text-xs text-slate-500">
              Submitted by <strong>{draft.sellerName}</strong> ({draft.sellerEmail}) • {draft.submittedAt}
            </p>
          </div>

          <div>
            {draft.status === "APPROVED" && (
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-black px-4 py-2 rounded-full">
                <CheckCircle2 className="w-4 h-4" /> APPROVED & LIVE
              </span>
            )}
            {draft.status === "PENDING_APPROVAL" && (
              <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-black px-4 py-2 rounded-full">
                <Clock className="w-4 h-4 animate-spin" /> PENDING ADMIN REVIEW
              </span>
            )}
            {draft.status === "REJECTED" && (
              <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-200 text-xs font-black px-4 py-2 rounded-full">
                <XCircle className="w-4 h-4" /> REJECTED DRAFT
              </span>
            )}
          </div>
        </div>

        {/* 1. Specification Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Category Tree</span>
            <p className="font-bold text-slate-900">{draft.category}</p>
            <p className="text-[11px] text-blue-600">{draft.subcategory} &gt; {draft.productType}</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Logistics & HSN</span>
            <p className="font-mono font-bold text-slate-900">HSN: {draft.hsnCode}</p>
            <p className="text-[11px] text-slate-500">{draft.dimensions}</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Shipping Freight</span>
            <p className="font-bold text-emerald-700">₹{draft.shippingCharge} (Free Delivery)</p>
            <p className="text-[11px] text-slate-500">Doorstep Shiprocket</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Colors & Inventory</span>
            <p className="font-bold text-slate-900">{draft.colors.length} Color Variations</p>
            <p className="text-[11px] text-slate-500">
              {draft.colors.reduce((acc, c) => acc + c.variants.reduce((v, s) => v + s.stock, 0), 0)} Total Units
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Product Description</h3>
          <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 font-medium">
            {draft.description}
          </p>
        </div>

        {/* 2. Color Variations & 4-Angle High-Res Photos */}
        <div className="space-y-6">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <ImageIcon className="w-5 h-5 text-purple-600" /> Color Variations & 4-Angle Photography Inspection
          </h3>

          {draft.colors.map((c, cIdx) => (
            <div key={cIdx} className="bg-slate-50 rounded-3xl border border-slate-200 p-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full border-2 border-white shadow-md" style={{ backgroundColor: c.colorCode }} />
                <h4 className="font-black text-sm text-slate-900">Color Variant #{cIdx + 1}: {c.colorName}</h4>
              </div>

              {/* 4 Image Previews */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {c.images.map((img, iIdx) => (
                  <div
                    key={iIdx}
                    onClick={() => setInspectingImg(img)}
                    className="aspect-square rounded-2xl overflow-hidden bg-white border border-slate-200 relative group cursor-pointer hover:shadow-lg transition"
                  >
                    <img src={img} alt="Angle preview" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs font-bold gap-1">
                      <Eye className="w-4 h-4" /> Click to Zoom
                    </div>
                    <span className="absolute bottom-2 left-2 bg-black/60 backdrop-blur text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                      Angle #{iIdx + 1}
                    </span>
                  </div>
                ))}
              </div>

              {/* Size & Stock Matrix */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 font-bold uppercase text-[10px] border-b border-slate-100">
                    <tr>
                      <th className="p-3">Size</th>
                      <th className="p-3">Available Stock</th>
                      <th className="p-3">MRP (₹)</th>
                      <th className="p-3">Discount %</th>
                      <th className="p-3">Customer Price (₹)</th>
                      <th className="p-3">Vendor Cost Price (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {c.variants.map((v, vIdx) => (
                      <tr key={vIdx}>
                        <td className="p-3 font-bold uppercase">{v.size}</td>
                        <td className="p-3">{v.stock} units</td>
                        <td className="p-3 text-slate-400 line-through">₹{v.mrp}</td>
                        <td className="p-3 text-rose-600 font-bold">{v.discount}% OFF</td>
                        <td className="p-3 font-black text-slate-900">₹{v.sellingPrice}</td>
                        <td className="p-3 text-slate-500 font-mono">₹{v.costPrice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Action Approval Buttons */}
        {draft.status === "PENDING_APPROVAL" && (
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowRejectForm(!showRejectForm)}
                className="px-6 py-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-2xl text-xs transition"
              >
                Reject Product Draft
              </button>

              <button
                type="button"
                onClick={handleApprove}
                className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl text-xs shadow-xl shadow-emerald-500/20 transition flex items-center gap-2 transform active:scale-95"
              >
                <CheckCircle2 className="w-4 h-4" /> Approve & Publish to Live Store
              </button>
            </div>

            {/* Rejection Form Box */}
            {showRejectForm && (
              <form onSubmit={handleReject} className="bg-rose-50/70 border border-rose-200 rounded-3xl p-6 space-y-3 animate-in fade-in">
                <div className="flex items-center gap-2 text-rose-800 font-black text-xs uppercase">
                  <AlertCircle className="w-4 h-4" /> State Reason for Rejection
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Photo Angle #3 has poor lighting and blur. Please re-upload 1080p image."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full p-3 bg-white border border-rose-200 rounded-xl text-xs focus:outline-none focus:border-rose-500 resize-none font-medium"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowRejectForm(false)}
                    className="px-4 py-2 bg-white text-slate-600 font-bold rounded-xl text-xs border border-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-rose-600 text-white font-bold rounded-xl text-xs hover:bg-rose-700 transition flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit Rejection Notice
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Image Zoom Modal */}
      {inspectingImg && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900">High-Resolution Photo Inspection</h3>
              <button onClick={() => setInspectingImg(null)} className="text-slate-400 hover:text-slate-700 font-bold">
                ✕
              </button>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <img src={inspectingImg} alt="Zoom angle" className="w-full h-full object-contain" />
            </div>
            <button
              onClick={() => setInspectingImg(null)}
              className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs"
            >
              Close Zoom View
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
