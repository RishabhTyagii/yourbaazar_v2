"use client";

import { useState } from "react";
import {
  TrendingUp, DollarSign, ShoppingCart, Percent,
  ArrowUpRight, ArrowDownRight, Calendar, Layers
} from "lucide-react";

export default function SellerProfitReportsPage() {
  const [selectedMonth, setSelectedMonth] = useState("August 2026");

  const STATS = [
    { title: "Gross Marketplace Sales", value: "₹2,48,900", change: "+18.4%", isPositive: true },
    { title: "Net Merchant Profit", value: "₹2,11,565", change: "+16.2%", isPositive: true },
    { title: "Platform Commission (5%)", value: "₹12,445", change: "Standard", isPositive: true },
    { title: "Total Shipped Units", value: "142", change: "+24 units", isPositive: true },
  ];

  const PRODUCT_PROFITS = [
    { name: "Vintage Distressed Heavy Denim Jacket", unitsSold: 42, revenue: 83958, cost: 46200, netProfit: 37758, margin: "45%" },
    { name: "Royal Banarasi Silk Zari Saree", unitsSold: 38, revenue: 110162, cost: 57000, netProfit: 53162, margin: "48%" },
    { name: "Air Retro High Streetwear Sneakers", unitsSold: 28, revenue: 69972, cost: 39200, netProfit: 30772, margin: "44%" },
    { name: "20-Bar Italian Barista Espresso Machine", unitsSold: 14, revenue: 97986, cost: 56000, netProfit: 41986, margin: "43%" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" /> Sales & Profit Margin Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Detailed breakdown of gross revenue, procurement costs, and net margin payouts.
          </p>
        </div>

        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
        >
          <option>August 2026</option>
          <option>July 2026</option>
          <option>June 2026</option>
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">{s.title}</span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-slate-900 font-mono">{s.value}</span>
              <span className={`text-xs font-bold flex items-center ${s.isPositive ? "text-emerald-600" : "text-rose-600"}`}>
                <ArrowUpRight className="w-3.5 h-3.5" /> {s.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Product-wise Profit Breakdown */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-black text-slate-900">Product-wise Net Profit Breakdown</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-3">Product Name</th>
                <th className="p-3">Units Sold</th>
                <th className="p-3">Gross Revenue (₹)</th>
                <th className="p-3">Procurement Cost (₹)</th>
                <th className="p-3">Net Profit (₹)</th>
                <th className="p-3">Profit Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {PRODUCT_PROFITS.map((p, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition">
                  <td className="p-3 font-bold text-slate-900">{p.name}</td>
                  <td className="p-3">{p.unitsSold} units</td>
                  <td className="p-3 font-mono">₹{p.revenue.toLocaleString()}</td>
                  <td className="p-3 font-mono text-slate-500">₹{p.cost.toLocaleString()}</td>
                  <td className="p-3 font-mono font-black text-emerald-600">₹{p.netProfit.toLocaleString()}</td>
                  <td className="p-3">
                    <span className="bg-emerald-50 text-emerald-700 font-black px-2 py-0.5 rounded text-[10px]">
                      {p.margin}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
