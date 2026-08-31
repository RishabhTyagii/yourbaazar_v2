"use client";

import { useState } from "react";
import {
  MessageSquare, CheckCircle2, Clock, Mail, Phone,
  Search, Filter, Send, AlertCircle
} from "lucide-react";

interface QueryItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  orderId?: string;
  category: string;
  message: string;
  createdAt: string;
  status: "PENDING" | "RESOLVED";
  replyNote?: string;
}

export default function AdminContactQueriesPage() {
  const [queries, setQueries] = useState<QueryItem[]>([
    {
      id: "YB-TKT-104921",
      name: "Rishabh Tyagi",
      email: "rishabh@example.com",
      phone: "+91 98765 43210",
      orderId: "YB-89241",
      category: "Order Status & Delivery",
      message: "Can you confirm when Shiprocket will dispatch the Vintage Denim Jacket?",
      createdAt: "30 Aug 2026, 10:15 AM",
      status: "RESOLVED",
      replyNote: "Courier executive has picked up the package. AWB is SR-984210492.",
    },
    {
      id: "YB-TKT-295810",
      name: "Pooja Sharma",
      email: "pooja@example.com",
      phone: "+91 98112 33445",
      orderId: "YB-77412",
      category: "Return, Replacement & Refund",
      message: "Size L was slightly tight. I want to exchange it for XL with doorstep pickup.",
      createdAt: "29 Aug 2026, 03:40 PM",
      status: "PENDING",
    },
    {
      id: "YB-TKT-310499",
      name: "Deepak Rawat",
      email: "deepak@urbantextiles.com",
      phone: "+91 97120 44556",
      category: "Seller & Merchant Onboarding",
      message: "I submitted my GST documents yesterday. Please expedite merchant verification.",
      createdAt: "29 Aug 2026, 01:20 PM",
      status: "PENDING",
    },
  ]);

  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [search, setSearch] = useState("");

  const handleSendReply = (id: string) => {
    if (!replyText.trim()) return;

    setQueries((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, status: "RESOLVED", replyNote: replyText } : q
      )
    );

    setActiveReplyId(null);
    setReplyText("");
  };

  const filtered = queries.filter((q) =>
    q.id.toLowerCase().includes(search.toLowerCase()) ||
    q.name.toLowerCase().includes(search.toLowerCase()) ||
    q.email.toLowerCase().includes(search.toLowerCase()) ||
    q.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-amber-300 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5" /> Customer & Merchant Helpdesk
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Support Queries & Ticket Management</h1>
          <p className="text-purple-200 text-xs">
            Review submitted inquiries from buyers & sellers, send resolution updates, and track open tickets.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur px-5 py-3 rounded-2xl border border-white/20 text-center">
          <span className="text-[10px] uppercase font-bold text-amber-300">Pending Tickets</span>
          <p className="text-2xl sm:text-3xl font-black text-white font-mono">
            {queries.filter((q) => q.status === "PENDING").length}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Ticket ID, Name, Email, Category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Queries List */}
      <div className="space-y-4">
        {filtered.map((q) => (
          <div
            key={q.id}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm text-slate-900">{q.id}</span>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full uppercase">
                    {q.category}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  From <strong>{q.name}</strong> ({q.email} • {q.phone}) • {q.createdAt}
                </p>
              </div>

              <div>
                {q.status === "RESOLVED" ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 font-black text-xs px-3 py-1 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" /> RESOLVED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 font-black text-xs px-3 py-1 rounded-full border border-amber-200">
                    <Clock className="w-3.5 h-3.5" /> OPEN TICKET
                  </span>
                )}
              </div>
            </div>

            {/* Message Body */}
            <div className="space-y-1 text-xs">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Customer Message:</span>
              <p className="text-slate-800 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 font-medium leading-relaxed">
                {q.message}
              </p>
            </div>

            {/* Resolution Note if resolved */}
            {q.replyNote && (
              <div className="space-y-1 text-xs">
                <span className="text-emerald-700 font-bold uppercase text-[10px]">Admin Resolution:</span>
                <p className="text-emerald-900 bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200 font-medium">
                  {q.replyNote}
                </p>
              </div>
            )}

            {/* Reply Action Form */}
            {q.status === "PENDING" && (
              <div>
                {activeReplyId === q.id ? (
                  <div className="space-y-2 pt-2 border-t border-slate-100 animate-in fade-in text-xs">
                    <textarea
                      rows={2}
                      placeholder="Type resolution update to send to customer via Email/SMS..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none resize-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveReplyId(null)}
                        className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSendReply(q.id)}
                        className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" /> Send Resolution & Close
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => { setActiveReplyId(q.id); setReplyText(""); }}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow flex items-center gap-1.5 transition"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Resolve & Reply
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
