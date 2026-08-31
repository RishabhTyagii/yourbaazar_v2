"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Package, Truck, CheckCircle2, Clock, RotateCcw,
  Eye, Search, Filter
} from "lucide-react";

export default function CustomerOrdersListPage() {
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const orders = [
    {
      id: "YB-89241",
      date: "30 Aug 2026",
      item: "Vintage Distressed Heavy Denim Jacket",
      brand: "Urban Vibe Street",
      image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400",
      color: "Vintage Indigo",
      size: "L",
      qty: 1,
      amount: 1999,
      status: "IN_TRANSIT",
      awb: "SR-984210492",
    },
    {
      id: "YB-88810",
      date: "25 Aug 2026",
      item: "Royal Banarasi Silk Zari Saree",
      brand: "Royal Heritage",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400",
      color: "Royal Red & Gold",
      size: "Free Size",
      qty: 1,
      amount: 2899,
      status: "DELIVERED",
      awb: "SR-912100281",
    },
    {
      id: "YB-88214",
      date: "20 Aug 2026",
      item: "Air Retro High Streetwear Sneakers",
      brand: "Kicks Vault",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      color: "Triple White",
      size: "UK 9",
      qty: 1,
      amount: 2499,
      status: "DELIVERED",
      awb: "SR-878441102",
    },
  ];

  const STATUS_CONFIG: Record<string, { label: string; classes: string }> = {
    PLACED: { label: "Order Placed", classes: "bg-slate-100 text-slate-700" },
    PACKED: { label: "Packed by Seller", classes: "bg-blue-50 text-blue-700" },
    IN_TRANSIT: { label: "In Transit", classes: "bg-amber-50 text-amber-800" },
    DELIVERED: { label: "Delivered ✓", classes: "bg-emerald-50 text-emerald-700" },
    RETURN_REQUESTED: { label: "Return Requested", classes: "bg-rose-50 text-rose-700" },
  };

  const filtered = orders.filter(
    (o) =>
      (filter === "ALL" || o.status === filter) &&
      (o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.item.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">My Orders</h1>
          <p className="text-xs text-slate-500">Track, return or reorder your recent purchases.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Order ID or Item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none"
          />
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {["ALL", "PLACED", "IN_TRANSIT", "DELIVERED", "RETURN_REQUESTED"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
              filter === s
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {s === "ALL" ? "All Orders" : STATUS_CONFIG[s]?.label || s}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filtered.map((order) => {
          const sc = STATUS_CONFIG[order.status] || { label: order.status, classes: "bg-slate-100 text-slate-600" };
          return (
            <div
              key={order.id}
              className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
              <img
                src={order.image}
                alt={order.item}
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
              />

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[11px] font-bold text-slate-500">{order.id}</span>
                  <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${sc.classes}`}>
                    {sc.label}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-900">{order.brand} — {order.item}</p>
                <p className="text-[11px] text-slate-500">
                  Color: {order.color} | Size: {order.size} | Qty: {order.qty}
                </p>
                <p className="font-mono font-black text-slate-900 text-sm">₹{order.amount}</p>
                <p className="text-[10px] text-slate-400">{order.date}</p>
              </div>

              <div className="flex flex-col gap-2 text-xs w-full sm:w-auto">
                <Link
                  href={`/orders/${order.id}/track`}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
                >
                  <Truck className="w-3.5 h-3.5" /> Track Order
                </Link>
                {order.status === "DELIVERED" && (
                  <Link
                    href={`/orders/${order.id}/return`}
                    className="px-4 py-2 bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Return / Exchange
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
