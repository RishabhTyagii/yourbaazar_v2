"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Package, Plus, Search, Filter, CheckCircle2, Clock,
  AlertCircle, Edit, Trash2, ExternalLink, Eye, ArrowRight, DollarSign
} from "lucide-react";
import { PRODUCTS_DATA } from "@/data/mockProducts";

export default function SellerProductsPage() {
  const [activeTab, setActiveTab] = useState<"live" | "drafts">("live");
  const [searchQuery, setSearchQuery] = useState("");

  const [drafts, setDrafts] = useState([
    {
      id: 901,
      sku: "YB-DRAFT-101",
      name: "Oversized Vintage Washed Graphic Tee",
      category: "Men's Fashion > Topwear",
      colorsCount: 2,
      totalStock: 45,
      sellingPrice: 899,
      mrp: 1999,
      status: "PENDING_APPROVAL",
      submittedAt: "30 Aug 2026, 11:20 AM",
      thumbnail: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300",
    },
    {
      id: 902,
      sku: "YB-DRAFT-102",
      name: "Premium Suede Penny Loafers",
      category: "Footwear > Formal & Boots",
      colorsCount: 1,
      totalStock: 20,
      sellingPrice: 2499,
      mrp: 5999,
      status: "REJECTED",
      rejectionReason: "Image resolution in Angle 3 is blurry. Please upload high-res image.",
      submittedAt: "28 Aug 2026, 04:15 PM",
      thumbnail: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=300",
    },
  ]);

  const liveProducts = PRODUCTS_DATA.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">Products & Catalog Management</h1>
          <p className="text-xs text-slate-500 mt-0.5">Manage live store inventory and track submitted approval drafts.</p>
        </div>

        <Link
          href="/seller/products/new"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs shadow-lg shadow-blue-500/20 transition transform active:scale-95"
        >
          <Plus className="w-4 h-4" /> Add New Product
        </Link>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab("live")}
          className={`px-5 py-2.5 rounded-2xl font-bold text-xs transition flex items-center gap-2 ${
            activeTab === "live"
              ? "bg-slate-900 text-white shadow-md"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Active Live Products ({liveProducts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("drafts")}
          className={`px-5 py-2.5 rounded-2xl font-bold text-xs transition flex items-center gap-2 ${
            activeTab === "drafts"
              ? "bg-slate-900 text-white shadow-md"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Approval Drafts ({drafts.length})</span>
        </button>
      </div>

      {/* ── TAB 1: ACTIVE LIVE PRODUCTS ── */}
      {activeTab === "live" && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products by title or brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none"
              />
            </div>
            <span className="text-xs text-slate-500 font-bold">{liveProducts.length} Items Live</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
                <tr>
                  <th className="p-3">Product</th>
                  <th className="p-3">SKU</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Colors</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Total Stock</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {liveProducts.map((p) => {
                  const firstColor = p.colors[0];
                  const totalStock = p.colors.reduce(
                    (acc, c) => acc + c.variants.reduce((vAcc, v) => vAcc + v.stock, 0),
                    0
                  );
                  const firstVariant = firstColor?.variants[0];

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition">
                      <td className="p-3 flex items-center gap-3">
                        <img
                          src={firstColor?.images[0]}
                          alt={p.name}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-100 flex-shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1">{p.name}</p>
                          <span className="text-[10px] text-blue-600 font-bold uppercase">{p.brand}</span>
                        </div>
                      </td>
                      <td className="p-3 font-mono text-slate-500">{p.sku}</td>
                      <td className="p-3 text-slate-600">{p.category.name} &gt; {p.productType.name}</td>
                      <td className="p-3">
                        <div className="flex gap-1">
                          {p.colors.map((c) => (
                            <span
                              key={c.id}
                              className="w-3 h-3 rounded-full border border-white shadow-sm"
                              style={{ backgroundColor: c.colorCode }}
                              title={c.colorName}
                            />
                          ))}
                        </div>
                      </td>
                      <td className="p-3 font-bold text-slate-900">
                        ₹{firstVariant ? Math.round(firstVariant.priceBeforeDiscount * (1 - firstVariant.discount / 100)) : ""}
                        <span className="text-[10px] text-slate-400 line-through block">
                          ₹{firstVariant?.priceBeforeDiscount}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`font-bold ${totalStock <= 5 ? "text-rose-600" : "text-slate-800"}`}>
                          {totalStock} units
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" /> ACTIVE
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/products/${p.slug}`}
                            target="_blank"
                            className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-slate-100"
                            title="View on Customer Store"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          <Link
                            href={`/seller/products/new?edit=${p.id}`}
                            className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                            title="Edit Product"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── TAB 2: SUBMITTED DRAFTS & APPROVAL PIPELINE ── */}
      {activeTab === "drafts" && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-black text-slate-900">Submitted Product Approval Queue</h2>
              <p className="text-xs text-slate-500">Products are inspected for high-resolution images, brand authenticity, and correct HSN.</p>
            </div>
          </div>

          <div className="space-y-4">
            {drafts.map((d) => (
              <div
                key={d.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={d.thumbnail}
                    alt={d.name}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                  />
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{d.name}</span>
                      <span className="font-mono text-[10px] text-slate-400">({d.sku})</span>
                    </div>
                    <p className="text-xs text-slate-500">{d.category} • {d.colorsCount} Colors • {d.totalStock} Units Stock</p>
                    <span className="text-xs font-black text-slate-900">
                      ₹{d.sellingPrice} <span className="text-[10px] text-slate-400 font-normal line-through">₹{d.mrp}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 w-full sm:w-auto">
                  {d.status === "PENDING_APPROVAL" && (
                    <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold px-3 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5" /> Under Quality Review
                    </span>
                  )}
                  {d.status === "REJECTED" && (
                    <div className="space-y-1 sm:text-right">
                      <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold px-3 py-1 rounded-full">
                        <AlertCircle className="w-3.5 h-3.5" /> Rejected by Admin
                      </span>
                      <p className="text-[11px] text-rose-600 max-w-xs">{d.rejectionReason}</p>
                    </div>
                  )}
                  <span className="text-[10px] text-slate-400">Submitted: {d.submittedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

