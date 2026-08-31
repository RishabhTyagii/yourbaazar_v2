"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, RotateCcw, CheckCircle2, AlertCircle,
  Truck, ShieldCheck, HelpCircle
} from "lucide-react";

export default function OrderReturnRequestPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const orderId = resolvedParams.id;
  const router = useRouter();

  const [reason, setReason] = useState("SIZE_FIT_ISSUE");
  const [comments, setComments] = useState("");
  const [refundMethod, setRefundMethod] = useState("ORIGINAL_PAYMENT");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => router.push("/orders"), 1500);
    }, 1000);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 py-4">
      <Link
        href="/orders"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to My Orders
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4 space-y-1">
          <span className="text-[10px] font-black text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full uppercase">
            7-DAY EASY RETURNS & EXCHANGE
          </span>
          <h1 className="text-xl font-black text-slate-900">Request Return for Order #{orderId}</h1>
          <p className="text-xs text-slate-500">Free doorstep reverse pickup will be scheduled automatically.</p>
        </div>

        {success ? (
          <div className="text-center py-6 space-y-3 animate-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-black text-slate-900">Return Request Initiated!</h2>
            <p className="text-xs text-slate-500">
              Return Reference #RET-{Math.floor(10000 + Math.random() * 90000)} generated. Our courier partner will pick up the package within 48 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-black text-slate-700 uppercase mb-1">Reason for Return / Exchange *</label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none"
              >
                <option value="SIZE_FIT_ISSUE">Size Mismatch / Too tight or loose</option>
                <option value="QUALITY_NOT_EXPECTED">Fabric / Build quality not as expected</option>
                <option value="DEFECTIVE_DAMAGED">Defective or damaged product received</option>
                <option value="WRONG_ITEM">Received different item than ordered</option>
                <option value="OTHER">Other reason</option>
              </select>
            </div>

            <div>
              <label className="block font-black text-slate-700 uppercase mb-1">Additional Details (Optional)</label>
              <textarea
                rows={3}
                placeholder="Explain the issue in detail..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none resize-none"
              />
            </div>

            <div>
              <label className="block font-black text-slate-700 uppercase mb-1">Refund Preference *</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRefundMethod("ORIGINAL_PAYMENT")}
                  className={`p-3 rounded-xl border text-left transition ${
                    refundMethod === "ORIGINAL_PAYMENT"
                      ? "border-blue-600 bg-blue-50/50 text-blue-900 font-bold"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  }`}
                >
                  <p className="font-bold">Original Source</p>
                  <p className="text-[10px] text-slate-400 font-normal">Direct back to bank/card (3-5 days)</p>
                </button>

                <button
                  type="button"
                  onClick={() => setRefundMethod("YOURBAAZAR_WALLET")}
                  className={`p-3 rounded-xl border text-left transition ${
                    refundMethod === "YOURBAAZAR_WALLET"
                      ? "border-blue-600 bg-blue-50/50 text-blue-900 font-bold"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  }`}
                >
                  <p className="font-bold">YourBaazar Wallet</p>
                  <p className="text-[10px] text-emerald-600 font-normal">Instant 1-min refund credit</p>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-extrabold rounded-xl shadow-lg shadow-rose-500/20 text-xs transition flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-70"
            >
              {loading ? "Scheduling Pickup..." : <><RotateCcw className="w-4 h-4" /> Confirm Return & Schedule Pickup</>}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
