"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, Plus, Trash2, Edit3, Save, X, Video, ExternalLink, Sparkles } from "lucide-react";
import { PRODUCTS_DATA } from "@/data/mockProducts";

interface ReelItem {
  id: number;
  title: string;
  tag: string;
  views: string;
  youtubeUrl: string;
  videoPoster: string;
  productSlug: string;
}

const DEFAULT_REELS: ReelItem[] = [
  {
    id: 1,
    title: "Streetwear Acid Wash Lookbook",
    tag: "VIRAL REEL",
    views: "1.8M",
    youtubeUrl: "https://www.youtube.com/shorts/n8kmr5-sojQ",
    videoPoster: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80",
    productSlug: PRODUCTS_DATA[0]?.slug || "",
  },
  {
    id: 2,
    title: "Royal Zari Silk Drapes Showcase",
    tag: "FESTIVE DRAPES",
    views: "1.2M",
    youtubeUrl: "https://www.youtube.com/shorts/LLjIdaTVd2I",
    videoPoster: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80",
    productSlug: PRODUCTS_DATA[1]?.slug || "",
  },
  {
    id: 3,
    title: "Air Retro High Kicks On-Feet",
    tag: "SNEAKER DROP",
    views: "3.4M",
    youtubeUrl: "https://www.youtube.com/shorts/bKSkafq7Kug",
    videoPoster: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80",
    productSlug: PRODUCTS_DATA[2]?.slug || "",
  },
  {
    id: 4,
    title: "20-Bar Italian Espresso Extraction",
    tag: "COFFEE HYPE",
    views: "920K",
    youtubeUrl: "https://www.youtube.com/shorts/CIW5XUGUTeo",
    videoPoster: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&auto=format&fit=crop&q=80",
    productSlug: PRODUCTS_DATA[3]?.slug || "",
  },
];

