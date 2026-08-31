"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckSquare, CheckCircle2, XCircle, Clock, Eye,
  Layers, Package, DollarSign, AlertCircle, Sparkles, ShieldCheck, MessageSquare
} from "lucide-react";

interface ProductDraft {
  id: number;
  sellerName: string;
  sellerId: number;
  name: string;
  brand: string;
  sku: string;
  categoryHierarchy: string;
  colors: {
    colorName: string;
    colorCode: string;
    images: string[];
    sizes: { size: string; stock: number; mrp: number; discount: number; sellingPrice: number }[];
  }[];
  submittedAt: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  feedback?: string;
}

export default function AdminProductDraftsPage() {
  const defaultDrafts: ProductDraft[] = [
    {
      id: 501,
      sellerName: "Urban Vibe Apparels",
      sellerId: 103,
      name: "Oversized Vintage Washed Graphic Tee",
      brand: "Urban Vibe",
      sku: "YB-DRAFT-101",
      categoryHierarchy: "Men's Fashion > Topwear > Heavy Graphic Tees",
      submittedAt: "30 Aug 2026, 11:20 AM",
      status: "PENDING",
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
          sizes: [
            { size: "M", stock: 25, mrp: 1999, discount: 55, sellingPrice: 899 },
            { size: "L", stock: 20, mrp: 1999, discount: 55, sellingPrice: 899 },
          ],
        },
      ],
    },
    {
      id: 502,
      sellerName: "Kicks Vault Streetwear",
      sellerId: 102,
      name: "Chunky Retro Street Runners",
      brand: "Kicks Vault",
      sku: "YB-DRAFT-102",
      categoryHierarchy: "Footwear > Sneakers & Casuals > Chunky White Sneakers",
      submittedAt: "29 Aug 2026, 05:45 PM",
      status: "PENDING",
      colors: [
        {
          colorName: "Triple Cloud White",
          colorCode: "#f4f4f5",
          images: [
            "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800",
            "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800",
          ],
          sizes: [
            { size: "UK 8", stock: 12, mrp: 4999, discount: 50, sellingPrice: 2499 },
            { size: "UK 9", stock: 10, mrp: 4999, discount: 50, sellingPrice: 2499 },
          ],
        },
      ],
    },
  ];

  const [drafts, setDrafts] = useState<ProductDraft[]>(defaultDrafts);
  const [rejectingDraftId, setRejectingDraftId] = useState<number | null>(null);
  const [feedbackInput, setFeedbackInput] = useState("");

  // Load from localStorage on mount so approval/rejection status stays saved after refresh
  useEffect(() => {
    try {
      const savedDrafts = localStorage.getItem("ybz_product_drafts");
      if (savedDrafts) {
        setDrafts(JSON.parse(savedDrafts));
      }
    } catch (e) {
      console.error("Failed to load drafts from localStorage", e);
    }
  }, []);

  const saveDrafts = (updated: ProductDraft[]) => {
    setDrafts(updated);
    try {
      localStorage.setItem("ybz_product_drafts", JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save drafts to localStorage", e);
    }
  };

  const handleApprove = (id: number) => {
    const updated = drafts.map((d) => (d.id === id ? { ...d, status: "APPROVED" as const } : d));
    saveDrafts(updated);
  };

  const handleConfirmReject = (id: number) => {
    const updated = drafts.map((d) =>
      d.id === id ? { ...d, status: "REJECTED" as const, feedback: feedbackInput || "Failed quality guidelines" } : d
    );
    saveDrafts(updated);
    setRejectingDraftId(null);
    setFeedbackInput("");
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 py-4">
      {/* Header with Django Admin Panel Link */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-amber-300 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Quality Assurance &amp; Approval System
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Catalog &amp; Product Draft Approvals</h1>
          <p className="text-purple-200 text-xs">Verify multi-angle imagery, color variations, and pricing logic before pushing live.</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="http://localhost:8000/admin"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-2xl shadow-lg transition flex items-center gap-2 border border-emerald-400/40"
          >
            <ShieldCheck className="w-4 h-4 text-amber-300" /> Open Django Admin Panel
          </a>
          <div className="bg-white/10 backdrop-blur px-5 py-2.5 rounded-2xl border border-white/20 text-center">
            <span className="text-[10px] uppercase font-bold text-amber-300">Pending Review</span>
            <p className="text-xl sm:text-2xl font-black text-white font-mono">
              {drafts.filter((d) => d.status === "PENDING").length}
            </p>
          </div>
        </div>
      </div>

      {/* Drafts List */}
      <div className="space-y-6">
        {drafts.map((draft) => (
          <div
            key={draft.id}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6"
          >
            {/* Top row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Link href={`/admin/products/drafts/${draft.id}`} className="hover:text-blue-600">
                    <h2 className="text-lg font-black text-slate-900 hover:text-blue-600 transition">{draft.name}</h2>
                  </Link>
                  <span className="text-xs text-slate-400 font-mono">({draft.sku})</span>
                </div>
                <p className="text-xs text-slate-500">
                  Seller: <strong>{draft.sellerName}</strong> • Category: <span className="font-semibold text-blue-600">{draft.categoryHierarchy}</span>
                </p>
                <Link
                  href={`/admin/products/drafts/${draft.id}`}
                  className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1 pt-1"
                >
                  <Eye className="w-3.5 h-3.5" /> Open Full Inspection Studio &rarr;
                </Link>
              </div>

              <div>
                {draft.status === "APPROVED" && (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <CheckCircle2 className="w-4 h-4" /> APPROVED &amp; PUBLISHED TO STORE
                  </span>
                )}
                {draft.status === "PENDING" && (
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <Clock className="w-4 h-4 animate-spin" /> AWAITING QUALITY APPROVAL
                  </span>
                )}
                {draft.status === "REJECTED" && (
                  <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-200 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <XCircle className="w-4 h-4" /> REJECTED
                  </span>
                )}
              </div>
            </div>

            {draft.feedback && (
              <div className="bg-rose-50 border border-rose-200 p-3 rounded-2xl text-xs text-rose-900 font-medium">
                <strong>Admin Feedback:</strong> {draft.feedback}
              </div>
            )}

            {/* Color Variations with 4 Image Gallery & Sizes */}
            {draft.colors.map((color, cIdx) => (
              <div key={cIdx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4 text-xs">
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <span className="w-4 h-4 rounded-full border border-slate-300" style={{ backgroundColor: color.colorCode }} />
                  <span>Color #{cIdx + 1}: {color.colorName}</span>
                </div>

                {/* 4 Image Previews */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {color.images.map((imgUrl, imgIdx) => (
                    <div key={imgIdx} className="aspect-square rounded-xl overflow-hidden bg-white border border-slate-200 relative group">
                      <img src={imgUrl} alt="Product angle" className="w-full h-full object-cover" />
                      <span className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        Angle #{imgIdx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Size & Stock Matrix */}
                <div className="overflow-x-auto bg-white rounded-xl border border-slate-200 p-3">
                  <table className="w-full text-left">
                    <thead className="text-[10px] text-slate-400 font-bold uppercase border-b border-slate-100">
                      <tr>
                        <th className="pb-1.5">Size</th>
                        <th className="pb-1.5">Stock</th>
                        <th className="pb-1.5">MRP</th>
                        <th className="pb-1.5">Discount %</th>
                        <th className="pb-1.5">Selling Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 font-medium">
                      {color.sizes.map((s, sIdx) => (
                        <tr key={sIdx}>
                          <td className="py-1.5 font-bold uppercase">{s.size}</td>
                          <td className="py-1.5">{s.stock} units</td>
                          <td className="py-1.5 text-slate-400 line-through">₹{s.mrp}</td>
                          <td className="py-1.5 text-rose-600 font-bold">{s.discount}% OFF</td>
                          <td className="py-1.5 font-black text-slate-900">₹{s.sellingPrice}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            {/* Approval Actions */}
            {draft.status === "PENDING" && (
              <div className="flex flex-col sm:flex-row items-end sm:items-center justify-end gap-3 pt-2">
                {rejectingDraftId === draft.id ? (
                  <div className="w-full bg-rose-50 border border-rose-200 p-4 rounded-2xl space-y-3">
                    <label className="block text-xs font-bold text-rose-900">Enter Rejection Feedback for Seller:</label>
                    <input
                      type="text"
                      placeholder="e.g. Image resolution too low or pricing mismatch..."
                      value={feedbackInput}
                      onChange={(e) => setFeedbackInput(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-rose-300 rounded-xl text-xs"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setRejectingDraftId(null)}
                        className="px-3 py-1.5 bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleConfirmReject(draft.id)}
                        className="px-4 py-1.5 bg-rose-600 text-white font-extrabold text-xs rounded-xl shadow"
                      >
                        Confirm Rejection
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => setRejectingDraftId(draft.id)}
                      className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl text-xs transition"
                    >
                      Reject with Feedback
                    </button>
                    <button
                      onClick={() => handleApprove(draft.id)}
                      className="px-7 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs shadow-md shadow-emerald-500/20 transition flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Approve &amp; Publish to Live Store
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
