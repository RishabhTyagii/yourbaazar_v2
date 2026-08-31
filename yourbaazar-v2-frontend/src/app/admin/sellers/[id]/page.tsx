"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  ArrowLeft, CheckCircle2, XCircle, Clock,
  User, Mail, Phone, Building2, Calendar,
  MapPin, Globe, Landmark, CreditCard, IdCard,
  FileText, FileImage, CheckCheck, Ban
} from "lucide-react";

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-slate-100 last:border-0">
      <span className="text-slate-400 mt-0.5 flex-shrink-0">{icon}</span>
      <div className="flex-1">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{label}</p>
        <p className="text-xs font-bold text-slate-900 mt-0.5">{value}</p>
      </div>
    </div>
  );
}

export default function AdminSellerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const sellerId = resolvedParams.id;

  const [seller, setSeller] = useState({
    id: sellerId,
    username: "royalheritagetextiles",
    name: "Vikram Singhania",
    email: "vikram@royaltextiles.com",
    phone: "+91 98290 11223",
    businessName: "Royal Heritage Textiles",
    createdAt: "30 Aug 2026, 08:30 AM",
    // Address
    address: "K-44, Silk Weavers Colony, Godowlia Road",
    city: "Varanasi",
    state: "Uttar Pradesh",
    pincode: "221001",
    country: "India",
    // Bank
    ownerName: "Vikram Singhania",
    accountNumber: "987654321012",
    ifsc: "HDFC0001092",
    upiId: "royalheritage@okhdfcbank",
    // Documents
    panNumber: "AABCS1429B",
    aadharNumber: "4321 8765 0099",
    gstNumber: "09AABCS1429B1Z8",
    panPhotoUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800",
    aadharPhotoUrl: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800",
    status: "PENDING" as "PENDING" | "APPROVED" | "REJECTED",
  });

  const [inspectingDoc, setInspectingDoc] = useState<{ url: string; caption: string } | null>(null);
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleApprove = (e: React.FormEvent) => {
    e.preventDefault();
    setSeller((prev) => ({ ...prev, status: "APPROVED" }));
    showToast("✅ Seller approved! Welcome email dispatched to seller.", "success");
  };

  const handleReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectionReason.trim()) return;
    setSeller((prev) => ({ ...prev, status: "REJECTED" }));
    setShowRejectForm(false);
    setRejectionReason("");
    showToast(`🚫 Seller rejected. Reason sent via email: "${rejectionReason}"`, "error");
  };

  const sectionCard = (title: string, icon: React.ReactNode, children: React.ReactNode) => (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-center gap-2.5 px-6 py-4 bg-slate-50 border-b border-slate-200">
        <span className="text-blue-600">{icon}</span>
        <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider">{title}</h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-4">
      {/* Back */}
      <Link
        href="/admin/sellers"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Sellers List
      </Link>

      {/* Toast */}
      {toast && (
        <div
          className={`p-4 rounded-2xl text-xs font-bold flex items-center justify-between border animate-in fade-in ${
            toast.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-rose-50 border-rose-200 text-rose-900"
          }`}
        >
          <span>{toast.msg}</span>
          <button onClick={() => setToast(null)} className="text-slate-400 hover:text-slate-700 ml-4">✕</button>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-blue-200 text-[10px] font-black uppercase tracking-widest mb-1">Seller KYC Dossier • ID #{seller.id}</p>
          <h1 className="text-2xl sm:text-3xl font-black">{seller.name}</h1>
          <p className="text-blue-100 text-xs mt-1">Registered: {seller.createdAt}</p>
        </div>
        <div>
          {seller.status === "PENDING" && (
            <span className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-200 border border-amber-300/30 text-xs font-black px-4 py-2 rounded-full">
              <Clock className="w-4 h-4" /> AWAITING KYC REVIEW
            </span>
          )}
          {seller.status === "APPROVED" && (
            <span className="inline-flex items-center gap-1.5 bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 text-xs font-black px-4 py-2 rounded-full">
              <CheckCircle2 className="w-4 h-4" /> APPROVED & LIVE
            </span>
          )}
          {seller.status === "REJECTED" && (
            <span className="inline-flex items-center gap-1.5 bg-rose-400/20 text-rose-200 border border-rose-300/30 text-xs font-black px-4 py-2 rounded-full">
              <XCircle className="w-4 h-4" /> APPLICATION REJECTED
            </span>
          )}
        </div>
      </div>

      {/* 5 Info Sections — same order as original template */}

      {/* 1. Basic Information */}
      {sectionCard("Basic Information", <User className="w-4 h-4" />,
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
          <InfoRow icon={<User className="w-3.5 h-3.5" />} label="Username" value={seller.username} />
          <InfoRow icon={<Mail className="w-3.5 h-3.5" />} label="Email" value={seller.email} />
          <InfoRow icon={<Phone className="w-3.5 h-3.5" />} label="Phone" value={seller.phone} />
          <InfoRow icon={<Building2 className="w-3.5 h-3.5" />} label="Business Name" value={seller.businessName} />
          <InfoRow icon={<Calendar className="w-3.5 h-3.5" />} label="Created At" value={seller.createdAt} />
        </div>
      )}

      {/* 2. Address Information */}
      {sectionCard("Address Information", <MapPin className="w-4 h-4" />,
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
          <InfoRow icon={<MapPin className="w-3.5 h-3.5" />} label="Address" value={seller.address} />
          <InfoRow icon={<Building2 className="w-3.5 h-3.5" />} label="City" value={seller.city} />
          <InfoRow icon={<MapPin className="w-3.5 h-3.5" />} label="State" value={seller.state} />
          <InfoRow icon={<MapPin className="w-3.5 h-3.5" />} label="Pincode" value={seller.pincode} />
          <InfoRow icon={<Globe className="w-3.5 h-3.5" />} label="Country" value={seller.country} />
        </div>
      )}

      {/* 3. Bank Information */}
      {sectionCard("Bank Information", <Landmark className="w-4 h-4" />,
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
          <InfoRow icon={<User className="w-3.5 h-3.5" />} label="Account Holder Name" value={seller.ownerName} />
          <InfoRow icon={<CreditCard className="w-3.5 h-3.5" />} label="Account Number" value={seller.accountNumber} />
          <InfoRow icon={<FileText className="w-3.5 h-3.5" />} label="IFSC Code" value={seller.ifsc} />
          <InfoRow icon={<CreditCard className="w-3.5 h-3.5" />} label="UPI ID" value={seller.upiId} />
        </div>
      )}

      {/* 4. Document Information */}
      {sectionCard("Document Information", <IdCard className="w-4 h-4" />,
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
          <InfoRow icon={<IdCard className="w-3.5 h-3.5" />} label="PAN Number" value={seller.panNumber} />
          <InfoRow icon={<IdCard className="w-3.5 h-3.5" />} label="Aadhaar Number" value={seller.aadharNumber} />
          <InfoRow icon={<FileText className="w-3.5 h-3.5" />} label="GST Number" value={seller.gstNumber} />
        </div>
      )}

      {/* 5. Document Images — click to open modal */}
      {sectionCard("Document Images (Click to Inspect Full Size)", <FileImage className="w-4 h-4" />,
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Aadhaar Card */}
          <div
            className="border-2 border-slate-200 hover:border-purple-400 rounded-2xl overflow-hidden cursor-pointer transition group"
            onClick={() => setInspectingDoc({ url: seller.aadharPhotoUrl, caption: `Aadhaar Card — ${seller.aadharNumber}` })}
          >
            <div className="aspect-video bg-slate-100 overflow-hidden">
              <img
                src={seller.aadharPhotoUrl}
                alt="Aadhaar Document"
                className="w-full h-full object-cover group-hover:scale-105 transition"
              />
            </div>
            <div className="p-3 bg-white">
              <p className="text-xs font-black text-slate-900">Aadhaar Card</p>
              <p className="text-[11px] text-purple-600 font-bold">{seller.aadharNumber} • Click to enlarge →</p>
            </div>
          </div>

          {/* PAN Card */}
          <div
            className="border-2 border-slate-200 hover:border-blue-400 rounded-2xl overflow-hidden cursor-pointer transition group"
            onClick={() => setInspectingDoc({ url: seller.panPhotoUrl, caption: `PAN Card — ${seller.panNumber}` })}
          >
            <div className="aspect-video bg-slate-100 overflow-hidden">
              <img
                src={seller.panPhotoUrl}
                alt="PAN Document"
                className="w-full h-full object-cover group-hover:scale-105 transition"
              />
            </div>
            <div className="p-3 bg-white">
              <p className="text-xs font-black text-slate-900">PAN Card</p>
              <p className="text-[11px] text-blue-600 font-bold">{seller.panNumber} • Click to enlarge →</p>
            </div>
          </div>
        </div>
      )}

      {/* 6. Status & Actions */}
      {sectionCard("Status & Actions", <FileText className="w-4 h-4" />,
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="text-slate-500">Current Status:</span>
            {seller.status === "PENDING" && <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full">⏳ Pending Review</span>}
            {seller.status === "APPROVED" && <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">✅ Approved & Live</span>}
            {seller.status === "REJECTED" && <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full">🚫 Rejected</span>}
          </div>

          {seller.status === "PENDING" && (
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Approve form */}
              <form onSubmit={handleApprove}>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-2xl shadow-lg shadow-emerald-500/20 transition"
                >
                  <CheckCheck className="w-4 h-4" /> Approve Seller
                </button>
              </form>

              {/* Toggle reject form */}
              {!showRejectForm ? (
                <button
                  type="button"
                  onClick={() => setShowRejectForm(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-2xl border border-rose-200 transition"
                >
                  <Ban className="w-4 h-4" /> Reject Seller
                </button>
              ) : (
                <div className="w-full border border-rose-200 bg-rose-50 rounded-2xl p-4 space-y-3">
                  <p className="text-xs font-black text-rose-800">📋 Rejection Reason</p>
                  <form onSubmit={handleReject} className="space-y-3">
                    <textarea
                      rows={3}
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      required
                      placeholder="Please provide a clear reason for rejection (e.g. 'Documents unclear, PAN photo unreadable')..."
                      className="w-full p-3 text-xs bg-white border border-rose-200 rounded-xl resize-none focus:outline-none focus:border-rose-400 font-medium"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5"
                      >
                        <Ban className="w-3.5 h-3.5" /> Confirm Rejection
                      </button>
                      <button
                        type="button"
                        onClick={() => { setShowRejectForm(false); setRejectionReason(""); }}
                        className="px-4 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold text-xs rounded-xl hover:bg-slate-50 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {seller.status !== "PENDING" && (
            <p className="text-xs text-slate-500 font-medium">
              This seller's application has already been processed. To re-open, contact the system administrator.
            </p>
          )}
        </div>
      )}

      {/* Document Inspect Modal */}
      {inspectingDoc && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setInspectingDoc(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-black text-slate-900">{inspectingDoc.caption}</h3>
              <button onClick={() => setInspectingDoc(null)} className="text-slate-400 hover:text-slate-700 text-xl font-bold">×</button>
            </div>
            <div className="p-4 bg-slate-50">
              <img
                src={inspectingDoc.url}
                alt={inspectingDoc.caption}
                className="w-full max-h-[70vh] object-contain rounded-xl"
              />
            </div>
            <div className="px-6 py-4 flex justify-end border-t border-slate-100">
              <button
                onClick={() => setInspectingDoc(null)}
                className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
