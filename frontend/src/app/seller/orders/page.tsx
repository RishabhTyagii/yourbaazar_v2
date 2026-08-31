"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingCart, Truck, Package, CheckCircle2, Clock,
  FileText, Download, Search, Filter, ArrowRight, ExternalLink
} from "lucide-react";

interface OrderItem {
  id: string;
  orderNumber: string;
  customerName: string;
  customerCity: string;
  productName: string;
  color: string;
  size: string;
  quantity: number;
  totalPrice: number;
  paymentMethod: "COD" | "PREPAID_ONLINE" | "WALLET";
  status: "PLACED" | "PACKED" | "DISPATCHED" | "DELIVERED";
  awbNumber?: string;
  orderDate: string;
}

export default function SellerOrdersPage() {
  const [orders, setOrders] = useState<OrderItem[]>([
    {
      id: "ord-1",
      orderNumber: "YB-89241",
      customerName: "Rishabh Tyagi",
      customerCity: "Noida, UP (201301)",
      productName: "Vintage Distressed Heavy Denim Jacket",
      color: "Vintage Indigo",
      size: "L",
      quantity: 1,
      totalPrice: 1999,
      paymentMethod: "PREPAID_ONLINE",
      status: "DISPATCHED",
      awbNumber: "SR-984210492",
      orderDate: "30 Aug 2026, 09:30 AM",
    },
    {
      id: "ord-2",
      orderNumber: "YB-89242",
      customerName: "Pooja Sharma",
      customerCity: "Jaipur, RJ (302001)",
      productName: "Royal Banarasi Silk Zari Saree",
      color: "Royal Crimson Red",
      size: "Free Size",
      quantity: 1,
      totalPrice: 2899,
      paymentMethod: "COD",
      status: "PACKED",
      orderDate: "30 Aug 2026, 11:15 AM",
    },
    {
      id: "ord-3",
      orderNumber: "YB-89240",
      customerName: "Amit Verma",
      customerCity: "Bengaluru, KA (560001)",
      productName: "Air Retro High Streetwear Sneakers",
      color: "Chicago Bulls Red & White",
      size: "UK 9",
      quantity: 1,
      totalPrice: 2499,
      paymentMethod: "PREPAID_ONLINE",
      status: "DELIVERED",
      awbNumber: "SR-911204881",
      orderDate: "27 Aug 2026, 02:40 PM",
    },
  ]);

  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const handleUpdateStatus = (id: string, newStatus: OrderItem["status"]) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    );
  };

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === "ALL" || o.status === statusFilter;
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.productName.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">Seller Orders & Shipments</h1>
          <p className="text-xs text-slate-500 mt-0.5">Process shipments, print Shiprocket shipping labels, and track deliveries.</p>
        </div>

        <div className="flex gap-2">
          <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-2 rounded-xl">
            📦 {orders.length} Total Orders Received
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Order ID, Customer, or Product..."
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
                <th className="p-3">Customer & Destination</th>
                <th className="p-3">Item Details</th>
                <th className="p-3">Price & Payment</th>
                <th className="p-3">Status</th>
                <th className="p-3">Courier AWB</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-3">
                    <span className="font-mono font-black text-slate-900 block">{ord.orderNumber}</span>
                    <span className="text-[10px] text-slate-400">{ord.orderDate}</span>
                  </td>
                  <td className="p-3">
                    <span className="font-bold text-slate-800 block">{ord.customerName}</span>
                    <span className="text-[11px] text-slate-500">{ord.customerCity}</span>
                  </td>
                  <td className="p-3">
                    <span className="font-bold text-slate-900 line-clamp-1">{ord.productName}</span>
                    <span className="text-[10px] text-slate-500 block">Color: {ord.color} | Size: {ord.size} (x{ord.quantity})</span>
                  </td>
                  <td className="p-3">
                    <span className="font-black text-slate-900 block">₹{ord.totalPrice}</span>
                    <span className={`text-[10px] font-bold ${ord.paymentMethod === "COD" ? "text-amber-600" : "text-emerald-600"}`}>
                      {ord.paymentMethod}
                    </span>
                  </td>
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
                        <Package className="w-3 h-3" /> READY FOR PICKUP
                      </span>
                    )}
                  </td>
                  <td className="p-3 font-mono text-[11px] text-slate-600">
                    {ord.awbNumber || "Pending Courier"}
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {ord.status === "PACKED" && (
                        <button
                          onClick={() => handleUpdateStatus(ord.id, "DISPATCHED")}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-[10px]"
                        >
                          Mark Dispatched
                        </button>
                      )}
                      <Link
                        href={`/orders/${ord.orderNumber}/track`}
                        target="_blank"
                        className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-slate-100"
                        title="Live Tracking"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                    </div>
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
