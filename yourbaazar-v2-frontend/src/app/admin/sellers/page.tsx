"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck, CheckCircle2, XCircle, Clock, FileText,
  Building2, User, Phone, Mail, Landmark, Eye, AlertCircle
} from "lucide-react";

interface PendingSeller {
  id: number;
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber: string;
  panNumber: string;
  bankAccount: string;
  ifsc: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  panDocUrl: string;
  aadharDocUrl: string;
  registeredAt: string;
}

export default function AdminSellersPage() {
  const [sellers, setSellers] = useState<PendingSeller[]>([
    {
      id: 101,
      businessName: "Royal Heritage Textiles",
      ownerName: "Vikram Singhania",
      email: "vikram@royaltextiles.com",
      phone: "+91 98290 11223",
      city: "Varanasi",
      state: "Uttar Pradesh",
      pincode: "221001",
      gstNumber: "09AABCS1429B1Z8",
      panNumber: "AABCS1429B",
      bankAccount: "HDFC Bank (987654321012)",
      ifsc: "HDFC0001092",
      status: "PENDING",
      panDocUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600",
      aadharDocUrl: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600",
      registeredAt: "30 Aug 2026, 08:30 AM",
    },
    {
      id: 102,
      businessName: "Kicks Vault Streetwear",
      ownerName: "Karan Malhotra",
      email: "karan@kicksvault.in",
      phone: "+91 98112 33445",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110001",
      gstNumber: "07AAACK9921D1ZQ",
      panNumber: "AAACK9921D",
      bankAccount: "ICICI Bank (002105009941)",
      ifsc: "ICIC0000021",
      status: "PENDING",
      panDocUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600",
      aadharDocUrl: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600",
      registeredAt: "29 Aug 2026, 06:10 PM",
    },
    {
      id: 103,
      businessName: "Urban Vibe Apparels",
      ownerName: "Rishabh Tyagi",
      email: "demo@yourbaazar.com",
      phone: "+91 97584 64721",
      city: "Noida",
      state: "Uttar Pradesh",
      pincode: "201301",
      gstNumber: "09AAFCU8821B1Z3",
      panNumber: "AAFCU8821B",
      bankAccount: "HDFC Bank (987654321098)",
      ifsc: "HDFC0001234",
      status: "APPROVED",
      panDocUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600",
      aadharDocUrl: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600",
      registeredAt: "28 Aug 2026, 10:00 AM",
    },
  ]);

  const [inspectingDoc, setInspectingDoc] = useState<string | null>(null);

  const handleApprove = (id: number) => {
    setSellers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "APPROVED" } : s))
    );
  };

  const handleReject = (id: number) => {
    setSellers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "REJECTED" } : s))
    );
  };

  const pendingCount = sellers.filter((s) => s.status === "PENDING").length;

  return (
    <div className="max-w-7xl mx-auto space-y-6 py-4">
      {/* Admin Header */}
      <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-amber-300 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Platform Governance
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Seller KYC & Registration Approvals</h1>
          <p className="text-purple-200 text-xs">Verify GSTIN, PAN authenticity, Bank details, and identity documents before enabling seller catalog access.</p>
        </div>

        <div className="bg-white/10 backdrop-blur px-5 py-3 rounded-2xl border border-white/20 text-center">
          <span className="text-[10px] uppercase font-bold text-amber-300">Pending Review</span>
          <p className="text-2xl sm:text-3xl font-black text-white font-mono">{pendingCount}</p>
        </div>
      </div>

      {/* Sellers List */}
      <div className="space-y-6">
        {sellers.map((seller) => (
          <div
            key={seller.id}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-slate-900">{seller.businessName}</h2>
                  <span className="text-xs text-slate-400 font-mono">#{seller.id}</span>
                </div>
                <p className="text-xs text-slate-500">
                  Owner: <strong>{seller.ownerName}</strong> • Registered on {seller.registeredAt}
                </p>
              </div>

              <div>
                {seller.status === "APPROVED" && (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <CheckCircle2 className="w-4 h-4" /> APPROVED & LIVE
                  </span>
                )}
                {seller.status === "PENDING" && (
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <Clock className="w-4 h-4 animate-spin" /> AWAITING KYC REVIEW
                  </span>
                )}
                {seller.status === "REJECTED" && (
                  <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-200 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <XCircle className="w-4 h-4" /> REJECTED
                  </span>
                )}
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Contact Details</span>
                <p className="font-bold text-slate-900">{seller.email}</p>
                <p className="text-slate-600">{seller.phone}</p>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Tax & GSTIN</span>
                <p className="font-mono font-bold text-slate-900">GST: {seller.gstNumber}</p>
                <p className="font-mono text-slate-600">PAN: {seller.panNumber}</p>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Logistics & Payouts</span>
                <p className="font-bold text-slate-900">{seller.city}, {seller.state} ({seller.pincode})</p>
                <p className="text-slate-600">{seller.bankAccount} • {seller.ifsc}</p>
              </div>
            </div>

            {/* Document Inspection & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-500">KYC Proofs:</span>
                <button
                  onClick={() => setInspectingDoc(seller.panDocUrl)}
                  className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-xl text-xs flex items-center gap-1 transition"
                >
                  <Eye className="w-3.5 h-3.5" /> View PAN Card
                </button>
                <button
                  onClick={() => setInspectingDoc(seller.aadharDocUrl)}
                  className="px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold rounded-xl text-xs flex items-center gap-1 transition"
                >
                  <Eye className="w-3.5 h-3.5" /> View Aadhaar Card
                </button>
                <Link
                  href={`/admin/sellers/${seller.id}`}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs flex items-center gap-1 transition"
                >
                  <FileText className="w-3.5 h-3.5" /> View Full Dossier →
                </Link>
              </div>

              {seller.status === "PENDING" && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleReject(seller.id)}
                    className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl text-xs transition border border-rose-200"
                  >
                    Quick Reject
                  </button>
                  <button
                    onClick={() => handleApprove(seller.id)}
                    className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs shadow-md shadow-emerald-500/20 transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Quick Approve
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Document Preview Modal */}
      {inspectingDoc && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900">Document Verification</h3>
              <button onClick={() => setInspectingDoc(null)} className="text-slate-400 hover:text-slate-700 font-bold">
                ✕
              </button>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <img src={inspectingDoc} alt="Document" className="w-full h-full object-cover" />
            </div>
            <button
              onClick={() => setInspectingDoc(null)}
              className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