function extractYouTubeId(url: string): string | null {
  // Handles: youtu.be/ID, youtube.com/shorts/ID, youtube.com/watch?v=ID
  const patterns = [
    /youtube\.com\/shorts\/([^?&]+)/,
    /youtu\.be\/([^?&]+)/,
    /youtube\.com\/watch\?v=([^&]+)/,
    /youtube\.com\/embed\/([^?&]+)/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

function getEmbedUrl(youtubeUrl: string): string {
  const id = extractYouTubeId(youtubeUrl);
  if (!id) return "";
  return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&modestbranding=1&rel=0`;
}

export default function AdminReelsPage() {
  const [reels, setReels] = useState<ReelItem[]>(DEFAULT_REELS);
  const [showModal, setShowModal] = useState(false);
  const [editingReel, setEditingReel] = useState<ReelItem | null>(null);
  const [saved, setSaved] = useState(false);

  const emptyForm: ReelItem = {
    id: Date.now(),
    title: "",
    tag: "VIRAL REEL",
    views: "0",
    youtubeUrl: "",
    videoPoster: "",
    productSlug: "",
  };
  const [form, setForm] = useState<ReelItem>(emptyForm);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("ybz_backend_video_reels");
      if (stored) setReels(JSON.parse(stored));
    } catch (e) {}
  }, []);

  const saveToBackend = (updated: ReelItem[]) => {
    setReels(updated);
    try {
      localStorage.setItem("ybz_backend_video_reels", JSON.stringify(updated));
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {}
  };

  const openAddModal = () => {
    setEditingReel(null);
    setForm({ ...emptyForm, id: Date.now() });
    setShowModal(true);
  };

  const openEditModal = (reel: ReelItem) => {
    setEditingReel(reel);
    setForm({ ...reel });
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    saveToBackend(reels.filter((r) => r.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.youtubeUrl.trim() || !form.title.trim()) return;

    let updated: ReelItem[];
    if (editingReel) {
      updated = reels.map((r) => (r.id === editingReel.id ? form : r));
    } else {
      updated = [...reels, { ...form, id: Date.now() }];
    }
    saveToBackend(updated);
    setShowModal(false);
  };

  const TAG_OPTIONS = ["VIRAL REEL", "FESTIVE DRAPES", "SNEAKER DROP", "COFFEE HYPE", "AUDIO DEMO", "LUXE CHRONO", "NEW LAUNCH", "EXCLUSIVE"];

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-amber-300 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Backend Video Stream Manager
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Homepage Video Reels</h1>
          <p className="text-slate-300 text-xs">Add YouTube Shorts / Reels links — auto-plays on Homepage. Changes live instantly.</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="http://localhost:8000/admin"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-xs rounded-2xl shadow flex items-center gap-1.5 border border-purple-400/30"
          >
            <ShieldCheck className="w-4 h-4" /> Django Admin
          </a>
          <button
            onClick={openAddModal}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-2xl shadow flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add New Reel
          </button>
        </div>
      </div>

      {/* Saved Toast */}
      {saved && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white text-xs font-black px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 animate-in slide-in-from-top-4">
          ✅ Reels saved! Homepage will reflect changes instantly.
        </div>
      )}

      {/* Reels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reels.map((reel) => {
          const ytId = extractYouTubeId(reel.youtubeUrl);
          const thumbnailUrl = ytId
            ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
            : reel.videoPoster;

          return (
            <div key={reel.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden group">
              {/* Video Preview */}
              <div className="relative aspect-[9/16] bg-slate-900 overflow-hidden">
                {ytId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${ytId}?autoplay=0&mute=1&controls=1&modestbranding=1&rel=0`}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                    <Video className="w-10 h-10 text-slate-400" />
                    <p className="text-slate-400 text-xs mt-2">No valid YouTube URL</p>
                  </div>
                )}
                <span className="absolute top-2 left-2 z-10 text-[9px] font-black text-white bg-rose-600 px-2 py-0.5 rounded-full uppercase shadow">
                  {reel.tag}
                </span>
              </div>

              {/* Card Info */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="text-sm font-black text-slate-900 line-clamp-1">{reel.title}</h3>
                  <p className="text-xs text-slate-500 font-mono truncate mt-0.5">{reel.youtubeUrl}</p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={reel.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> View
                  </a>
                  <button
                    onClick={() => openEditModal(reel)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl transition"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(reel.id)}
                    className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Add New Card */}
        <button
          onClick={openAddModal}
          className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-3xl aspect-[9/16] flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-blue-500 transition group"
        >
          <Plus className="w-8 h-8 group-hover:scale-110 transition" />
          <span className="text-xs font-bold">Add New Reel</span>
        </button>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <Video className="w-5 h-5 text-blue-600" />
                {editingReel ? "Edit Reel" : "Add New YouTube Reel"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-700 font-bold text-lg">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* YouTube URL - Primary field */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  YouTube Shorts / Video URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://youtube.com/shorts/xxxxx or https://youtu.be/xxxxx"
                  value={form.youtubeUrl}
                  onChange={(e) => {
                    const url = e.target.value;
                    const id = extractYouTubeId(url);
                    setForm((prev) => ({
                      ...prev,
                      youtubeUrl: url,
                      videoPoster: id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : prev.videoPoster,
                    }));
                  }}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
                {/* Live YouTube ID Preview */}
                {extractYouTubeId(form.youtubeUrl) && (
                  <div className="mt-2 flex items-center gap-2 bg-emerald-50 border border-emerald-200 p-2 rounded-xl">
                    <img
                      src={`https://img.youtube.com/vi/${extractYouTubeId(form.youtubeUrl)}/mqdefault.jpg`}
                      alt="Preview"
                      className="w-16 h-10 rounded-lg object-cover"
                    />
                    <div>
                      <p className="text-[10px] font-black text-emerald-700">✅ Valid YouTube Video Detected</p>
                      <p className="text-[10px] font-mono text-slate-500">ID: {extractYouTubeId(form.youtubeUrl)}</p>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Reel Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Streetwear Acid Wash Lookbook"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tag / Category</label>
                  <select
                    value={form.tag}
                    onChange={(e) => setForm((p) => ({ ...p, tag: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold focus:outline-none"
                  >
                    {TAG_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Views Count</label>
                  <input
                    type="text"
                    placeholder="e.g. 2.4M"
                    value={form.views}
                    onChange={(e) => setForm((p) => ({ ...p, views: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Linked Product Slug</label>
                <select
                  value={form.productSlug}
                  onChange={(e) => setForm((p) => ({ ...p, productSlug: e.target.value }))}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-none"
                >
                  <option value="">— Select Product —</option>
                  {PRODUCTS_DATA.map((p) => (
                    <option key={p.id} value={p.slug}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow"
                >
                  <Save className="w-3.5 h-3.5 inline mr-1" />
                  {editingReel ? "Save Changes" : "Add Reel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
