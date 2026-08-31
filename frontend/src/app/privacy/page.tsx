"use client";

import Link from "next/link";
import { ShieldCheck, Lock, CheckCircle2, AlertTriangle, ArrowRight, Mail, Phone } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      {/* Header Banner */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-rose-600 text-xs font-black uppercase tracking-wider bg-rose-50 px-3 py-1 rounded-full w-fit">
          <Lock className="w-3.5 h-3.5" /> Your Privacy &amp; Shopping Protection
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900">
          YourBaazar Privacy Policy &amp; Return Guidelines
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm font-medium">
          At YourBaazar, we safeguard your data and ensure fair shopping policies
        </p>

        {/* Trust Badges */}
        <div className="flex flex-wrap gap-3 pt-2">
          {[
            "PCI-DSS Secure Payments",
            "Strict No Data Selling Policy",
            "Razorpay Encrypted Checkout",
          ].map((badge, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {badge}
            </div>
          ))}
        </div>
      </section>

      {/* What We Collect & Use */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">What We Collect</h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
          Only what's needed to make your shopping experience buttery smooth:
        </p>
        <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium list-disc list-inside">
          <li><strong>Basic Info</strong> (Name, Email, Phone) → To deliver your orders</li>
          <li><strong>Address</strong> → So your goodies reach the right door 🚪</li>
          <li><strong>Payment Tokens</strong> → Processed securely via Razorpay</li>
          <li><strong>Cookies</strong> → To remember your cart (who likes typing twice?)</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3 pt-4">How We Use Your Data</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left border-collapse rounded-2xl overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-rose-600 text-white font-bold">
                <th className="p-3.5">Data Type</th>
                <th className="p-3.5">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-slate-50 text-slate-700 font-medium">
              <tr>
                <td className="p-3.5 font-bold">Email/Phone</td>
                <td className="p-3.5">Order updates &amp; shipping tracking</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold">Address</td>
                <td className="p-3.5">Lightning-fast delivery via Delhivery/Shiprocket</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold">Payment Info</td>
                <td className="p-3.5">Secure checkout via Razorpay (we never see your full card number)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold">Cookies</td>
                <td className="p-3.5">Personalized recommendations (because you deserve the best)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Return & Refund Policy (Strict Guidelines) */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">Return &amp; Refund Policy (Strict Guidelines)</h2>

        <div className="bg-rose-50 border-l-4 border-rose-600 p-4 rounded-r-2xl space-y-1 text-xs sm:text-sm">
          <strong className="text-rose-700 flex items-center gap-1 font-black">
            <AlertTriangle className="w-4 h-4" /> IMPORTANT:
          </strong>
          <p className="text-rose-900 font-medium">
            Returns/refunds for wrong or defective products are ONLY accepted when you provide unboxing video evidence showing the product issue clearly.
          </p>
        </div>

        <div className="space-y-4 pt-2">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900">1. Video Evidence Mandatory</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              To process any return for wrong/defective items, you must provide a continuous, unedited video showing:
            </p>
            <ul className="list-disc list-inside text-xs text-slate-700 font-medium space-y-1">
              <li>The sealed package before opening</li>
              <li>The unboxing process from start to finish</li>
              <li>Clear visibility of the product defect/wrong item</li>
              <li>All original packaging and labels</li>
            </ul>
            <p className="text-xs text-slate-500 font-bold">Videos must be submitted within 24 hours of delivery.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900">2. Eligibility Conditions</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">We accept returns ONLY when:</p>
            <ul className="list-disc list-inside text-xs text-slate-700 font-medium space-y-1">
              <li>Product is defective (with video proof)</li>
              <li>Wrong item received (with video proof)</li>
              <li>Package is tampered/damaged (with video proof)</li>
            </ul>
            <p className="text-xs text-slate-500 font-bold">No returns accepted for buyer's remorse or size/color preference changes.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900">3. Non-Returnable Items</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">These can't be returned under any circumstances:</p>
            <ul className="list-disc list-inside text-xs text-slate-700 font-medium space-y-1">
              <li>Personal care items (earrings, cosmetics, etc.)</li>
              <li>Digital products/downloads</li>
              <li>Gift cards/vouchers</li>
              <li>Customized/personalized items</li>
            </ul>
          </div>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-2xl text-xs sm:text-sm text-amber-900 font-medium">
          <strong>Note:</strong> Any return request without proper video evidence will be automatically rejected. This policy helps protect both customers and our business from fraudulent claims.
        </div>
      </section>

      {/* Support & Contact Details */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-4">
        <h2 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-3">Need Help?</h2>
        <p className="text-xs sm:text-sm text-slate-600 font-medium">Contact our Grievance Officer for privacy or return issues:</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
            <p className="font-black text-slate-900">YourBaazar Support Team</p>
            <p className="text-slate-600 flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-blue-600" /> support@yourbaazar.com</p>
            <p className="text-slate-600 flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-emerald-600" /> +91-9758464721</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
            <p className="font-black text-slate-900">YourBaazar Customer Support</p>
            <p className="text-slate-600 flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-blue-600" /> complain@yourbaazar.com</p>
            <p className="text-slate-600 flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-emerald-600" /> +91-9758464721</p>
          </div>
        </div>

        <div className="pt-4 flex items-center justify-between">
          <span className="text-xs text-slate-400 font-bold">Last Updated: July 29, 2025</span>
          <Link href="/" className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs rounded-2xl shadow transition inline-flex items-center gap-1.5">
            Continue Shopping <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
