"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Building2, MapPin, Landmark, Save,
  CheckCircle2, AlertCircle
} from "lucide-react";

export default function SellerEditProfilePage() {
  const router = useRouter();

  const [form, setForm] = useState({
    business_name: "Urban Vibe Apparels",
    owner_name: "Rishabh Tyagi",
    phone: "+91 97584 64721",
    pickup_address: "Plot No. 42, Sector 62, Electronic City Phase 1",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201301",
    bank_name: "HDFC Bank",
    bank_account_no: "987654321098",
    ifsc: "HDFC0001234",
    upi_id: "urbanvibe@okhdfcbank",
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSuccess(true);
      setTimeout(() => router.push("/seller/profile"), 1200);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4">
      <div className="flex items-center justify-between">
        <Link
          href="/seller/profile"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Profile
        </Link>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h1 className="text-xl font-black text-slate-900">Edit Business & Pickup Profile</h1>
          <p className="text-xs text-slate-500">Update warehouse logistics address and settlement bank details.</p>
        </div>

        {success && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Profile updated successfully! Redirecting...
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6 text-xs">
          {/* Business Info */}
          <div className="space-y-3">
            <h2 className="text-xs font-black text-slate-800 uppercase flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-blue-600" /> Store Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Store / Business Name</label>
                <input
                  type="text"
                  required
                  value={form.business_name}
                  onChange={(e) => setForm({ ...form, business_name: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Owner Name</label>
                <input
                  type="text"
                  required
                  value={form.owner_name}
                  onChange={(e) => setForm({ ...form, owner_name: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Warehouse Pickup Address */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xs font-black text-slate-800 uppercase flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-purple-600" /> Warehouse Pickup Address (Shiprocket)
            </h2>
            <div className="space-y-3">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Street Address</label>
                <textarea
                  rows={2}
                  required
                  value={form.pickup_address}
                  onChange={(e) => setForm({ ...form, pickup_address: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none resize-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">State</label>
                  <input
                    type="text"
                    required
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">PIN Code</label>
                  <input
                    type="text"
                    required
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bank Settlement */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-xs font-black text-slate-800 uppercase flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-emerald-600" /> Bank Payout Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Bank Name</label>
                <input
                  type="text"
                  required
                  value={form.bank_name}
                  onChange={(e) => setForm({ ...form, bank_name: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Account Number</label>
                <input
                  type="text"
                  required
                  value={form.bank_account_no}
                  onChange={(e) => setForm({ ...form, bank_account_no: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">IFSC Code</label>
                <input
                  type="text"
                  required
                  value={form.ifsc}
                  onChange={(e) => setForm({ ...form, ifsc: e.target.value.toUpperCase() })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Link
              href="/seller/profile"
              className="px-5 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-200 transition"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs shadow-md transition flex items-center gap-1.5"
            >
              {saving ? "Saving Changes..." : <><Save className="w-4 h-4" /> Save Profile Changes</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
