"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search, ShieldCheck, CheckCircle2, Clock, AlertCircle,
  MessageSquare, ArrowRight, FileText, RotateCcw, HelpCircle, Phone
} from "lucide-react";

interface Ticket {
  id: string;
  orderId?: string;
  category: string;
  subject: string;
  createdAt: string;
  status: "IN_REVIEW" | "RESOLVED" | "PENDING";
  resolution?: string;
  estimatedTime: string;
}

function SupportTicketContent() {
  const searchParams = useSearchParams();
  const initialTicket = searchParams?.get("ticket") || "";

  const [queryInput, setQueryInput] = useState(initialTicket);
  const [activeTicket, setActiveTicket] = useState<Ticket | null>(null);
  const [searched, setSearched] = useState(false);

  const DEMO_TICKETS: Record<string, Ticket> = {
    "YB-TKT-104921": {
      id: "YB-TKT-104921",
      orderId: "YB-89241",
      category: "Order Status & Delivery",
      subject: "Expected delivery date inquiry for Denim Jacket",
      createdAt: "30 Aug 2026, 10:15 AM",
      status: "RESOLVED",
      resolution: "Shiprocket Express has confirmed package dispatch. Tracking AWB is SR-984210492. Delivery expected tomorrow by 7 PM.",
      estimatedTime: "Resolved in 14 mins",
    },
    "YB-TKT-295810": {
      id: "YB-TKT-295810",
      orderId: "YB-77412",
      category: "Return, Replacement & Refund",
      subject: "Size exchange requested from L to XL",
      createdAt: "29 Aug 2026, 03:40 PM",
      status: "IN_REVIEW",
      resolution: "Courier executive assigned for doorstep size pickup on 31 Aug.",
      estimatedTime: "Resolution expected within 4 hours",
    },
  };

  useEffect(() => {
    if (initialTicket) {
      handleSearch(initialTicket);
    }
  }, [initialTicket]);

  const handleSearch = (ticketCode?: string) => {
    const code = (ticketCode || queryInput).trim().toUpperCase();
    setSearched(true);
    if (DEMO_TICKETS[code]) {
      setActiveTicket(DEMO_TICKETS[code]);
    } else if (code.startsWith("YB-TKT-")) {
      // Dynamic newly generated ticket representation
      setActiveTicket({
        id: code,
        category: "Customer Service Inquiry",
        subject: "General query submitted via Contact Helpdesk",
        createdAt: "Just now",
        status: "PENDING",
        resolution: "Your request is currently queued with priority support. An executive will review it within 30 minutes.",
        estimatedTime: "Under review (Est: 30 mins)",
      });
    } else {
      setActiveTicket(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 p-8 sm:p-12 rounded-3xl text-white shadow-2xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-[10px] font-black text-amber-300 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            ⚡ Real-Time Resolution Hub
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">Support Ticket & Query Tracker</h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Track live resolution progress of your queries, return requests, or replacement tickets.
          </p>
        </div>
      </div>

      {/* Ticket Lookup Box */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="max-w-xl mx-auto text-center space-y-2">
          <h2 className="text-lg font-black text-slate-900">Enter Your Support Ticket or Order ID</h2>
          <p className="text-xs text-slate-500">Search with your Ticket ID (e.g. YB-TKT-104921) to view status.</p>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); handleSearch(); }}
          className="max-w-xl mx-auto flex gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              placeholder="e.g. YB-TKT-104921"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm font-bold uppercase focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl text-xs shadow-md transition"
          >
            Check Status
          </button>
        </form>

        {/* Quick Sample IDs */}
        <div className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-2 flex-wrap">
          <span>Try Demo IDs:</span>
          <button onClick={() => { setQueryInput("YB-TKT-104921"); handleSearch("YB-TKT-104921"); }} className="font-mono text-blue-600 font-bold hover:underline">
            YB-TKT-104921 (Resolved)
          </button>
          <span>•</span>
          <button onClick={() => { setQueryInput("YB-TKT-295810"); handleSearch("YB-TKT-295810"); }} className="font-mono text-blue-600 font-bold hover:underline">
            YB-TKT-295810 (In Review)
          </button>
        </div>
      </div>

      {/* Ticket Details Display */}
      {searched && (
        activeTicket ? (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6 animate-in zoom-in-95">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Ticket Reference</span>
                <h3 className="text-xl font-black text-slate-900 font-mono">{activeTicket.id}</h3>
              </div>

              <div>
                {activeTicket.status === "RESOLVED" && (
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <CheckCircle2 className="w-4 h-4" /> Issue Resolved
                  </span>
                )}
                {activeTicket.status === "IN_REVIEW" && (
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <Clock className="w-4 h-4 animate-spin" /> In Progress / Executive Reviewing
                  </span>
                )}
                {activeTicket.status === "PENDING" && (
                  <span className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-black px-3.5 py-1.5 rounded-full">
                    <Clock className="w-4 h-4" /> Ticket Queued
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div>
                <span className="text-slate-400 font-bold uppercase block mb-0.5">Category</span>
                <span className="font-bold text-slate-800">{activeTicket.category}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block mb-0.5">Submitted On</span>
                <span className="font-bold text-slate-800">{activeTicket.createdAt}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block mb-0.5">Estimated Turnaround</span>
                <span className="font-bold text-slate-800">{activeTicket.estimatedTime}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-black text-slate-900 uppercase">Subject / Complaint</h4>
              <p className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200 font-medium">
                {activeTicket.subject}
              </p>
            </div>

            {activeTicket.resolution && (
              <div className="space-y-2">
                <h4 className="text-xs font-black text-emerald-900 uppercase flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Support Team Resolution Update
                </h4>
                <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs text-emerald-900 font-medium leading-relaxed">
                  {activeTicket.resolution}
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
              <Link href="/contact" className="text-blue-600 font-bold hover:underline">
                ← Submit another query
              </Link>
              {activeTicket.orderId && (
                <Link
                  href={`/orders/${activeTicket.orderId}/track`}
                  className="px-4 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition flex items-center gap-1.5"
                >
                  View Order #{activeTicket.orderId} Tracking <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-8 text-center space-y-3">
            <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
            <h3 className="text-base font-black text-slate-900">No Support Ticket Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              We couldn't find any ticket with reference code <strong>"{queryInput}"</strong>. Please check the spelling or submit a new inquiry.
            </p>
            <Link href="/contact" className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow">
              Submit New Query
            </Link>
          </div>
        )
      )}

      {/* Quick Self-Serve Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/orders"
          className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-2 group"
        >
          <div className="p-2.5 w-fit rounded-xl bg-blue-50 text-blue-600 group-hover:scale-110 transition">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900">My Orders & Invoices</h3>
          <p className="text-xs text-slate-500">Download GST tax invoices and view purchase history.</p>
        </Link>

        <Link
          href="/orders"
          className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-2 group"
        >
          <div className="p-2.5 w-fit rounded-xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition">
            <RotateCcw className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900">Easy Returns & Exchanges</h3>
          <p className="text-xs text-slate-500">Request doorstep size exchange or instant wallet refund.</p>
        </Link>

        <Link
          href="/contact"
          className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition space-y-2 group"
        >
          <div className="p-2.5 w-fit rounded-xl bg-purple-50 text-purple-600 group-hover:scale-110 transition">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900">24x7 Help Desk</h3>
          <p className="text-xs text-slate-500">Direct phone, WhatsApp and email support channels.</p>
        </Link>
      </div>
    </div>
  );
}

export default function SupportTicketPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-xs text-slate-500 font-bold">Loading support tracker...</div>}>
      <SupportTicketContent />
    </Suspense>
  );
}
