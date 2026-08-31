import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "YourBaazar | Sell & Shop Online with YourBaazar Marketplace India",
  description:
    "India's premier D2C e-commerce platform and seller portal. Shop top fashion, streetwear, kitchen appliances & sneakers with fast delivery and 0% first month seller fees.",
  keywords: [
    "YourBaazar", "Yourbaazar Seller", "Yourbaazar Seller Hub", "Yourbaazar Seller Portal",
    "Sell on Yourbaazar", "Online Shopping India", "D2C Marketplace India", "Streetwear India",
    "Kitchen Appliances", "Sneakers India", "Seller Dashboard India", "Fast Delivery E-commerce"
  ],
  metadataBase: new URL("https://yourbaazarseller.shop"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "YourBaazar Marketplace & Seller Hub",
    description: "Shop top fashion & appliances or register as a YourBaazar seller to reach millions across India with 7-day payouts.",
    url: "https://yourbaazarseller.shop",
    siteName: "YourBaazar",
    images: [
      {
        url: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200",
        width: 1200,
        height: 630,
        alt: "YourBaazar E-Commerce Platform",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YourBaazar | Fast, Modern E-Commerce Platform",
    description: "Sell online or shop high-quality fashion & appliances on YourBaazar India.",
    images: ["https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLdOrg = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "YourBaazar",
  url: "https://yourbaazarseller.shop/",
  logo: "https://yourbaazarseller.shop/static/icon/logo.png",
  founders: [
    { "@type": "Person", name: "Rishabh Tyagi", jobTitle: "Co-Founder & CTO" },
    { "@type": "Person", name: "Tarun Tyagi", jobTitle: "Co-Founder & CEO" }
  ],
  sameAs: [
    "https://www.facebook.com/yourbaazar",
    "https://twitter.com/yourbaazar",
    "https://www.linkedin.com/company/yourbaazar",
    "https://www.instagram.com/yourbaazar"
  ]
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I register as a Yourbaazar Seller?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Go to Yourbaazar Seller Hub and click on 'Register as Seller'. Provide your GST details, bank account information, and product details to start selling."
      }
    },
    {
      "@type": "Question",
      name: "What is the Yourbaazar Seller Hub?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yourbaazar Seller Hub is an online portal for sellers where you can manage products, upload inventory, track orders, and grow your sales in India."
      }
    },
    {
      "@type": "Question",
      name: "Why should I sell on Yourbaazar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Selling on Yourbaazar gives you access to millions of customers, easy payment settlements, real-time sales tracking, and a powerful seller dashboard."
      }
    }
  ]
};

import MobileBottomNav from "@/components/MobileBottomNav";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-slate-50 text-slate-900">
        <Providers>
          <Navbar />
          <main className="flex-1 w-full max-w-[1920px] mx-auto px-2 sm:px-4 lg:px-6 py-3 sm:py-6 pb-16 sm:pb-6">
            {children}
          </main>
          <MobileBottomNav />
          <footer className="bg-slate-900 text-slate-400 text-xs py-10 border-t border-slate-800 mt-12">
            <div className="max-w-[1720px] mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
                <div className="space-y-3">
                  <h4 className="text-white font-black uppercase text-[11px] tracking-wider">YourBaazar</h4>
                  <div className="space-y-2">
                    <a href="/about" className="block hover:text-white transition">About Us</a>
                    <a href="/contact" className="block hover:text-white transition">Contact Us</a>
                    <a href="/delivery-info" className="block hover:text-white transition">Delivery Information</a>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="text-white font-black uppercase text-[11px] tracking-wider">Legal</h4>
                  <div className="space-y-2">
                    <a href="/terms" className="block hover:text-white transition">Terms & Conditions</a>
                    <a href="/privacy" className="block hover:text-white transition">Privacy Policy</a>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="text-white font-black uppercase text-[11px] tracking-wider">Customer</h4>
                  <div className="space-y-2">
                    <a href="/orders" className="block hover:text-white transition">My Orders</a>
                    <a href="/wishlist" className="block hover:text-white transition">My Wishlist</a>
                    <a href="/cart" className="block hover:text-white transition">My Cart</a>
                    <a href="/support" className="block hover:text-white transition">Support Tracker</a>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="text-white font-black uppercase text-[11px] tracking-wider">Sell on YourBaazar</h4>
                  <div className="space-y-2">
                    <a href="/seller" className="block hover:text-white transition">Become a Seller</a>
                    <a href="/seller/login" className="block hover:text-white transition">Seller Login</a>
                    <a href="/seller/register" className="block hover:text-white transition">Register as Seller</a>
                    <a href="/admin/login" className="block hover:text-white transition text-slate-400">Admin Login</a>
                    <a href="http://localhost:8000/admin" target="_blank" rel="noreferrer" className="block hover:text-amber-300 transition text-amber-400 font-bold">Django Admin Panel (8000)</a>
                  </div>
                </div>
              </div>
              <div className="border-t border-slate-800 pt-6 text-center">
                <p className="text-slate-300 font-bold">YourBaazar — India&apos;s D2C Marketplace</p>
                <p className="mt-1">&copy; 2026 YourBaazar E-Commerce Pvt Ltd. Founded by Rishabh Tyagi &amp; Tarun Tyagi. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
