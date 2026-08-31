"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2, User, Mail, Phone, Lock, MapPin, Landmark,
  FileText, Upload, CheckCircle2, ShieldCheck, ArrowRight,
  ArrowLeft, Clock, Sparkles, AlertCircle
} from "lucide-react";

export default function SellerRegistrationPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Account & Business
    business_name: "",
    owner_name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirm_password: "",

    // Step 2: Pickup & Logistics
    pickup_address: "",
    city: "",
    state: "",
    pincode: "",

    // Step 3: Financial & Tax
    gst_number: "",
    pan_number: "",
    bank_account_name: "",
    bank_account_no: "",
    ifsc: "",
    upi_id: "",

    // Step 4: KYC Documents
    pan_photo_name: "",
    aadhar_number: "",
    aadhar_photo_name: "",
    terms_agreed: true,
  });

  const [panFile, setPanFile] = useState<File | null>(null);
  const [aadharFile, setAadharFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (currentStep === 1) {
      if (!formData.business_name || !formData.email || !formData.phone || !formData.password) {
        setError("Please fill in all required business and login fields.");
        return;
      }
      if (formData.password !== formData.confirm_password) {
        setError("Passwords do not match.");
        return;
      }
    } else if (currentStep === 2) {
      if (!formData.pickup_address || !formData.city || !formData.pincode) {
        setError("Please provide complete pickup warehouse address.");
        return;
      }
    } else if (currentStep === 3) {
      if (!formData.bank_account_no || !formData.ifsc) {
        setError("Please provide bank account number and IFSC code for payouts.");
        return;
      }
    }

    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Submit registration
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const STEPS = [
    { num: 1, label: "Business Info" },
    { num: 2, label: "Pickup Address" },
    { num: 3, label: "Bank & Tax" },
    { num: 4, label: "KYC Documents" },
  ];

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-8 sm:p-10 rounded-3xl text-white shadow-2xl relative overflow-hidden text-center space-y-2">
        <span className="text-[10px] font-black text-amber-300 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Direct Merchant Onboarding
        </span>
        <h1 className="text-2xl sm:text-4xl font-black">Register as a YourBaazar Seller</h1>
        <p className="text-blue-200 text-xs sm:text-sm max-w-lg mx-auto">
          Complete KYC verification in 4 simple steps to start listing fashion, sneakers, and home appliances.
        </p>
      </div>

      {/* Multi-Step Stepper Progress Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1 bg-slate-100 -z-0" />
          <div
            className="absolute top-1/2 left-6 -translate-y-1/2 h-1 bg-blue-600 transition-all duration-500 -z-0"
            style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 90}%` }}
          />

          {STEPS.map((s) => {
            const isDone = currentStep > s.num;
            const isCurrent = currentStep === s.num;

            return (
              <div key={s.num} className="flex flex-col items-center relative z-10">
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-md ${
                    isDone
                      ? "bg-emerald-600 text-white"
                      : isCurrent
                      ? "bg-blue-600 text-white ring-4 ring-blue-100 scale-105"
                      : "bg-white text-slate-400 border-2 border-slate-200"
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                </div>
                <span
                  className={`text-[10px] sm:text-xs font-bold mt-2 ${
                    isCurrent ? "text-blue-600 font-black" : isDone ? "text-slate-700" : "text-slate-400"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-6">
        {error && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
          </div>
        )}

        {submitted ? (
          <div className="text-center py-10 space-y-4 animate-in zoom-in-95">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-black bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full uppercase">
                STATUS: UNDER ADMIN KYC REVIEW
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">Seller Application Submitted!</h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Thank you for applying to sell on YourBaazar. Our merchant verification team will verify your GST and bank documents within <strong>24 to 48 hours</strong>.
              </p>
            </div>

            <div className="pt-4 flex justify-center gap-3">
              <Link
                href="/seller/dashboard"
                className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl text-xs shadow-lg hover:bg-blue-700 transition"
              >
                Open Seller Studio Preview
              </Link>
              <Link
                href="/"
                className="px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-200 transition"
              >
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleNextStep} className="space-y-6">
            {/* ── STEP 1: Business & Login Credentials ── */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <h2 className="text-base font-black text-slate-900">Step 1: Business & Account Information</h2>
                  <p className="text-xs text-slate-500">Provide your official store details and login credentials.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Registered Business / Store Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Urban Vibe Apparels"
                      value={formData.business_name}
                      onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Owner / Director Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rishabh Tyagi"
                      value={formData.owner_name}
                      onChange={(e) => setFormData({ ...formData, owner_name: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Business Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="seller@yourbaazar.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Mobile Number (WhatsApp Enabled) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Create Password *</label>
                    <input
                      type="password"
                      required
                      placeholder="Minimum 6 characters"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Confirm Password *</label>
                    <input
                      type="password"
                      required
                      placeholder="Re-enter password"
                      value={formData.confirm_password}
                      onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 2: Pickup & Logistics Warehouse Address ── */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <h2 className="text-base font-black text-slate-900">Step 2: Warehouse Pickup Address (Shiprocket)</h2>
                  <p className="text-xs text-slate-500">Our courier partners will collect dispatched parcels from this location.</p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Complete Warehouse / Shop Address *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Plot No., Building Name, Industrial Area / Street, Landmark"
                      value={formData.pickup_address}
                      onChange={(e) => setFormData({ ...formData, pickup_address: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-black text-slate-700 uppercase mb-1">City *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Noida / Surat"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-black text-slate-700 uppercase mb-1">State *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Uttar Pradesh / Gujarat"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-black text-slate-700 uppercase mb-1">PIN Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 201301"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 3: Bank Account & Tax GSTIN ── */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <h2 className="text-base font-black text-slate-900">Step 3: Bank Account & Tax Identifiers</h2>
                  <p className="text-xs text-slate-500">Weekly sales payouts will be transferred to this account.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">GSTIN Number (Optional for &lt; ₹40L)</label>
                    <input
                      type="text"
                      placeholder="e.g. 07AAAAA0000A1Z5"
                      value={formData.gst_number}
                      onChange={(e) => setFormData({ ...formData, gst_number: e.target.value.toUpperCase() })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase font-bold focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Business PAN Card Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ABCDE1234F"
                      value={formData.pan_number}
                      onChange={(e) => setFormData({ ...formData, pan_number: e.target.value.toUpperCase() })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase font-bold focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Bank Account Holder Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Urban Vibe Apparels"
                      value={formData.bank_account_name}
                      onChange={(e) => setFormData({ ...formData, bank_account_name: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Bank Account Number *</label>
                    <input
                      type="password"
                      required
                      placeholder="e.g. 987654321098"
                      value={formData.bank_account_no}
                      onChange={(e) => setFormData({ ...formData, bank_account_no: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Bank IFSC Code *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. HDFC0001234"
                      value={formData.ifsc}
                      onChange={(e) => setFormData({ ...formData, ifsc: e.target.value.toUpperCase() })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase font-bold focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Instant Payout UPI ID (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. merchant@okhdfcbank"
                      value={formData.upi_id}
                      onChange={(e) => setFormData({ ...formData, upi_id: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 4: KYC Document Verification ── */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <h2 className="text-base font-black text-slate-900">Step 4: KYC Verification & Document Upload</h2>
                  <p className="text-xs text-slate-500">Upload identity proofs for immediate vendor approval.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-black text-slate-700 uppercase mb-1">Owner Aadhaar Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="12-digit Aadhaar Number"
                      value={formData.aadhar_number}
                      onChange={(e) => setFormData({ ...formData, aadhar_number: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block font-black text-slate-700 uppercase">PAN Card Photo Copy *</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-3 text-center bg-slate-50 hover:bg-slate-100 transition cursor-pointer">
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => setPanFile(e.target.files?.[0] || null)}
                        className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="block font-black text-slate-700 uppercase">Aadhaar Card Front & Back Photo *</label>
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-3 text-center bg-slate-50 hover:bg-slate-100 transition cursor-pointer">
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => setAadharFile(e.target.files?.[0] || null)}
                        className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="sellerTerms"
                    checked={formData.terms_agreed}
                    onChange={(e) => setFormData({ ...formData, terms_agreed: e.target.checked })}
                    className="w-4 h-4 accent-blue-600 rounded"
                  />
                  <label htmlFor="sellerTerms" className="text-xs text-slate-600">
                    I declare that all submitted business and tax documents are authentic and I agree to YourBaazar's{" "}
                    <a href="#" className="text-blue-600 font-bold hover:underline">Seller Agreement</a>.
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep((p) => p - 1)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous Step
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                disabled={loading}
                className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-lg shadow-blue-500/30 text-xs transition flex items-center gap-2 transform active:scale-95 disabled:opacity-70"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : currentStep === 4 ? (
                  <>
                    Submit Application & Documents <CheckCircle2 className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Continue to Step {currentStep + 1} <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
