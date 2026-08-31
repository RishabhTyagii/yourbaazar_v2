"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Landmark, CheckCircle2, Clock, DollarSign, Plus, XCircle, ShieldCheck, ArrowRight, FileText
} from "lucide-react";

interface SellerAccount {
  id: number;
  username: string;
  business_name: string;
  bank_account_name: string;
  bank_account_no: string;
  upi_id: string;
  available_balance: number;
}

interface WithdrawalTicket {
  id: string;
  sellerId: number;
  amount: number;
  requested_at: string;
  account_holder_name: string;
  bank_account_no: string;
  upi_id: string;
  status: "requested" | "completed" | "rejected";
  txn_id?: string;
  remark?: string;
}

export default function AdminTransactionsPage() {
  const SELLERS: SellerAccount[] = [
    {
      id: 101,
      username: "royalseller",
      business_name: "Royal Heritage Textiles",
      bank_account_name: "Royal Heritage Textiles",
      bank_account_no: "987654321012",
      upi_id: "royalheritage@okhdfcbank",
      available_balance: 42000,
    },
    {
      id: 102,
      username: "karan_kicks",
      business_name: "Kicks Vault Streetwear",
      bank_account_name: "Karan Malhotra",
      bank_account_no: "002105009941",
      upi_id: "kicksvault@icici",
      available_balance: 18500,
    },
    {
      id: 103,
      username: "rde",
      business_name: "yourbaazar",
      bank_account_name: "Urban Vibe Apparels",
      bank_account_no: "987654321098",
      upi_id: "urbanvibe@okhdfcbank",
      available_balance: 48500,
    },
  ];

  const [selectedSellerId, setSelectedSellerId] = useState<number>(103);

  // Default tickets
  const defaultPending: WithdrawalTicket[] = [
    {
      id: "WR-101",
      sellerId: 103,
      amount: 25000,
      requested_at: "30 Aug 2026, 12:40 PM",
      account_holder_name: "Urban Vibe Apparels",
      bank_account_no: "987654321098",
      upi_id: "urbanvibe@okhdfcbank",
      status: "requested",
    },
  ];

  const defaultHistory: WithdrawalTicket[] = [
    {
      id: "WR-099",
      sellerId: 103,
      amount: 45000,
      requested_at: "25 Aug 2026, 11:00 AM",
      account_holder_name: "Urban Vibe Apparels",
      bank_account_no: "987654321098",
      upi_id: "urbanvibe@okhdfcbank",
      status: "completed",
      txn_id: "BANK-IMPS-89240192",
      remark: "Settled via HDFC NetBanking IMPS",
    },
  ];

  const [pendingRequests, setPendingRequests] = useState<WithdrawalTicket[]>(defaultPending);
  const [withdrawalHistory, setWithdrawalHistory] = useState<WithdrawalTicket[]>(defaultHistory);

  // Load from localStorage on mount so state persists across page refresh
  useEffect(() => {
    try {
      const savedPending = localStorage.getItem("ybz_admin_pending_withdrawals");
      const savedHistory = localStorage.getItem("ybz_admin_history_withdrawals");
      if (savedPending) setPendingRequests(JSON.parse(savedPending));
      if (savedHistory) setWithdrawalHistory(JSON.parse(savedHistory));
    } catch (e) {
      console.error("Failed to load withdrawal state", e);
    }
  }, []);

  // Save changes to localStorage
  const saveWithdrawalState = (newPending: WithdrawalTicket[], newHistory: WithdrawalTicket[]) => {
    setPendingRequests(newPending);
    setWithdrawalHistory(newHistory);
    try {
      localStorage.setItem("ybz_admin_pending_withdrawals", JSON.stringify(newPending));
      localStorage.setItem("ybz_admin_history_withdrawals", JSON.stringify(newHistory));
    } catch (e) {
      console.error("Failed to save withdrawal state", e);
    }
  };

  // State for Approval / Rejection Modal
  const [activeModalItem, setActiveModalItem] = useState<{ req: WithdrawalTicket; action: "approve" | "reject" } | null>(null);
  const [txnId, setTxnId] = useState("");
  const [remark, setRemark] = useState("");

  const handleOpenActionModal = (req: WithdrawalTicket, action: "approve" | "reject") => {
    setActiveModalItem({ req, action });
    setTxnId(action === "approve" ? `UTR-${Math.floor(10000000 + Math.random() * 90000000)}` : "");
    setRemark(action === "approve" ? "IMPS Transfer Settled Successfully" : "Bank Details mismatch or insufficient documents");
  };

  const handleConfirmAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalItem) return;

    const { req, action } = activeModalItem;
    const updatedPending = pendingRequests.filter((r) => r.id !== req.id);
    const historyItem: WithdrawalTicket = {
      ...req,
      status: action === "approve" ? "completed" : "rejected",
      txn_id: txnId.trim() || undefined,
      remark: remark.trim() || undefined,
    };

    const updatedHistory = [historyItem, ...withdrawalHistory];
    saveWithdrawalState(updatedPending, updatedHistory);

    setActiveModalItem(null);
    setTxnId("");
    setRemark("");
  };

  const [transactions, setTransactions] = useState([
    {
      id: "TXN-1",
      sellerId: 103,
      created_at: "30 Aug 2026, 02:30 PM",
      txn_type: "credit",
      amount: 2124,
      source: "Order #YB-89240 Payout Delivered",
    },
  ]);

  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [adjustAmt, setAdjustAmt] = useState("");
  const [adjustType, setAdjustType] = useState<"credit" | "debit">("credit");
  const [adjustSource, setAdjustSource] = useState("");

  const selectedSeller = SELLERS.find((s) => s.id === selectedSellerId) || SELLERS[0];

  const handleAddManualTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(adjustAmt);
    if (!val) return;

    setTransactions((prev) => [
      {
        id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
        sellerId: selectedSellerId,
        created_at: "Just now",
        txn_type: adjustType,
        amount: val,
        source: adjustSource || `Manual Admin Adjustment`,
      },
      ...prev,
    ]);

    setShowAdjustModal(false);
    setAdjustAmt("");
    setAdjustSource("");
  };

  const sellerPending = pendingRequests.filter((r) => r.sellerId === selectedSellerId);
  const sellerHistory = withdrawalHistory.filter((r) => r.sellerId === selectedSellerId);
  const sellerTxns = transactions.filter((t) => t.sellerId === selectedSellerId);

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-4">
      {/* Top Header with Django Admin Panel Button */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black text-amber-300 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider inline-block">
            Financial Ledger &amp; Payout Hub
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-1">Admin Wallet &amp; Seller Withdrawals</h1>
          <p className="text-slate-300 text-xs mt-0.5">Approve withdrawal tickets with UTR Transaction IDs &amp; Remarks.</p>
        </div>

        {/* Prominent Django Admin Panel Button */}
        <div className="flex items-center gap-3">
          <a
            href="http://localhost:8000/admin"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-2xl shadow-lg transition flex items-center gap-2 border border-emerald-400/40"
          >
            <ShieldCheck className="w-4 h-4 text-amber-300" /> Open Django Admin Panel
          </a>
        </div>
      </div>

      {/* Top Seller Select Bar (Screenshot 4 Match) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center gap-3">
          <label htmlFor="sellerSelect" className="font-bold text-xs text-slate-700">
            Select Seller:
          </label>
          <select
            id="sellerSelect"
            value={selectedSellerId}
            onChange={(e) => setSelectedSellerId(Number(e.target.value))}
            className="px-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none"
          >
            {SELLERS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.username} - {s.business_name}
              </option>
            ))}
          </select>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <h2 className="text-sm sm:text-base font-extrabold text-blue-600">
            Wallet &amp; Transactions for: {selectedSeller.username}-&gt;{selectedSeller.business_name} - | - business_name-&gt;{selectedSeller.business_name}
          </h2>
        </div>
      </div>

      {/* 1. Pending Withdrawal Requests (with Transaction ID & Remark Prompt) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="border-b-2 border-blue-600 pb-2">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" /> Pending Withdrawal Requests
          </h3>
        </div>

        {sellerPending.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 italic font-medium">No pending withdrawal requests for this seller.</p>
        ) : (
          <div className="space-y-4">
            {sellerPending.map((req) => (
              <div
                key={req.id}
                className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-900 text-sm">₹{req.amount.toLocaleString()}</span>
                    <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px] font-bold">
                      Requested: {req.requested_at}
                    </span>
                  </div>
                  <p>
                    Account Holder: <strong>{req.account_holder_name}</strong> | A/C No: <strong>{req.bank_account_no}</strong>
                  </p>
                  <p className="text-slate-500">UPI ID: {req.upi_id}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenActionModal(req, "reject")}
                    className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl transition"
                  >
                    Reject Request
                  </button>
                  <button
                    onClick={() => handleOpenActionModal(req, "approve")}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Approve &amp; Enter UTR / Remark
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Withdrawal History (Approved / Rejected Ledger with Transaction ID & Remark) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="border-b-2 border-blue-600 pb-2">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Landmark className="w-5 h-5 text-blue-600" /> Withdrawal History (Approved / Rejected)
          </h3>
        </div>

        {sellerHistory.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 italic font-medium">No past withdrawal history recorded.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                <tr>
                  <th className="p-3">Ticket ID</th>
                  <th className="p-3">Requested At</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Transaction ID / UTR</th>
                  <th className="p-3">Remark / Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {sellerHistory.map((h) => (
                  <tr key={h.id}>
                    <td className="p-3 font-mono font-bold">{h.id}</td>
                    <td className="p-3">{h.requested_at}</td>
                    <td className="p-3 font-black">₹{h.amount.toLocaleString()}</td>
                    <td className="p-3">
                      {h.status === "completed" ? (
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-black">
                          Approved / Settled
                        </span>
                      ) : (
                        <span className="bg-rose-100 text-rose-800 px-2 py-0.5 rounded text-[10px] font-black">
                          Rejected
                        </span>
                      )}
                    </td>
                    <td className="p-3 font-mono text-blue-600 font-bold">{h.txn_id || "N/A"}</td>
                    <td className="p-3 text-slate-600">{h.remark || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 3. Transactions Ledger & Manual Adjustment */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between border-b-2 border-blue-600 pb-2">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600" /> Transactions Ledger
          </h3>
          <button
            onClick={() => setShowAdjustModal(true)}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Credit/Debit Adjustment
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
              <tr>
                <th className="p-3">Txn ID</th>
                <th className="p-3">Date</th>
                <th className="p-3">Type</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Description / Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
              {sellerTxns.map((t) => (
                <tr key={t.id}>
                  <td className="p-3 font-mono font-bold">{t.id}</td>
                  <td className="p-3">{t.created_at}</td>
                  <td className="p-3 uppercase">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black ${
                        t.txn_type === "credit" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {t.txn_type}
                    </span>
                  </td>
                  <td className="p-3 font-black">₹{t.amount.toLocaleString()}</td>
                  <td className="p-3">{t.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL: Approve/Reject Withdrawal Ticket with UTR & Remark */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                {activeModalItem.action === "approve" ? "Approve Withdrawal & Enter UTR" : "Reject Withdrawal Request"}
              </h3>
              <button onClick={() => setActiveModalItem(null)} className="text-slate-400 hover:text-slate-700 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmAction} className="space-y-4">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-1">
                <p className="text-slate-500 font-bold">Ticket: {activeModalItem.req.id}</p>
                <p className="text-slate-900 font-black">Amount: ₹{activeModalItem.req.amount.toLocaleString()}</p>
                <p className="text-slate-600">A/C: {activeModalItem.req.bank_account_no} ({activeModalItem.req.account_holder_name})</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Transaction ID / UTR Reference *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UTR-99824102 or IMPS-89140"
                  value={txnId}
                  onChange={(e) => setTxnId(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admin Remark / Settlement Note *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. IMPS payout transferred via HDFC Corporate NetBanking"
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-600 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModalItem(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 text-white font-extrabold text-xs rounded-xl shadow transition ${
                    activeModalItem.action === "approve" ? "bg-emerald-600 hover:bg-emerald-700" : "bg-rose-600 hover:bg-rose-700"
                  }`}
                >
                  Confirm {activeModalItem.action === "approve" ? "Approval & Save UTR" : "Rejection"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Manual Adjustment */}
      {showAdjustModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-black text-slate-900 text-base">Add Credit / Debit Adjustment</h3>
              <button onClick={() => setShowAdjustModal(false)} className="text-slate-400 hover:text-slate-700 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleAddManualTransaction} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Adjustment Type</label>
                <select
                  value={adjustType}
                  onChange={(e) => setAdjustType(e.target.value as "credit" | "debit")}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                >
                  <option value="credit">Credit (+ Add Funds)</option>
                  <option value="debit">Debit (- Deduct Funds)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Amount (₹)</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 5000"
                  value={adjustAmt}
                  onChange={(e) => setAdjustAmt(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Reason / Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Promotional Bonus / Return Penalty adjustment"
                  value={adjustSource}
                  onChange={(e) => setAdjustSource(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAdjustModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow hover:bg-blue-700 transition"
                >
                  Save Adjustment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
