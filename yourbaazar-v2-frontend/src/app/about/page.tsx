"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles, ShieldCheck, Zap, Store, TrendingUp, Headset,
  Linkedin, Twitter, Github, Instagram, ArrowRight, Tag
} from "lucide-react";

export default function AboutUsPage() {
  const [sellersCount, setSellersCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);

  useEffect(() => {
    const targetSellers = 124;
    const targetProducts = 1278;
    const targetUsers = 163;
    const steps = 50;

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setSellersCount(Math.floor((targetSellers / steps) * step));
      setProductsCount(Math.floor((targetProducts / steps) * step));
      setUsersCount(Math.floor((targetUsers / steps) * step));

      if (step >= steps) {
        clearInterval(interval);
        setSellersCount(targetSellers);
        setProductsCount(targetProducts);
        setUsersCount(targetUsers);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-16 py-4">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-950 text-white rounded-3xl p-8 sm:p-16 text-center space-y-4 shadow-xl">
        <span className="text-xs font-black text-amber-300 uppercase tracking-widest bg-white/10 px-3.5 py-1 rounded-full inline-block">
          YourBaazar Origin Story
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          Redefining Shopping, One Click at a Time
        </h1>
        <p className="text-blue-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
          Where innovation meets convenience in the world of e-commerce
        </p>
      </section>

      {/* 2. Our Story Section */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest">OUR JOURNEY</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Our Story</h2>
          <p className="text-xs text-slate-500">From a college project to a thriving marketplace — the journey of YourBaazar</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            <p>
              Founded in <strong>2021 by Rishabh Tyagi and Tarun Tyagi</strong>, two visionary engineering students, YourBaazar was born out of a simple idea: to create a platform that makes buying and reselling products effortless for everyone.
            </p>
            <p>
              What started as a dorm room discussion quickly evolved into a full-fledged e-commerce platform. The brothers combined their technical skills with entrepreneurial spirit to build a marketplace that bridges the gap between buyers looking for great deals and sellers wanting to reach more customers.
            </p>
            <p>
              Today, YourBaazar has grown into a trusted name in the resale and D2C marketplace, serving thousands of users across India with a seamless shopping experience.
            </p>

            {/* Live Counter Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 text-center">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-2xl sm:text-3xl font-black text-blue-600 font-mono">{sellersCount}</p>
                <span className="text-[11px] font-bold text-slate-500 uppercase">Active Sellers</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-2xl sm:text-3xl font-black text-purple-600 font-mono">{productsCount.toLocaleString()}</p>
                <span className="text-[11px] font-bold text-slate-500 uppercase">Products Listed</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">{usersCount}</p>
                <span className="text-[11px] font-bold text-slate-500 uppercase">Happy Customers</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200 aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&auto=format&fit=crop&q=80"
              alt="YourBaazar Founders"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Why Choose YourBaazar */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest">PLATFORM HIGHLIGHTS</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Why Choose YourBaazar?</h2>
          <p className="text-xs text-slate-500">Discover what makes our platform stand out in the crowded e-commerce space</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Tag, title: "Unbeatable Prices", desc: "Find the best deals on pre-loved and new products across all categories. Our competitive pricing ensures you always get value for money." },
            { icon: ShieldCheck, title: "Trusted Sellers", desc: "All our sellers go through a verification process to ensure authenticity and quality. Shop with confidence on our secure platform." },
            { icon: Zap, title: "Lightning Fast", desc: "From browsing to checkout, our optimized platform ensures a smooth and speedy shopping experience on any device." },
            { icon: Store, title: "Easy Reselling", desc: "List your products in minutes with our simple interface. Reach thousands of potential buyers without any technical hassle." },
            { icon: TrendingUp, title: "Growth Tools", desc: "Access powerful analytics and marketing tools to boost your sales and grow your business on our platform." },
            { icon: Headset, title: "24/7 Support", desc: "Our dedicated support team is always ready to help with any questions or issues you might encounter." },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Meet The Founders (Rishabh Tyagi & Tarun Tyagi) */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest">LEADERSHIP TEAM</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Meet The Founders</h2>
          <p className="text-xs text-slate-500">The visionary engineers behind YourBaazar's success</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Rishabh Tyagi */}
          <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-4 text-center">
            <img
              src="https://yourbaazar.s3.ap-south-1.amazonaws.com/WhatsApp+Image+2025-06-23+at+21.05.15_753981bf.jpg"
              alt="Rishabh Tyagi"
              className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
            />
            <div>
              <h3 className="text-lg font-black text-slate-900">Rishabh Tyagi</h3>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Co-Founder & CTO</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Engineering graduate with expertise in platform architecture and user experience design. Leads the technical vision of YourBaazar.
            </p>
            <div className="flex justify-center gap-3 pt-2 text-slate-400">
              <a href="https://www.linkedin.com/in/r-k-tyagi-8b626b307" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition"><Linkedin className="w-4 h-4" /></a>
              <a href="https://x.com/RishabTyagi51" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition"><Twitter className="w-4 h-4" /></a>
              <a href="https://github.com/RishabhTyagii" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition"><Github className="w-4 h-4" /></a>
              <a href="https://www.instagram.com/its._.rishabh._" target="_blank" rel="noreferrer" className="hover:text-rose-500 transition"><Instagram className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Tarun Tyagi */}
          <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-4 text-center">
            <img
              src="https://yourbaazar.s3.ap-south-1.amazonaws.com/tarun.jpg"
              alt="Tarun Tyagi"
              className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
            />
            <div>
              <h3 className="text-lg font-black text-slate-900">Tarun Tyagi</h3>
              <p className="text-xs font-bold text-purple-600 uppercase tracking-wider">Co-Founder & CEO</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Engineering graduate with passion for business strategy and marketing. Drives the growth and vision of YourBaazar.
            </p>
            <div className="flex justify-center gap-3 pt-2 text-slate-400">
              <a href="https://www.linkedin.com/in/tarun-tyagi-2b6984356" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition"><Linkedin className="w-4 h-4" /></a>
              <a href="https://x.com/TarunTyagi4883" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition"><Twitter className="w-4 h-4" /></a>
              <a href="https://github.com/tarun1372" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition"><Github className="w-4 h-4" /></a>
              <a href="https://www.instagram.com/tarun_tyagi_jii" target="_blank" rel="noreferrer" className="hover:text-rose-500 transition"><Instagram className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-8 sm:p-12 text-center space-y-4 shadow-xl">
        <h2 className="text-2xl sm:text-4xl font-black">Ready to Join the YourBaazar Community?</h2>
        <p className="text-blue-100 text-xs sm:text-sm max-w-xl mx-auto">
          Whether you're looking to shop smart or start reselling, we've got you covered with our powerful platform.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Link href="/" className="px-6 py-3 bg-white text-slate-900 font-extrabold rounded-2xl text-xs shadow hover:bg-slate-100 transition">
            Start Shopping
          </Link>
          <Link href="/seller" className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-extrabold rounded-2xl text-xs border border-white/30 backdrop-blur transition">
            Become a Seller
          </Link>
        </div>
      </section>
    </div>
  );
}
