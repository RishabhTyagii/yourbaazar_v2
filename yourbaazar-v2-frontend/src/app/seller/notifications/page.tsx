"use client";

import { useState } from "react";
import {
  Bell, CheckCircle2, Package, ShoppingCart, DollarSign,
  AlertCircle, ShieldCheck, Trash2
} from "lucide-react";

export default function SellerNotificationsPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Order Received: #YB-89242",
      message: "Customer Pooja Sharma ordered Royal Banarasi Silk Zari Saree. Please pack item for Shiprocket pickup.",
      date: "30 Aug 2026, 11:15 AM",
      type: "ORDER",
      read: false,
    },
    {
      id: 2,
      title: "Product Draft Approved: #YB-DENIM-001",
      message: "Your Vintage Distressed Denim Jacket has passed quality inspection and is now live on the customer store.",
      date: "30 Aug 2026, 09:00 AM",
      type: "CATALOG",
      read: false,
    },
    {
      id: 3,
      title: "Weekly Payout Transferred: ₹45,000",
      message: "Settlement payout for week ending 24 Aug has been transferred to your HDFC Bank account.",
      date: "25 Aug 2026, 11:00 AM",
      type: "PAYOUT",
      read: true,
    },
    {
      id: 4,
      title: "Low Stock Alert: Air Retro High Sneakers",
      message: "Only 4 units left in size UK 8. Restock to prevent listing deactivation.",
      date: "24 Aug 2026, 05:30 PM",
      type: "ALERT",
      read: true,
    },
  ]);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" /> Notifications & Alerts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">Real-time alerts for orders, catalog approvals, and wallet payouts.</p>
        </div>

        <button
          onClick={markAllRead}
          className="text-xs font-bold text-blue-600 hover:underline"
        >
          Mark all as read
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm divide-y divide-slate-100">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`py-4 flex items-start justify-between gap-3 ${!n.read ? "bg-blue-50/40 -mx-6 px-6" : ""}`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`p-2.5 rounded-xl ${
                  n.type === "ORDER"
                    ? "bg-amber-50 text-amber-600"
                    : n.type === "CATALOG"
                    ? "bg-emerald-50 text-emerald-600"
                    : n.type === "PAYOUT"
                    ? "bg-purple-50 text-purple-600"
                    : "bg-rose-50 text-rose-600"
                }`}
              >
                {n.type === "ORDER" && <ShoppingCart className="w-4 h-4" />}
                {n.type === "CATALOG" && <CheckCircle2 className="w-4 h-4" />}
                {n.type === "PAYOUT" && <DollarSign className="w-4 h-4" />}
                {n.type === "ALERT" && <AlertCircle className="w-4 h-4" />}
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-xs sm:text-sm text-slate-900">{n.title}</h3>
                  {!n.read && (
                    <span className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                  )}
                </div>
                <p className="text-xs text-slate-500">{n.message}</p>
                <span className="text-[10px] text-slate-400 block pt-1">{n.date}</span>
              </div>
            </div>

            <button
              onClick={() => deleteNotification(n.id)}
              className="text-slate-300 hover:text-rose-500 p-1 transition"
              title="Delete Notification"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
