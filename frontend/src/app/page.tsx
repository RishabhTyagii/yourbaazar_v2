"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Zap, ArrowRight, ShieldCheck, Truck, RotateCcw, Headphones,
  Heart, ShoppingBag, Star, ChevronLeft, ChevronRight, Flame, Sparkles,
  Volume2, VolumeX, Bot, Eye, Utensils, Check, Maximize2, X, Play
} from "lucide-react";
import { CATEGORIES_DATA, CATEGORIES_HIERARCHY, PRODUCTS_DATA, Product } from "@/data/mockProducts";
import { useCart } from "@/context/CartContext";

// ── YouTube Shorts ReelCard with IntersectionObserver auto-play / pause ────────
function extractYouTubeId(url: string): string | null {
  const patterns = [
    /youtube\.com\/shorts\/([^?&/]+)/,
    /youtu\.be\/([^?&/]+)/,
    /youtube\.com\/watch\?v=([^&]+)/,
    /youtube\.com\/embed\/([^?&/]+)/,
  ];
  for (const p of patterns) {
    const m = url?.match(p);
    if (m) return m[1];
  }
  return null;
}

function PlayableVideoCard({ reel, isMuted, toggleMute, onOpenModal, onAddToCart, isAdded }: any) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const youtubeId = extractYouTubeId(reel.youtubeUrl || reel.videoUrl || "");
  const embedSrc = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&playsinline=1&modestbranding=1&rel=0&enablejsapi=1`
    : null;

  // IntersectionObserver — play when ≥35% visible, pause on scroll-off
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.35 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // postMessage YouTube IFrame API to play/pause based on visibility
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    try {
      const func = isVisible ? "playVideo" : "pauseVideo";
      iframe.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "https://www.youtube.com"
      );
    } catch (_) {}
  }, [isVisible]);

  const dv = reel.product?.colors[0]?.variants[0];
  const color = reel.product?.colors[0];

  return (
    <div
      ref={containerRef}
      className="relative aspect-[9/15] rounded-3xl overflow-hidden group shadow-2xl border border-slate-800 bg-slate-900 flex flex-col justify-between p-3 transition-all duration-300 hover:border-blue-500/60"
    >
      {/* YouTube Embed */}
      {embedSrc ? (
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl">
          <iframe
            ref={iframeRef}
            src={embedSrc}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            className="absolute w-[116%] h-[116%] -left-[8%] -top-[8%] scale-105 pointer-events-none"
            style={{ border: "none" }}
            title={reel.title}
          />
        </div>
      ) : (
        <img
          src={reel.videoPoster}
          alt={reel.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-black/20 pointer-events-none" />

      {/* Top Badges */}
      <div className="relative z-10 flex items-center justify-between pointer-events-auto">
        <span className="text-[9px] font-black text-white bg-rose-600 px-2 py-0.5 rounded-full uppercase tracking-wider shadow">
          {reel.tag}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => toggleMute(reel.id)}
            className="p-1.5 bg-black/60 backdrop-blur rounded-full text-white hover:text-amber-300 transition shadow"
            title={isMuted ? "Unmute Sound" : "Mute Sound"}
          >
            {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3 text-amber-300" />}
          </button>
          <button
            onClick={() => onOpenModal(reel)}
            className="p-1.5 bg-black/60 backdrop-blur rounded-full text-white hover:text-blue-400 transition shadow"
            title="Expand Fullscreen"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Bottom Product Overlay */}
      <div className="relative z-10 space-y-1.5 pointer-events-auto">
        <h3 className="text-[11px] font-black text-white leading-tight drop-shadow truncate">
          {reel.title}
        </h3>

        {reel.product && color && (
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-2 text-slate-900 shadow-2xl flex items-center justify-between gap-1.5 border border-white/40">
            <img
              src={color.images[0]}
              alt={reel.product.name}
              className="w-8 h-8 rounded-xl object-cover flex-shrink-0 border border-slate-200"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-black text-slate-900 truncate leading-tight">
                {reel.product.name}
              </p>
              <span className="text-xs font-black text-slate-900 block font-mono">
                ₹{dv ? Math.round(dv.priceBeforeDiscount * (1 - dv.discount / 100)) : ""}
              </span>
            </div>
            <button
              onClick={() => onAddToCart(reel.product)}
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow flex-shrink-0 transition transform active:scale-95"
            >
              {isAdded ? <Check className="w-3.5 h-3.5 text-white" /> : <ShoppingBag className="w-3.5 h-3.5" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCategoryTab, setSelectedCategoryTab] = useState("all");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [addedItems, setAddedItems] = useState<{ [id: number]: boolean }>({});
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 42, seconds: 19 });
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [mutedStates, setMutedStates] = useState<{ [id: number]: boolean }>({});
  const [activeVideoModal, setActiveVideoModal] = useState<any | null>(null);

  const { addToCart } = useCart();

  useEffect(() => {
    setRecentlyViewed(PRODUCTS_DATA.slice(0, 6));
  }, []);

  // Flash Sale countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 8, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const HERO_SLIDES = [
    {
      id: 1,
      title: "INDIA'S BIGGEST FASHION FESTIVAL",
      subtitle: "50% - 80% OFF ON 50,000+ STYLES",
      desc: "Upgrade your wardrobe with top global & ethnic streetwear brands.",
      cta: "Explore Festive Deals",
      link: "/products",
      tag: "MEGA SALE LIVE",
      bgGradient: "from-blue-950 via-indigo-900 to-purple-950",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      title: "SMART KITCHEN & HOME APPLIANCES",
      subtitle: "FLAT 45% - 65% OFF | MASTERCHEF EDITION",
      desc: "Turbo Air Fryers, Italian 20-Bar Espresso Makers & Smart Induction Cooktops.",
      cta: "Shop Appliances",
      link: "/products?category=kitchen-appliances",
      tag: "HOT NEW LAUNCH",
      bgGradient: "from-emerald-950 via-teal-950 to-slate-950",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1000&auto=format&fit=crop&q=80",
    },
    {
      id: 3,
      title: "HYPED SNEAKERS & STREETWEAR VAULT",
      subtitle: "FLAT 40% - 60% OFF ON RETRO KICKS",
      desc: "Limited edition Jordans, Cloud Runners & Suede Chelsea Boots.",
      cta: "Shop Footwear",
      link: "/products?category=footwear",
      tag: "EXCLUSIVE DROPS",
      bgGradient: "from-neutral-900 via-slate-900 to-stone-900",
      image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1000&auto=format&fit=crop&q=80",
    },
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, []);

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const getDefaultVariant = (prod: Product) => {
    const firstColor = prod.colors[0];
    return firstColor?.variants.find((v) => v.stock > 0) || firstColor?.variants[0];
  };

  const handleAddToCart = (prod: Product) => {
    const color = prod.colors[0];
    const variant = color?.variants.find((v) => v.stock > 0) || color?.variants[0];
    if (!variant || variant.stock <= 0) return;

    const finalPrice = Math.round(variant.priceBeforeDiscount * (1 - variant.discount / 100));

    addToCart({
      productId: prod.id,
      slug: prod.slug,
      name: prod.name,
      brand: prod.brand,
      colorId: color.id,
      colorName: color.colorName,
      colorImage: color.images[0],
      variantId: variant.id,
      size: variant.size,
      quantity: 1,
      price: finalPrice,
      mrp: variant.priceBeforeDiscount,
      discount: variant.discount,
    });

    setAddedItems((prev) => ({ ...prev, [prod.id]: true }));
    setTimeout(() => setAddedItems((prev) => ({ ...prev, [prod.id]: false })), 2000);
  };

  // Dynamic Backend Controllable YouTube Reels List
  const defaultReels = [
    {
      id: 1,
      title: "Streetwear Acid Wash Lookbook",
      tag: "VIRAL REEL",
      views: "1.8M",
      youtubeUrl: "https://www.youtube.com/shorts/n8kmr5-sojQ",
      videoPoster: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80",
      product: PRODUCTS_DATA[0],
    },
    {
      id: 2,
      title: "Royal Zari Silk Drapes Showcase",
      tag: "FESTIVE DRAPES",
      views: "1.2M",
      youtubeUrl: "https://www.youtube.com/shorts/LLjIdaTVd2I",
      videoPoster: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80",
      product: PRODUCTS_DATA[1],
    },
    {
      id: 3,
      title: "Air Retro High Kicks On-Feet",
      tag: "SNEAKER DROP",
      views: "3.4M",
      youtubeUrl: "https://www.youtube.com/shorts/bKSkafq7Kug",
      videoPoster: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80",
      product: PRODUCTS_DATA[2],
    },
    {
      id: 4,
      title: "20-Bar Italian Espresso Extraction",
      tag: "COFFEE HYPE",
      views: "920K",
      youtubeUrl: "https://www.youtube.com/shorts/CIW5XUGUTeo",
      videoPoster: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&auto=format&fit=crop&q=80",
      product: PRODUCTS_DATA.find((p) => p.slug === "20-bar-italian-barista-espresso-machine") || PRODUCTS_DATA[3],
    },
    {
      id: 5,
      title: "ANC Wireless Bass Test",
      tag: "AUDIO DEMO",
      views: "640K",
      youtubeUrl: "https://www.youtube.com/shorts/n8kmr5-sojQ",
      videoPoster: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
      product: PRODUCTS_DATA.find((p) => p.category.slug === "electronics") || PRODUCTS_DATA[4],
    },
    {
      id: 6,
      title: "Automatic Skeleton Wrist Showcase",
      tag: "LUXE CHRONO",
      views: "810K",
      youtubeUrl: "https://www.youtube.com/shorts/LLjIdaTVd2I",
      videoPoster: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
      product: PRODUCTS_DATA.find((p) => p.category.slug === "watches") || PRODUCTS_DATA[5],
    },
  ];

  const [hypeReels, setHypeReels] = useState(defaultReels);

  useEffect(() => {
    try {
      const backendReels = localStorage.getItem("ybz_backend_video_reels");
      if (backendReels) setHypeReels(JSON.parse(backendReels));
    } catch (e) {
      console.error("Failed to load backend reels", e);
    }
  }, []);

  const toggleMute = (reelId: number) => {
    setMutedStates((prev) => ({ ...prev, [reelId]: !prev[reelId] }));
  };

  const CATEGORY_TABS = [
    { label: "All", value: "all" },
    { label: "Kitchen", value: "kitchen-appliances" },
    { label: "Men", value: "mens-fashion" },
    { label: "Women", value: "womens-fashion" },
    { label: "Shoes", value: "footwear" },
    { label: "Audio", value: "electronics" },
    { label: "Watches", value: "watches" },
  ];

  const filteredProducts =
    selectedCategoryTab === "all"
      ? PRODUCTS_DATA.slice(0, 12)
      : PRODUCTS_DATA.filter((p) => p.category.slug === selectedCategoryTab).slice(0, 12);

  const flashDeals = PRODUCTS_DATA.filter((p) => (getDefaultVariant(p)?.discount || 0) >= 53).slice(0, 6);
  const kitchenDeals = PRODUCTS_DATA.filter((p) => p.category.slug === "kitchen-appliances");

  // Universal Full-Image Full-Bleed Product Card Renderer
  const renderFullImageCard = (prod: Product, badgeText?: string, extraBadgeBg: string = "bg-rose-600") => {
    const dv = getDefaultVariant(prod);
    const color = prod.colors[0];

    return (
      <div
        key={prod.id}
        className="relative aspect-[3/4] sm:aspect-[4/5] rounded-3xl overflow-hidden group shadow-xl border border-slate-800 bg-slate-900 flex flex-col justify-between p-3 sm:p-4 hover:shadow-2xl transition-all duration-300"
      >
        <img
          src={color.images[0]}
          alt={prod.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-black/40" />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-1.5 flex-wrap">
            {dv && (
              <span className={`text-[9px] sm:text-[10px] font-black text-white ${extraBadgeBg} px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md`}>
                {badgeText || `${dv.discount}% OFF`}
              </span>
            )}
            <span className="text-[9px] sm:text-[10px] font-extrabold text-amber-300 bg-black/60 backdrop-blur px-2 py-0.5 rounded-full uppercase">
              {prod.brand}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(prod.id);
            }}
            className="p-2 bg-white/90 backdrop-blur rounded-full text-slate-800 hover:text-rose-500 transition shadow-md"
          >
            <Heart className={`w-3.5 h-3.5 ${wishlist.includes(prod.id) ? "fill-rose-500 text-rose-500" : ""}`} />
          </button>
        </div>

        <div className="relative z-10 space-y-2">
          <Link href={`/products/${prod.slug}`} className="block">
            <h3 className="text-xs sm:text-sm font-black text-white line-clamp-1 hover:text-blue-300 transition drop-shadow">
              {prod.name}
            </h3>
          </Link>

          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-2 sm:p-2.5 text-slate-900 shadow-2xl flex items-center justify-between gap-2 border border-white/40">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={color.images[0]}
                alt={prod.name}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-cover flex-shrink-0 border border-slate-200"
              />
              <div className="min-w-0">
                <span className="text-xs sm:text-sm font-black text-slate-900 block font-mono">
                  ₹{dv ? Math.round(dv.priceBeforeDiscount * (1 - dv.discount / 100)) : ""}
                </span>
                {dv && (
                  <span className="text-[9px] sm:text-[10px] text-slate-400 line-through font-mono block">
                    ₹{dv.priceBeforeDiscount}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => handleAddToCart(prod)}
              className="p-2 sm:p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg flex-shrink-0 transition transform active:scale-95"
              title="Add to Cart"
            >
              {addedItems[prod.id] ? <Check className="w-4 h-4 text-white" /> : <ShoppingBag className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="homepage-lattice-bg space-y-6 sm:space-y-12 p-1.5 sm:p-4 rounded-3xl">
      {/* 1. TOP TICKER PROMO BAR */}
      <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 text-white text-[11px] sm:text-sm font-bold py-2 px-3 sm:px-4 rounded-2xl shadow-sm flex items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2 truncate">
          <span className="bg-white text-rose-600 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider animate-pulse flex-shrink-0">
            OFFER
          </span>
          <span className="truncate">⚡ EXTRA 15% OFF | Code: <strong>FESTIVE50</strong></span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-xs font-semibold">
          <span>🚚 Free Express Shipping &gt; ₹2,600</span>
          <span>🔄 7-Day Doorstep Returns</span>
        </div>
      </div>

      {/* 2. CIRCULAR CATEGORY STORY CAROUSEL */}
      <section className="bg-white/90 backdrop-blur p-3 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm sm:text-lg font-black text-slate-900 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" /> Explore Categories
          </h2>
          <Link href="/products" className="text-xs font-bold text-blue-600 hover:text-blue-700">
            View All →
          </Link>
        </div>
        <div className="flex items-center gap-3 sm:gap-6 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES_HIERARCHY.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="flex flex-col items-center min-w-[68px] sm:min-w-[96px] group text-center"
            >
              <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 group-hover:scale-105 transition-transform duration-300 shadow-md">
                <div className="w-full h-full rounded-full overflow-hidden bg-white p-0.5">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover rounded-full group-hover:scale-110 transition duration-500"
                  />
                </div>
              </div>
              <p className="mt-1.5 text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-blue-600 transition line-clamp-1 text-center">
                {cat.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. HERO BANNER CAROUSEL */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl">
        <div className={`relative min-h-[320px] sm:min-h-[460px] bg-gradient-to-r ${HERO_SLIDES[activeSlide].bgGradient} text-white p-6 sm:p-12 md:p-16 flex items-center transition-all duration-700`}>
          <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-25 md:opacity-85 overflow-hidden pointer-events-none">
            <img src={HERO_SLIDES[activeSlide].image} alt="Hero" className="w-full h-full object-cover transform scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent" />
          </div>
          <div className="relative z-10 max-w-2xl space-y-3 sm:space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-300">
              <Zap className="w-3.5 h-3.5 fill-amber-300" /> {HERO_SLIDES[activeSlide].tag}
            </div>
            <h1 className="text-2xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight drop-shadow-md">
              {HERO_SLIDES[activeSlide].title}
            </h1>
            <p className="text-amber-200 text-sm sm:text-xl font-extrabold">{HERO_SLIDES[activeSlide].subtitle}</p>
            <p className="text-slate-200 text-xs sm:text-sm hidden sm:block max-w-lg">{HERO_SLIDES[activeSlide].desc}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href={HERO_SLIDES[activeSlide].link} className="bg-white text-slate-950 hover:bg-amber-300 font-black px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl shadow-xl transition inline-flex items-center gap-1.5 text-xs sm:text-base">
                {HERO_SLIDES[activeSlide].cta} <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>
            </div>
          </div>
          <button onClick={() => setActiveSlide((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)} className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full backdrop-blur transition z-20">
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button onClick={() => setActiveSlide((p) => (p + 1) % HERO_SLIDES.length)} className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full backdrop-blur transition z-20">
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </section>

      {/* 4. HIGH-TECH LAZY-PLAY INTERACTIVE MP4 VIDEO REELS SHOWCASE */}
      <section className="bg-slate-950 text-white p-4 sm:p-8 rounded-3xl shadow-2xl space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-[10px] sm:text-xs font-black text-rose-400 uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <Play className="w-3.5 h-3.5 fill-rose-400" /> Live Interactive Video Reels
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-white mt-0.5">Viral Drops &amp; Video Lookbooks</h2>
          </div>
          <span className="text-xs text-slate-400 font-bold bg-white/10 px-3 py-1 rounded-full border border-white/10 hidden sm:inline">
            ⚡ High-Tech Smart Viewport Autoplay
          </span>
        </div>

        {/* 6-Video Grid (Using Exception-Protected PlayableVideoCard) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {hypeReels.map((reel) => (
            <PlayableVideoCard
              key={reel.id}
              reel={reel}
              isMuted={mutedStates[reel.id] !== false}
              toggleMute={toggleMute}
              onOpenModal={setActiveVideoModal}
              onAddToCart={handleAddToCart}
              isAdded={reel.product ? !!addedItems[reel.product.id] : false}
            />
          ))}
        </div>
      </section>

      {/* FULLSCREEN VIDEO MODAL PLAYER */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
          <div className="relative aspect-[9/16] h-[90vh] max-h-[750px] bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex flex-col justify-between p-4">
            <video
              src={activeVideoModal.videoUrl}
              poster={activeVideoModal.videoPoster}
              autoPlay
              controls
              loop
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={activeVideoModal.videoUrl} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-black bg-rose-600 text-white px-3 py-1 rounded-full uppercase">
                {activeVideoModal.tag}
              </span>
              <button
                onClick={() => setActiveVideoModal(null)}
                className="p-2 bg-white/20 hover:bg-white/40 text-white rounded-full backdrop-blur transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative z-10 space-y-3 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <h3 className="text-base font-black text-white">{activeVideoModal.title}</h3>
              <div className="bg-white p-3 rounded-xl text-slate-900 flex items-center justify-between gap-3">
                <img
                  src={activeVideoModal.product.colors[0].images[0]}
                  alt={activeVideoModal.product.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black truncate">{activeVideoModal.product.name}</p>
                  <span className="text-sm font-black text-slate-900 font-mono">
                    ₹{Math.round((getDefaultVariant(activeVideoModal.product)?.priceBeforeDiscount || 0) * (1 - (getDefaultVariant(activeVideoModal.product)?.discount || 0) / 100))}
                  </span>
                </div>
                <button
                  onClick={() => {
                    handleAddToCart(activeVideoModal.product);
                    setActiveVideoModal(null);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-4 h-4" /> Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. FLASH DEALS */}
      <section className="bg-gradient-to-br from-rose-600 via-pink-600 to-orange-500 p-4 sm:p-8 rounded-3xl text-white shadow-xl space-y-4 sm:space-y-6">
        <div className="flex flex-row items-center justify-between gap-2 border-b border-white/20 pb-3 sm:pb-5">
          <div className="space-y-0.5">
            <div className="inline-flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full text-[9px] sm:text-xs font-black uppercase tracking-wider">
              <Flame className="w-3 h-3 text-yellow-300 fill-yellow-300 animate-bounce" /> FLASH DEALS
            </div>
            <h2 className="text-base sm:text-3xl font-black">Up to 80% OFF</h2>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="flex gap-1 font-mono text-slate-900 font-black text-xs sm:text-sm">
              <span className="bg-white px-1.5 sm:px-2.5 py-1 rounded-lg">{String(timeLeft.hours).padStart(2, "0")}h</span>
              <span className="text-white font-bold">:</span>
              <span className="bg-white px-1.5 sm:px-2.5 py-1 rounded-lg">{String(timeLeft.minutes).padStart(2, "0")}m</span>
              <span className="text-white font-bold">:</span>
              <span className="bg-white px-1.5 sm:px-2.5 py-1 rounded-lg text-rose-600">{String(timeLeft.seconds).padStart(2, "0")}s</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {flashDeals.map((prod) => renderFullImageCard(prod, undefined, "bg-rose-600"))}
        </div>
      </section>

      {/* 6. SMART KITCHEN APPLIANCES */}
      {kitchenDeals.length > 0 && (
        <section className="bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 text-white p-4 sm:p-8 rounded-3xl shadow-xl space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between border-b border-emerald-800/60 pb-3 sm:pb-5">
            <div>
              <span className="text-[10px] sm:text-xs font-black text-emerald-300 uppercase tracking-widest flex items-center gap-1">
                <Utensils className="w-3.5 h-3.5" /> MASTERCHEF DEALS
              </span>
              <h2 className="text-base sm:text-3xl font-black">Kitchen &amp; Appliances</h2>
            </div>
            <Link
              href="/products?category=kitchen-appliances"
              className="px-3 sm:px-5 py-1.5 sm:py-2 bg-emerald-400 text-emerald-950 font-black rounded-xl text-[10px] sm:text-xs shadow transition"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {kitchenDeals.map((prod) => renderFullImageCard(prod, "KITCHEN PRO", "bg-emerald-600"))}
          </div>
        </section>
      )}

      {/* 7. AI SMART STYLE MATCHER */}
      <section className="bg-white/90 backdrop-blur p-4 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <div className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-black text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full uppercase">
              <Bot className="w-3.5 h-3.5" /> AI Recommendation
            </div>
            <h2 className="text-base sm:text-3xl font-black text-slate-900 mt-0.5">Recommended For You</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {PRODUCTS_DATA.slice(0, 4).map((prod, idx) =>
            renderFullImageCard(prod, `🤖 ${98 - idx * 2}% Match`, "bg-purple-600")
          )}
        </div>
      </section>

      {/* 8. TRENDING CATEGORY TABS */}
      <section className="space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-lg sm:text-3xl font-black text-slate-900">Trending Now</h2>
            <p className="text-xs text-slate-500 font-medium">Handpicked viral styles &amp; essentials</p>
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setSelectedCategoryTab(tab.value)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${selectedCategoryTab === tab.value ? "bg-blue-600 text-white shadow-md" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-5">
          {filteredProducts.map((prod) => renderFullImageCard(prod, "POPULAR", "bg-blue-600"))}
        </div>
      </section>

      {/* 9. RECENTLY VIEWED SHELF */}
      {recentlyViewed.length > 0 && (
        <section className="bg-white/90 backdrop-blur p-4 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <h2 className="text-sm sm:text-lg font-black text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
            <Eye className="w-4 h-4 text-blue-600" /> Recently Viewed
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
            {recentlyViewed.map((prod) => {
              const dv = getDefaultVariant(prod);
              const color = prod.colors[0];
              return (
                <Link
                  key={prod.id}
                  href={`/products/${prod.slug}`}
                  className="bg-slate-50 rounded-2xl p-2.5 border border-slate-200/80 hover:shadow-md transition flex flex-col justify-between group"
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-white mb-1.5">
                    <img src={color.images[0]} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-blue-600 uppercase">{prod.brand}</p>
                    <h4 className="text-[11px] font-bold text-slate-800 line-clamp-1 group-hover:text-blue-600">{prod.name}</h4>
                    <span className="text-xs font-black text-slate-900 mt-0.5 block font-mono">₹{dv ? Math.round(dv.priceBeforeDiscount * (1 - dv.discount / 100)) : ""}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 10. VERIFIED BUYER & SELLER REVIEWS */}
      <section className="bg-white/95 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <div className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-black text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full uppercase">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> Verified Ratings
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 mt-0.5">What Shoppers &amp; Sellers Say</h2>
          </div>
          <span className="text-xs font-bold text-slate-400">4.9 ★ Average Rating</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Priya Sharma",
              role: "Verified Buyer • Delhi",
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
              rating: 5,
              text: "Ordered the Heavyweight 400 GSM Hoodie & Jordan Retro sneakers. Delivered in 2 days in Gurgaon! Quality is top notch and 100% authentic.",
            },
            {
              name: "Vikram Singhania",
              role: "Verified Merchant • Varanasi",
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
              rating: 5,
              text: "Listed our Banarasi silk sarees on YourBaazar. Weekly bank payouts are strictly on time every Monday. Platform fee is lowest in India!",
            },
            {
              name: "Ananya Patel",
              role: "Verified Buyer • Mumbai",
              avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200",
              rating: 5,
              text: "Bought the Italian 20-Bar Espresso Barista Machine. Came with 1-year warranty and fast Shiprocket doorstep delivery. Best shopping app!",
            },
          ].map((rev, idx) => (
            <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 space-y-3 relative flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <img src={rev.avatar} alt={rev.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow" />
                  <div>
                    <h3 className="text-sm font-black text-slate-900">{rev.name}</h3>
                    <p className="text-[11px] font-bold text-slate-500">{rev.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">"{rev.text}"</p>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full w-fit">
                ✓ Verified Purchase
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 11. TRUST BADGES */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-6">
        {[
          { icon: Truck, title: "Free Shipping", desc: "On orders above ₹2,600 across India" },
          { icon: ShieldCheck, title: "100% Genuine", desc: "Direct brand verified guarantee" },
          { icon: RotateCcw, title: "7-Day Return", desc: "Doorstep pickup & instant refund" },
          { icon: Headphones, title: "24x7 Support", desc: "WhatsApp & Ticket helpdesk" },
        ].map((feat, idx) => (
          <div key={idx} className="bg-white/90 backdrop-blur p-3.5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col items-start gap-2 hover:shadow-md transition">
            <div className="p-2 sm:p-3 bg-blue-50 text-blue-600 rounded-2xl"><feat.icon className="w-4 h-4 sm:w-6 sm:h-6" /></div>
            <div>
              <p className="font-bold text-xs sm:text-base text-slate-900">{feat.title}</p>
              <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5 leading-relaxed">{feat.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}


