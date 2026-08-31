"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User, Mail, Phone, MapPin, Wallet, ShoppingBag,
  Heart, ShieldCheck, Edit, Plus, CheckCircle2
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function CustomerProfilePage() {
  const { user } = useAuth();

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: "Rishabh Tyagi",
      phone: "+91 98765 43210",
      address: "B-402, Royal Palms Residency, Sector 62",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      isDefault: true,
    },
  ]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4">
      {/* Profile Overview Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-black text-white text-xl shadow-lg shadow-blue-500/20">
            {user?.name ? user.name[0].toUpperCase() : "R"}
          </div>
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">{user?.name || "Rishabh Tyagi"}</h1>
            <p className="text-xs text-slate-500">{user?.email || "demo@yourbaazar.com"}</p>
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 font-bold text-[10px] px-2 py-0.5 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3 h-3" /> Verified Member
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            href="/orders"
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
          >
            <ShoppingBag className="w-4 h-4" /> My Orders
          </Link>
          <Link
            href="/wishlist"
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
          >
            <Heart className="w-4 h-4 text-rose-500" /> Wishlist
          </Link>
        </div>
      </div>

      {/* Saved Addresses Book */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-purple-600" /> Saved Delivery Addresses
          </h2>
          <button className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> Add New Address
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs relative"
            >
              {addr.isDefault && (
                <span className="absolute top-4 right-4 bg-emerald-100 text-emerald-800 font-black text-[10px] px-2 py-0.5 rounded-md">
                  DEFAULT
                </span>
              )}
              <p className="font-black text-slate-900 text-sm">{addr.name}</p>
              <p className="text-slate-600 leading-relaxed font-medium">{addr.address}</p>
              <p className="text-slate-500">{addr.city}, {addr.state} - {addr.pincode}</p>
              <p className="text-slate-500 font-mono">Phone: {addr.phone}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
