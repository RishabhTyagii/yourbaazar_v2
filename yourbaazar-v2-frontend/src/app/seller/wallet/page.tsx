"use client";

import { useState } from "react";
import {
  Wallet, ArrowUpRight, ArrowDownLeft, Clock, CheckCircle2,
  Landmark, DollarSign, ShieldCheck, AlertCircle, RefreshCcw
} from "lucide-react";

export default function SellerWalletPage() {
  const [balance, setBalance] = useState({
    available: 48500,
    escrow: 14200,
    totalWithdrawn: 185000,
  });

  const [withdrawModal, setWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [payoutRequested, setPayoutRequested] = useState(false);

  const [transactions, setTransactions] = useState([
    {
      id: "TXN-88214",
      title: "Order Payout: #YB-89240 Delivered",
      date: "30 Aug 2026, 02:30 PM",
      amount: 2124,
      type: "CREDIT",
      status: "COMPLETED",
    },
    {
      id: "TXN-88190",
      title: "Weekly Payout to HDFC Bank ****1234",
      date: "25 Aug 2026, 11:00 AM",
      amount: -45000,
      type: "DEBIT",
      status: "COMPLETED",
    },
    {
      id: "TXN-88155",
      title: "Order Payout: #YB-89199 Delivered",
      date: "24 Aug 2026, 04:15 PM",
      amount: 4250,
      type: "CREDIT",
      status: "COMPLETED",
    },
    {
      id: "TXN-88110",
      title: "Escrow Hold: Order #YB-89241 In-Transit",
      date: "30 Aug 2026, 09:35 AM",
      amount: 1999,
      type: "ESCROW",
      status: "PENDING_DELIVERY",
    },
  ]);

  const handleRequestPayout = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(withdrawAmount);
    if (!amt || amt > balance.available || amt < 1000) return;

    setBalance((prev) => ({
      ...prev,
      available: prev.available - amt,
      totalWithdrawn: prev.totalWithdrawn + amt,
    }));

    setTransactions((prev) => [
      {
        id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
        title: "Bank Withdrawal Transfer Request",
        date: "Just now",
        amount: -amt,
        type: "DEBIT",
        status: "COMPLETED",
      },
      ...prev,
    ]);

    setPayoutRequested(true);
    setTimeout(() => {
      setPayoutRequested(false);
      setWithdrawModal(false);
      setWithdrawAmount("");
    }, 1800);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">Seller Wallet & Settlement Payouts</h1>
          <p className="text-xs text-slate-500 mt-0.5">Track your net earnings, escrow funds, and request instant bank payouts.</p>
        </div>

        <button
          onClick={() => setWithdrawModal(true)}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs shadow-lg shadow-emerald-500/20 transition flex items-center gap-1.5"
        >
          <Landmark className="w-4 h-4" /> Request Bank Withdrawal
        </button>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white p-6 rounded-3xl shadow-xl space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
          <span className="text-[10px] font-black text-emerald-400 bg-white/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Available For Payout
          </span>
          <p className="text-3xl sm:text-4xl font-black text-white font-mono">
            ₹{balance.available.toLocaleString()}
          </p>
          <p className="text-xs text-slate-300">Ready to transfer to registered bank account.</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
          <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            In Transit / Escrow Hold
          </span>
          <p className="text-3xl sm:text-4xl font-black text-slate-900 font-mono">
            ₹{balance.escrow.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500">Auto-released once customers receive delivery.</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
          <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Lifetime Settled
          </span>
          <p className="text-3xl sm:text-4xl font-black text-slate-900 font-mono">
            ₹{balance.totalWithdrawn.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500">Total revenue disbursed to your bank.</p>
        </div>
      </div>

      {/* Transaction History Ledger */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-600" /> Recent Payout Transactions
        </h2>

        <div className="divide-y divide-slate-100 font-medium text-xs">
          {transactions.map((t) => (
            <div key={t.id} className="py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    t.type === "CREDIT"
                      ? "bg-emerald-50 text-emerald-600"
                      : t.type === "DEBIT"
                      ? "bg-blue-50 text-blue-600"
                      : "bg-amber-50 text-amber-600"
                  }`}
                >
                  {t.type === "CREDIT" ? (
                    <ArrowDownLeft className="w-4 h-4" />
                  ) : t.type === "DEBIT" ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <Clock className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{t.title}</p>
                  <span className="text-[10px] text-slate-400 font-mono">{t.id} • {t.date}</span>
                </div>
              </div>

              <div className="text-right">
                <span
                  className={`text-sm font-black font-mono block ${
                    t.amount > 0 ? "text-emerald-600" : "text-slate-900"
                  }`}
                >
                  {t.amount > 0 ? `+₹${t.amount}` : `-₹${Math.abs(t.amount)}`}
                </span>
                <span className="text-[9px] font-black uppercase text-slate-400">{t.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Withdrawal Request Modal */}
      {withdrawModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900">Request Bank Transfer</h3>
              <button onClick={() => setWithdrawModal(false)} className="text-slate-400 hover:text-slate-700 font-bold">
                ✕
              </button>
            </div>

            {payoutRequested ? (
              <div className="text-center py-6 space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-black text-base text-slate-900">Payout Request Submitted!</h4>
                <p className="text-xs text-slate-500">
                  ₹{Number(withdrawAmount).toLocaleString()} is being processed via IMPS/NEFT to HDFC Bank ****1234.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRequestPayout} className="space-y-4 text-xs">
                <div>
                  <label className="block font-black text-slate-700 uppercase mb-1">
                    Enter Amount to Withdraw (Max: ₹{balance.available.toLocaleString()})
                  </label>
                  <input
                    type="number"
                    required
                    min={1000}
                    max={balance.available}
                    placeholder="Min. ₹1,000"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-base font-bold focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-[11px] text-slate-600">
                  <p><strong>Transfer Destination:</strong> HDFC Bank (A/C: ****1234)</p>
                  <p><strong>IFSC:</strong> HDFC0001234 | <strong>Account Holder:</strong> Urban Vibe Apparels</p>
                  <p className="text-emerald-700 font-bold">⚡ Zero transfer fee for verified merchants.</p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setWithdrawModal(false)}
                    className="flex-1 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl shadow-lg"
                  >
                    Confirm Payout
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
