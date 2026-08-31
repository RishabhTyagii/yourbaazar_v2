"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Truck, Package, CheckCircle2, Clock, Search,
  Filter, ShieldCheck, DollarSign, ExternalLink, Printer
} from "lucide-react";

interface AdminOrder {
  id: string;
  orderNumber: string;
  sellerName: string;
  sellerId: number;
  customerName: string;
  customerCity: string;
  productName: string;
  amount: number;
  sellerPayout: number;
  commission: number;
  status: "PLACED" | "PACKED" | "DISPATCHED" | "DELIVERED";
  awbNumber: string;
  date: string;
}

export default function AdminOrdersManagementPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([
    {
      id: "1",
      orderNumber: "YB-89241",
      sellerName: "Urban Vibe Apparels",
      sellerId: 103,
      customerName: "Rishabh Tyagi",
      customerCity: "Noida, UP",
      productName: "Vintage Distressed Heavy Denim Jacket",
      amount: 1999,
      sellerPayout: 1899,
      commission: 100,
      status: "DISPATCHED",
      awbNumber: "SR-984210492",
      date: "30 Aug 2026",
    },
    {
      id: "2",
      orderNumber: "YB-89242",
      sellerName: "Royal Heritage Textiles",
      sellerId: 101,
      customerName: "Pooja Sharma",
      customerCity: "Jaipur, RJ",
      productName: "Royal Banarasi Silk Zari Saree",
      amount: 2899,
      sellerPayout: 2754,
      commission: 145,
      status: "PACKED",
      awbNumber: "SR-991240182",
      date: "30 Aug 2026",
    },
    {
      id: "3",
      orderNumber: "YB-89240",
      sellerName: "Kicks Vault Streetwear",
      sellerId: 102,
      customerName: "Amit Verma",
      customerCity: "Bengaluru, KA",
      productName: "Air Retro High Streetwear Sneakers",
      amount: 2499,
      sellerPayout: 2374,
      commission: 125,
      status: "DELIVERED",
      awbNumber: "SR-911204881",
      date: "27 Aug 2026",
    },
  ]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const handleStatusChange = (id: string, newStatus: AdminOrder["status"]) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    );
  };

  const filtered = orders.filter((o) => {
    const matchStatus = statusFilter === "ALL" || o.status === statusFilter;
    const matchSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.sellerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-amber-300 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <Truck className="w-3.5 h-3.5" /> Marketplace Operations
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Admin Order Status Management</h1>
          <p className="text-purple-200 text-xs">Track vendor order fulfillment, courier handovers, delivery receipts, and platform commission.</p>
        </div>

        <div className="bg-white/10 backdrop-blur px-5 py-3 rounded-2xl border border-white/20 text-center">
          <span className="text-[10px] uppercase font-bold text-amber-300">Total Orders</span>
          <p className="text-2xl sm:text-3xl font-black text-white font-mono">{orders.length}</p>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Order ID, Seller, Customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {["ALL", "PLACED", "PACKED", "DISPATCHED", "DELIVERED"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                statusFilter === s
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-3">Order Number</th>
                <th className="p-3">Seller Store</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Item Name</th>
                <th className="p-3">Gross / Commission</th>
                <th className="p-3">Courier AWB</th>
                <th className="p-3">Order Status</th>
                <th className="p-3 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filtered.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-3">
                    <span className="font-mono font-bold text-slate-900 block">{ord.orderNumber}</span>
                    <span className="text-[10px] text-slate-400">{ord.date}</span>
                  </td>
                  <td className="p-3">
                    <span className="font-bold text-slate-800 block">{ord.sellerName}</span>
                    <span className="text-[10px] text-slate-400 font-mono">ID: #{ord.sellerId}</span>
                  </td>
                  <td className="p-3">
                    <span className="font-bold text-slate-800">{ord.customerName}</span>
                    <span className="text-[10px] text-slate-500 block">{ord.customerCity}</span>
                  </td>
                  <td className="p-3">
                    <span className="font-bold text-slate-900 line-clamp-1">{ord.productName}</span>
                  </td>
                  <td className="p-3">
                    <span className="font-bold text-slate-900 block">₹{ord.amount}</span>
                    <span className="text-[10px] text-emerald-600 font-bold">Payout: ₹{ord.sellerPayout}</span>
                  </td>
                  <td className="p-3 font-mono text-[11px] text-slate-600">{ord.awbNumber}</td>
                  <td className="p-3">
                    {ord.status === "DELIVERED" && (
                      <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> DELIVERED
                      </span>
                    )}
                    {ord.status === "DISPATCHED" && (
                      <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-blue-200">
                        <Truck className="w-3 h-3" /> IN TRANSIT
                      </span>
                    )}
                    {ord.status === "PACKED" && (
                      <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-amber-200">
                        <Package className="w-3 h-3" /> PACKED
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-right">
                    <select
                      value={ord.status}
                      onChange={(e) => handleStatusChange(ord.id, e.target.value as any)}
                      className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                    >
                      <option value="PLACED">PLACED</option>
                      <option value="PACKED">PACKED</option>
                      <option value="DISPATCHED">DISPATCHED</option>
                      <option value="DELIVERED">DELIVERED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
