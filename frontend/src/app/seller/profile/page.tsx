"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User, Building2, MapPin, Landmark, ShieldCheck, Mail,
  Phone, Edit, CheckCircle2, FileText, Lock
} from "lucide-react";

export default function SellerProfilePage() {
  const [profile, setProfile] = useState({
    business_name: "Urban Vibe Apparels",
    owner_name: "Rishabh Tyagi",
    username: "urbanvibe_official",
    email: "demo@yourbaazar.com",
    phone: "+91 97584 64721",
    gst_number: "09AAFCU8821B1Z3",
    pan_number: "AAFCU8821B",
    pickup_address: "Plot No. 42, Sector 62, Electronic City Phase 1",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201301",
    bank_name: "HDFC Bank",
    bank_account_no: "987654321098",
    ifsc: "HDFC0001234",
    upi_id: "urbanvibe@okhdfcbank",
    is_approved: true,
    member_since: "August 2026",
  });

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-4">
      {/* Top Banner */}
      <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-black text-2xl text-white shadow-lg">
            UV
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black">{profile.business_name}</h1>
              <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" /> VERIFIED MERCHANT
              </span>
            </div>
            <p className="text-blue-200 text-xs mt-0.5">
              Owner: {profile.owner_name} • Member Since {profile.member_since}
            </p>
          </div>
        </div>
      </div>

      {/* Profile Details Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Business & Tax */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="w-5 h-5 text-blue-600" /> Business & Tax Details
          </h2>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500 font-bold">Business Name:</span>
              <span className="font-bold text-slate-900">{profile.business_name}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500 font-bold">Owner / Authorized Signatory:</span>
              <span className="font-bold text-slate-900">{profile.owner_name}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500 font-bold">Email Address:</span>
              <span className="font-bold text-slate-900">{profile.email}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500 font-bold">Mobile (WhatsApp):</span>
              <span className="font-bold text-slate-900">{profile.phone}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500 font-bold">GSTIN:</span>
              <span className="font-mono font-bold text-slate-900">{profile.gst_number}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500 font-bold">PAN Number:</span>
              <span className="font-mono font-bold text-slate-900">{profile.pan_number}</span>
            </div>
          </div>
        </div>

        {/* Warehouse Pickup Address for Logistics */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <MapPin className="w-5 h-5 text-purple-600" /> Logistics Pickup Warehouse
          </h2>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-700 font-medium leading-relaxed">
              <p className="font-bold text-slate-900">{profile.business_name} Warehouse</p>
              <p>{profile.pickup_address}</p>
              <p>{profile.city}, {profile.state} - {profile.pincode}</p>
              <p className="mt-1 text-slate-500 text-[11px]">Primary pickup contact: {profile.phone}</p>
            </div>
            <p className="text-[11px] text-emerald-700 font-bold">
              ⚡ Shiprocket Courier Automated Doorstep Pickup Configured.
            </p>
          </div>
        </div>

        {/* Bank & Payouts */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4 md:col-span-2">
          <h2 className="text-base font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Landmark className="w-5 h-5 text-emerald-600" /> Settlement Bank Account
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Bank Name</span>
              <span className="font-bold text-slate-900">{profile.bank_name}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Account Number</span>
              <span className="font-mono font-bold text-slate-900">{profile.bank_account_no}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">IFSC Code</span>
              <span className="font-mono font-bold text-slate-900">{profile.ifsc}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
