"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Landmark, ArrowLeft, CheckCircle2, DollarSign,
  AlertCircle, ShieldCheck, Clock
} from "lucide-react";

export default function RaiseWithdrawalTicketPage() {
  const router = useRouter();

  const [availableBalance] = useState(48500);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(amount);
    if (!val || val < 1000 || val > availableBalance) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => router.push("/seller/wallet"), 1500);
    }, 1000);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 py-4">
      <Link
        href="/seller/wallet"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to My Wallet
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4 space-y-1">
          <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase">
            INSTANT IMPS / NEFT SETTLEMENT
          </span>
          <h1 className="text-xl font-black text-slate-900">Raise Withdrawal Ticket</h1>
          <p className="text-xs text-slate-500">Request payout disbursal to your verified bank account.</p>
        </div>

        {success ? (
          <div className="text-center py-6 space-y-3 animate-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-black text-slate-900">Withdrawal Request Submitted!</h2>
            <p className="text-xs text-slate-500">
              Ticket #WT-{Math.floor(10000 + Math.random() * 90000)} generated. Payout will be disbursed within 24 business hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Available Balance</span>
              <p className="text-2xl font-black text-slate-900 font-mono">₹{availableBalance.toLocaleString()}</p>
            </div>

            <div>
              <label className="block font-black text-slate-700 uppercase mb-1">
                Withdrawal Amount (₹) *
              </label>
              <input
                type="number"
                required
                min={1000}
                max={availableBalance}
                placeholder="Min. ₹1,000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-base font-bold focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black text-slate-700 uppercase mb-1">
                Remarks / Settlement Note (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Weekly inventory payout"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none"
              />
            </div>

            <div className="p-3 bg-blue-50/60 border border-blue-100 rounded-xl text-[11px] text-blue-900 space-y-0.5">
              <p><strong>Transfer to:</strong> HDFC Bank (A/C: ****1234)</p>
              <p><strong>Account Holder:</strong> Urban Vibe Apparels | <strong>IFSC:</strong> HDFC0001234</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-lg shadow-emerald-500/20 text-xs transition flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-70"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Landmark className="w-4 h-4" /> Submit Withdrawal Ticket
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
