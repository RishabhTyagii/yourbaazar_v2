"use client";

import { use } from "react";
import { Printer, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function OrderInvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const orderId = resolvedParams.id;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-6">
      {/* Top Action Bar (hidden on print) */}
      <div className="flex items-center justify-between print:hidden bg-slate-900 text-white p-4 rounded-2xl shadow-sm">
        <Link href={`/seller/orders`} className="text-xs font-bold flex items-center gap-1 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Orders
        </Link>
        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow transition"
        >
          <Printer className="w-4 h-4" /> Print / Download PDF
        </button>
      </div>

      {/* Invoice Document Box */}
      <div className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-300 shadow-lg text-slate-900 space-y-8 font-sans">
        {/* Top Header */}
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-6">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900">TAX INVOICE</h1>
            <p className="text-xs text-slate-500 font-mono mt-0.5">ORIGINAL FOR RECIPIENT</p>
            <p className="text-xs font-bold text-slate-700 mt-2">Invoice No: INV-{orderId}</p>
            <p className="text-xs text-slate-500">Invoice Date: 30 August 2026</p>
          </div>

          <div className="text-right">
            <h2 className="text-xl font-black text-blue-600">YourBaazar</h2>
            <p className="text-xs text-slate-500">YourBaazar E-Commerce Pvt Ltd</p>
            <p className="text-xs text-slate-500">GSTIN: 09AAFCU8821B1Z3</p>
            <p className="text-xs text-slate-500">Sector 62, Noida, UP, India - 201301</p>
          </div>
        </div>

        {/* Sold By & Billed To Grid */}
        <div className="grid grid-cols-2 gap-8 text-xs">
          <div className="space-y-1">
            <span className="font-black uppercase text-slate-400 block mb-1">Sold By (Seller):</span>
            <p className="font-bold text-slate-900 text-sm">Urban Vibe Apparels</p>
            <p className="text-slate-600">Plot No. 42, Electronic City Phase 1</p>
            <p className="text-slate-600">Noida, Uttar Pradesh - 201301</p>
            <p className="font-mono text-slate-600">GSTIN: 07AAAAA0000A1Z5</p>
            <p className="font-mono text-slate-600">PAN: AAFCU8821B</p>
          </div>

          <div className="space-y-1">
            <span className="font-black uppercase text-slate-400 block mb-1">Billed & Shipped To:</span>
            <p className="font-bold text-slate-900 text-sm">Rishabh Tyagi</p>
            <p className="text-slate-600">B-402, Royal Palms Residency, Sector 62</p>
            <p className="text-slate-600">Noida, Uttar Pradesh - 201301</p>
            <p className="text-slate-600">Phone: +91 98765 43210</p>
            <p className="font-mono text-slate-600">Order ID: {orderId}</p>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-slate-300">
            <thead className="bg-slate-100 font-black uppercase text-[10px] text-slate-700 border-b border-slate-300">
              <tr>
                <th className="p-2.5 border-r border-slate-300">#</th>
                <th className="p-2.5 border-r border-slate-300">Description</th>
                <th className="p-2.5 border-r border-slate-300">HSN</th>
                <th className="p-2.5 border-r border-slate-300 text-center">Qty</th>
                <th className="p-2.5 border-r border-slate-300 text-right">Gross (₹)</th>
                <th className="p-2.5 border-r border-slate-300 text-right">Discount (₹)</th>
                <th className="p-2.5 border-r border-slate-300 text-right">GST (12%)</th>
                <th className="p-2.5 text-right">Total (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-2.5 border-r border-slate-300 font-mono">1</td>
                <td className="p-2.5 border-r border-slate-300">
                  <p className="font-bold text-slate-900">Vintage Distressed Heavy Denim Jacket</p>
                  <span className="text-[10px] text-slate-500">Color: Vintage Indigo | Size: L</span>
                </td>
                <td className="p-2.5 border-r border-slate-300 font-mono">6203</td>
                <td className="p-2.5 border-r border-slate-300 text-center font-bold">1</td>
                <td className="p-2.5 border-r border-slate-300 text-right font-mono">4,999.00</td>
                <td className="p-2.5 border-r border-slate-300 text-right font-mono text-rose-600">-3,000.00</td>
                <td className="p-2.5 border-r border-slate-300 text-right font-mono">214.18</td>
                <td className="p-2.5 text-right font-mono font-black">1,999.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end text-xs">
          <div className="w-64 space-y-1.5 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex justify-between">
              <span className="text-slate-600">Taxable Value:</span>
              <span className="font-mono font-bold">₹1,784.82</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">IGST (12%):</span>
              <span className="font-mono font-bold">₹214.18</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Shipping Freight:</span>
              <span className="font-mono font-bold text-emerald-600">₹0.00</span>
            </div>
            <div className="flex justify-between text-sm font-black pt-2 border-t border-slate-300 text-slate-900">
              <span>Grand Total:</span>
              <span className="font-mono">₹1,999.00</span>
            </div>
          </div>
        </div>

        {/* Declaration & Signature */}
        <div className="pt-6 border-t border-slate-200 flex justify-between items-end text-xs">
          <div className="space-y-1 max-w-sm">
            <p className="font-bold text-slate-800">Declaration:</p>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct. Computer generated invoice; no physical signature required.
            </p>
          </div>
          <div className="text-center space-y-1">
            <div className="w-32 h-10 border-b border-slate-400 flex items-center justify-center font-serif text-slate-400 italic">
              Urban Vibe Apparels
            </div>
            <p className="text-[10px] font-bold text-slate-500">Authorized Signatory</p>
          </div>
        </div>
      </div>
    </div>
  );
}
