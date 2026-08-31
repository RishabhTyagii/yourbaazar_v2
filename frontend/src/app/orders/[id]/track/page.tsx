"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  ArrowLeft, Truck, Package, CheckCircle2, Clock,
  MapPin, ShieldCheck, Phone, HelpCircle, AlertCircle
} from "lucide-react";

export default function CustomerTrackOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const orderId = resolvedParams.id;

  const [order] = useState({
    id: orderId,
    orderNumber: orderId.startsWith("YB-") ? orderId : `YB-${orderId}`,
    orderDate: "30 Aug 2026, 09:30 AM",
    expectedDelivery: "02 Sep 2026",
    currentStatus: "IN_TRANSIT",
    courier: "Shiprocket Surface Express",
    awbNumber: "SR-984210492",
    currentLocation: "Noida Hub Logistics Facility",
    shippingAddress: "B-402, Royal Palms Residency, Sector 62, Noida, UP - 201301",
    item: {
      name: "Vintage Distressed Heavy Denim Jacket",
      brand: "Urban Vibe Street",
      color: "Vintage Indigo",
      size: "L",
      image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400",
      price: 1999,
    },
    timeline: [
      { status: "Order Placed & Confirmed", time: "30 Aug, 09:30 AM", location: "YourBaazar App", done: true },
      { status: "Packed by Merchant (Urban Vibe)", time: "30 Aug, 11:15 AM", location: "Noida Warehouse", done: true },
      { status: "Picked Up by Courier Partner", time: "30 Aug, 02:40 PM", location: "Shiprocket Logistics Hub", done: true },
      { status: "In Transit to Destination Hub", time: "30 Aug, 06:10 PM", location: "Noida Delivery Center", done: true, current: true },
      { status: "Out for Doorstep Delivery", time: "Estimated 02 Sep", location: "Your Area Rider", done: false },
      { status: "Delivered to Customer", time: "Estimated 02 Sep", location: "Doorstep", done: false },
    ],
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Orders
        </Link>
        <span className="text-xs text-slate-500 font-mono">AWB: {order.awbNumber}</span>
      </div>

      {/* Main Track Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-8">
        {/* Top Summary Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full uppercase">
                {order.courier}
              </span>
              <span className="text-xs text-slate-400 font-mono">#{order.orderNumber}</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900">Arriving by {order.expectedDelivery}</h1>
            <p className="text-xs text-slate-500">
              Currently at: <strong className="text-slate-800">{order.currentLocation}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/orders/${order.orderNumber}/return`}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition"
            >
              Need Help / Return Item
            </Link>
          </div>
        </div>

        {/* Product Snapshot */}
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <img src={order.item.image} alt={order.item.name} className="w-16 h-16 rounded-xl object-cover border border-slate-200" />
          <div className="space-y-0.5 text-xs">
            <span className="text-[10px] font-black text-blue-600 uppercase">{order.item.brand}</span>
            <p className="font-bold text-slate-900">{order.item.name}</p>
            <p className="text-slate-500">Color: {order.item.color} | Size: {order.item.size}</p>
            <p className="font-mono font-black text-slate-900">₹{order.item.price}</p>
          </div>
        </div>

        {/* Live Timeline Tracker */}
        <div className="space-y-4">
          <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
            <Truck className="w-4 h-4 text-blue-600" /> Shipment Milestone Tracking
          </h2>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {order.timeline.map((step, idx) => (
              <div key={idx} className="relative flex items-start gap-4">
                <span
                  className={`absolute -left-6 top-0.5 w-4 h-4 rounded-full border-2 border-white shadow-sm ${
                    step.done
                      ? step.current
                        ? "bg-blue-600 ring-4 ring-blue-100 animate-pulse"
                        : "bg-emerald-500"
                      : "bg-slate-300"
                  }`}
                />
                <div className="space-y-0.5 text-xs">
                  <p className={`font-black ${step.done ? "text-slate-900" : "text-slate-400"}`}>
                    {step.status}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {step.location} • <span className="font-mono font-medium">{step.time}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Address */}
        <div className="pt-4 border-t border-slate-100 text-xs space-y-1">
          <span className="text-slate-400 font-bold uppercase text-[10px] flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-purple-600" /> Delivering To:
          </span>
          <p className="font-medium text-slate-800 leading-relaxed">{order.shippingAddress}</p>
        </div>
      </div>
    </div>
  );
}
