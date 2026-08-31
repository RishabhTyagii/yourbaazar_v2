"use client";

import Link from "next/link";
import { FileText, ShieldCheck, ArrowRight } from "lucide-react";

export default function TermsAndConditionsPage() {
  return (
    <div className="max-w-4xl mx-auto py-6 space-y-8">
      {/* Header Banner */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-4 text-center sm:text-left">
        <div className="flex items-center gap-2 text-blue-600 text-xs font-black uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full w-fit mx-auto sm:mx-0">
          <FileText className="w-3.5 h-3.5" /> Official Agreement
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900">
          YourBaazar Terms &amp; Conditions
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm font-medium">
          Last Updated: July 29, 2025
        </p>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-2xl text-xs sm:text-sm text-amber-900 font-semibold leading-relaxed">
          PLEASE READ THESE TERMS AND CONDITIONS CAREFULLY BEFORE USING OUR SERVICES. BY ACCESSING OR USING OUR PLATFORM, YOU AGREE TO BE BOUND BY THESE TERMS AND ALL TERMS INCORPORATED BY REFERENCE.
        </div>
      </section>

      {/* 1. INTRODUCTION AND ACCEPTANCE OF TERMS */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
          1. INTRODUCTION AND ACCEPTANCE OF TERMS
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
          Welcome to YourBaazar ("Company", "we", "us", or "our"). These Terms and Conditions ("Terms") govern your access to and use of our website, mobile application, and services (collectively, the "Platform").
        </p>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
          YourBaazar is an innovative e-commerce platform that connects buyers and sellers in a dynamic marketplace environment.
        </p>

        <h3 className="text-base font-extrabold text-slate-900 pt-2">1.1 Modifications to Terms</h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
          We reserve the right to modify these Terms at any time. All changes will be effective immediately upon posting to the Platform.
        </p>

        <h3 className="text-base font-extrabold text-slate-900 pt-2">1.2 Additional Policies</h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
          These Terms incorporate by reference our Privacy Policy, Return Policy, Shipping Policy, and any other policies or guidelines posted on the Platform.
        </p>
      </section>

      {/* 2. ELIGIBILITY AND ACCOUNT REGISTRATION */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
          2. ELIGIBILITY AND ACCOUNT REGISTRATION
        </h2>
        <h3 className="text-base font-extrabold text-slate-900">2.1 Eligibility Requirements</h3>
        <ul className="list-disc list-inside text-xs sm:text-sm text-slate-700 font-medium space-y-1.5">
          <li>Be at least 18 years of age or the age of majority in your jurisdiction</li>
          <li>Have the legal capacity to enter into binding contracts</li>
          <li>Not be barred from receiving services under applicable law</li>
          <li>Not be a competitor of YourBaazar or using our services for competitive purposes</li>
        </ul>

        <h3 className="text-base font-extrabold text-slate-900 pt-2">2.2 Account Registration</h3>
        <ul className="list-disc list-inside text-xs sm:text-sm text-slate-700 font-medium space-y-1.5">
          <li>Provide accurate, current, and complete information</li>
          <li>Maintain and promptly update your account information</li>
          <li>Maintain the security of your password and accept all risks of unauthorized access</li>
          <li>Be responsible for all activities that occur under your account</li>
        </ul>
      </section>

      {/* 3. PLATFORM USE AND RESTRICTIONS */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-4">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 border-b border-slate-100 pb-3">
          3. PLATFORM RESTRICTIONS &amp; SELLER OBLIGATIONS
        </h2>
        <h3 className="text-base font-extrabold text-slate-900">3.1 Seller-Specific Obligations</h3>
        <ul className="list-disc list-inside text-xs sm:text-sm text-slate-700 font-medium space-y-1.5">
          <li>Provide accurate product descriptions and pricing information</li>
          <li>Honor the terms of sale advertised on your listings</li>
          <li>Ship items promptly after receiving an order</li>
          <li>Respond to customer inquiries in a timely manner</li>
          <li>Comply with all applicable Indian tax (GST) and e-commerce regulations</li>
        </ul>

        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          <span className="text-xs text-slate-400 font-bold">Questions about Terms? Contact legal@yourbaazar.com</span>
          <Link href="/" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-2xl shadow transition inline-flex items-center gap-1.5">
            Back to Home <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
