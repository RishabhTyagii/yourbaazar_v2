"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  ArrowLeft, Package, Truck, CheckCircle2, Clock, Printer,
  FileText, MapPin, User, Phone, Mail, DollarSign, ExternalLink
} from "lucide-react";

export default function SellerOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const orderId = resolvedParams.id;

  const [order, setOrder] = useState({
    id: orderId,
    orderNumber: orderId.startsWith("YB-") ? orderId : `YB-${orderId}`,
    orderDate: "30 Aug 2026, 09:30 AM",
    status: "PACKED" as "PLACED" | "PACKED" | "DISPATCHED" | "DELIVERED",
    awbNumber: "SR-984210492",
    courierPartner: "Shiprocket Surface Express",
    paymentMethod: "PREPAID_ONLINE (Razorpay)",
    customer: {
      name: "Rishabh Tyagi",
      email: "rishabh@example.com",
      phone: "+91 98765 43210",
      shippingAddress: "B-402, Royal Palms Residency, Sector 62, Noida, Uttar Pradesh - 201301",
    },
    items: [
      {
        id: 1,
        name: "Vintage Distressed Heavy Denim Jacket",
        brand: "Levi's Style",
        color: "Vintage Indigo",
        size: "L",
        quantity: 1,
        unitPrice: 1999,
        mrp: 4999,
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400",
      },
    ],
    pricing: {
      subtotal: 1999,
      shipping: 0,
      taxGst: 240,
      total: 1999,
      commissionPayout: 1899,
    },
  });

  const handleUpdateStatus = (newStatus: typeof order.status) => {
    setOrder((prev) => ({ ...prev, status: newStatus }));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <Link
            href="/seller/orders"
            className="p-2 text-slate-400 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900">Order #{order.orderNumber}</h1>
              <span className="text-xs text-slate-400">({order.orderDate})</span>
            </div>
            <p className="text-xs text-slate-500">Logistics & Merchant Manifest Details</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/seller/orders/${order.orderNumber}/invoice`}
            target="_blank"
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
          >
            <Printer className="w-4 h-4" /> Print Tax Invoice
          </Link>
        </div>
      </div>

      {/* 4-Step Milestone Status Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <h2 className="text-xs font-black text-slate-700 uppercase tracking-wider">Shipment Milestone</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { key: "PLACED", label: "1. Order Placed", icon: Clock },
            { key: "PACKED", label: "2. Packed & Ready", icon: Package },
            { key: "DISPATCHED", label: "3. Handed to Courier", icon: Truck },
            { key: "DELIVERED", label: "4. Delivered to Buyer", icon: CheckCircle2 },
          ].map((s) => {
            const isCurrent = order.status === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => handleUpdateStatus(s.key as any)}
                className={`p-3 rounded-2xl border text-left transition flex items-center gap-2.5 ${
                  isCurrent
                    ? "bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-200"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <s.icon className="w-4 h-4" />
                <span className="text-xs font-bold">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid: Item Details & Customer Destination */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Cols: Order Items */}
        <div className="md:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-3">
            Ordered Items ({order.items.length})
          </h2>

          <div className="divide-y divide-slate-100">
            {order.items.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-black text-blue-600 uppercase">{item.brand}</span>
                    <h3 className="font-bold text-xs text-slate-900 line-clamp-1">{item.name}</h3>
                    <p className="text-[11px] text-slate-500">Color: {item.color} | Size: {item.size} (Qty: {item.quantity})</p>
                  </div>
                </div>

                <div className="text-right font-mono">
                  <span className="text-sm font-black text-slate-900 block">₹{item.unitPrice}</span>
                  <span className="text-[10px] text-slate-400 line-through">₹{item.mrp}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Items Total:</span>
              <span className="font-mono font-bold">₹{order.pricing.subtotal}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Shipping Freight:</span>
              <span className="font-mono font-bold text-emerald-600">FREE</span>
            </div>
            <div className="flex justify-between text-slate-900 font-black text-sm pt-2 border-t border-slate-100">
              <span>Total Paid by Buyer:</span>
              <span className="font-mono">₹{order.pricing.total}</span>
            </div>
            <div className="flex justify-between text-emerald-700 font-bold bg-emerald-50 p-2.5 rounded-xl mt-2">
              <span>Your Estimated Payout:</span>
              <span className="font-mono font-black">₹{order.pricing.commissionPayout}</span>
            </div>
          </div>
        </div>

        {/* Right Col: Customer & Shipping Details */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-3">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <User className="w-4 h-4 text-blue-600" /> Customer Information
            </h2>
            <div className="space-y-1.5 text-xs">
              <p className="font-bold text-slate-900">{order.customer.name}</p>
              <p className="text-slate-500">{order.customer.email}</p>
              <p className="text-slate-500">{order.customer.phone}</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-3">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <MapPin className="w-4 h-4 text-purple-600" /> Delivery Address
            </h2>
            <p className="text-xs text-slate-700 font-medium leading-relaxed">
              {order.customer.shippingAddress}
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-3">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <Truck className="w-4 h-4 text-emerald-600" /> Logistics Details
            </h2>
            <div className="space-y-1 text-xs">
              <p className="text-slate-500">Carrier: <strong>{order.courierPartner}</strong></p>
              <p className="font-mono text-slate-800">AWB: <strong>{order.awbNumber}</strong></p>
              <p className="text-slate-500">Payment: <strong>{order.paymentMethod}</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
