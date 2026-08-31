"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Star, ArrowLeft, Send, CheckCircle2,
  Sparkles, MessageSquare, ShieldCheck
} from "lucide-react";

export default function SellerTestimonialCreatePage() {
  const router = useRouter();

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [authorName, setAuthorName] = useState("Rishabh Tyagi");
  const [storeName, setStoreName] = useState("Urban Vibe Apparels");
  const [category, setCategory] = useState("Men's Streetwear & Denim");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => router.push("/seller/dashboard"), 1500);
    }, 800);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6 py-4">
      <Link
        href="/seller/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4 space-y-1">
          <span className="text-[10px] font-black text-amber-500 bg-amber-50 px-2.5 py-0.5 rounded-full uppercase">
            COMMUNITY & TESTIMONIALS
          </span>
          <h1 className="text-xl font-black text-slate-900">Share Your Seller Experience</h1>
          <p className="text-xs text-slate-500">Your review will be featured on the YourBaazar Merchant homepage after admin QA.</p>
        </div>

        {success ? (
          <div className="text-center py-6 space-y-3 animate-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-black text-slate-900">Thank you for your feedback!</h2>
            <p className="text-xs text-slate-500">Your testimonial has been submitted for admin spotlight review.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Star Rating Selector */}
            <div className="space-y-1.5">
              <label className="block font-black text-slate-700 uppercase">Rate Your Experience with YourBaazar *</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 text-slate-300 hover:scale-110 transition transform"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= (hoverRating || rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 font-black text-slate-900 text-sm">{rating} / 5 Stars</span>
              </div>
            </div>

            <div>
              <label className="block font-black text-slate-700 uppercase mb-1">Your Store Name</label>
              <input
                type="text"
                required
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black text-slate-700 uppercase mb-1">Product Niche / Category</label>
              <input
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black text-slate-700 uppercase mb-1">Your Review / Growth Story *</label>
              <textarea
                rows={4}
                required
                placeholder="Share how YourBaazar's 0% commission, automated Shiprocket pickup, or weekly payouts helped grow your brand..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-lg shadow-blue-500/20 text-xs transition flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-70"
            >
              {loading ? "Submitting..." : <><Send className="w-4 h-4" /> Publish Seller Testimonial</>}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
