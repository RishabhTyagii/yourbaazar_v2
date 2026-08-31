"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Upload, Plus, Trash2, CheckCircle2, AlertCircle, ArrowLeft,
  Package, ShieldCheck, Sparkles, Layers, Palette, DollarSign
} from "lucide-react";
import { CATEGORIES_DATA } from "@/data/mockProducts";

interface SizeVariant {
  size: string;
  stock: number;
  price_before_discount: number;
  discount: number;
  price_after_discount: number;
  price_we_buy: number;
}

interface ColorVariant {
  color_name: string;
  color_code: string;
  image_main: string;
  image1: string;
  image2: string;
  image3: string;
  variants: SizeVariant[];
}

export default function NewProductListingPage() {
  const router = useRouter();

  // Step 1: Category hierarchy selection
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES_DATA[0].slug);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(
    CATEGORIES_DATA[0].subcategories[0]?.slug || ""
  );
  const [selectedProductType, setSelectedProductType] = useState<string>(
    CATEGORIES_DATA[0].subcategories[0]?.product_types[0]?.slug || ""
  );

  // Step 2: Basic info
  const [basicInfo, setBasicInfo] = useState({
    name: "",
    brand: "",
    sku: `YB-${Math.floor(1000 + Math.random() * 9000)}`,
    short_description: "",
    description: "",
    hsn_code: "6203",
    shipping_charge: 0,
    length_cm: 10,
    width_cm: 10,
    height_cm: 5,
    weight_kg: 0.5,
    cod_available: true,
  });

  // Step 3 & 4: Colors & Size Variants
  const [colors, setColors] = useState<ColorVariant[]>([
    {
      color_name: "Vintage Indigo",
      color_code: "#2d4a7a",
      image_main: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800",
      image1: "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800",
      image2: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800",
      image3: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
      variants: [
        { size: "M", stock: 15, price_before_discount: 4999, discount: 60, price_after_discount: 1999, price_we_buy: 1100 },
        { size: "L", stock: 10, price_before_discount: 4999, discount: 60, price_after_discount: 1999, price_we_buy: 1100 },
      ],
    },
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Active Category & Subcategory objects
  const activeCat = CATEGORIES_DATA.find((c) => c.slug === selectedCategory);
  const activeSub = activeCat?.subcategories.find((s) => s.slug === selectedSubcategory);

  const handleCategoryChange = (catSlug: string) => {
    setSelectedCategory(catSlug);
    const cat = CATEGORIES_DATA.find((c) => c.slug === catSlug);
    const firstSub = cat?.subcategories[0];
    setSelectedSubcategory(firstSub?.slug || "");
    setSelectedProductType(firstSub?.product_types[0]?.slug || "");
  };

  const handleSubcategoryChange = (subSlug: string) => {
    setSelectedSubcategory(subSlug);
    const sub = activeCat?.subcategories.find((s) => s.slug === subSlug);
    setSelectedProductType(sub?.product_types[0]?.slug || "");
  };

  // Add Color
  const handleAddColor = () => {
    setColors([
      ...colors,
      {
        color_name: `Color Variant ${colors.length + 1}`,
        color_code: "#18181b",
        image_main: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
        image1: "",
        image2: "",
        image3: "",
        variants: [
          { size: "M", stock: 10, price_before_discount: 3999, discount: 50, price_after_discount: 1999, price_we_buy: 1000 },
        ],
      },
    ]);
  };

  // Remove Color
  const handleRemoveColor = (colorIdx: number) => {
    if (colors.length <= 1) return;
    setColors(colors.filter((_, idx) => idx !== colorIdx));
  };

  // Add Size to Color
  const handleAddSizeToColor = (colorIdx: number) => {
    const updated = [...colors];
    updated[colorIdx].variants.push({
      size: "XL",
      stock: 5,
      price_before_discount: 4999,
      discount: 60,
      price_after_discount: 1999,
      price_we_buy: 1100,
    });
    setColors(updated);
  };

  // Remove Size from Color
  const handleRemoveSize = (colorIdx: number, sizeIdx: number) => {
    const updated = [...colors];
    if (updated[colorIdx].variants.length <= 1) return;
    updated[colorIdx].variants = updated[colorIdx].variants.filter((_, idx) => idx !== sizeIdx);
    setColors(updated);
  };

  // Update Size details with live selling price calculation
  const handleSizeChange = (
    colorIdx: number,
    sizeIdx: number,
    field: keyof SizeVariant,
    val: any
  ) => {
    const updated = [...colors];
    const item = { ...updated[colorIdx].variants[sizeIdx], [field]: val };

    if (field === "price_before_discount" || field === "discount") {
      const mrp = Number(field === "price_before_discount" ? val : item.price_before_discount);
      const disc = Number(field === "discount" ? val : item.discount);
      item.price_after_discount = Math.round(mrp - (mrp * disc) / 100);
    }

    updated[colorIdx].variants[sizeIdx] = item;
    setColors(updated);
  };

  const handleSubmitProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto py-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/seller/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Merchant Studio
        </Link>
        <span className="text-[10px] font-black bg-blue-50 text-blue-700 px-3 py-1 rounded-full uppercase">
          AWS S3 CDN CDN-POWERED
        </span>
      </div>

      <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-8 rounded-3xl text-white shadow-xl space-y-2">
        <span className="text-xs font-black text-amber-300 uppercase tracking-widest flex items-center gap-1.5">
          <Sparkles className="w-4 h-4" /> Advanced Catalog Engine
        </span>
        <h1 className="text-2xl sm:text-3xl font-black">List New Product with Color & Size Matrix</h1>
        <p className="text-blue-200 text-xs sm:text-sm">
          Follow the exact 5-tier schema: Category &rarr; Subcategory &rarr; Product Type &rarr; Colors (4 Images) &rarr; Size Variants.
        </p>
      </div>

      {submitted ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-4 shadow-sm animate-in zoom-in-95">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full uppercase">
              STATUS: PENDING ADMIN CATALOG APPROVAL
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">Product Successfully Uploaded!</h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Your product <strong>"{basicInfo.name || "New Product"}"</strong> with {colors.length} color variants has been submitted for admin quality verification. It will go live once verified.
            </p>
          </div>
          <div className="pt-4 flex justify-center gap-3">
            <Link href="/seller/dashboard" className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl text-xs shadow hover:bg-blue-700">
              View in Merchant Studio
            </Link>
            <button onClick={() => setSubmitted(false)} className="px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-200">
              List Another Product
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmitProduct} className="space-y-8">
          {/* ── SECTION 1: 3-Tier Dynamic Cascading Category Hierarchy ── */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Layers className="w-5 h-5 text-blue-600" />
              <div>
                <h2 className="text-base font-black text-slate-900">1. Category Hierarchy Placement</h2>
                <p className="text-xs text-slate-500">Select where your product will appear in mega menus and filters.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-black text-slate-700 uppercase mb-1">Primary Category *</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none"
                >
                  {CATEGORIES_DATA.map((cat) => (
                    <option key={cat.id} value={cat.slug}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-black text-slate-700 uppercase mb-1">Subcategory *</label>
                <select
                  value={selectedSubcategory}
                  onChange={(e) => handleSubcategoryChange(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none"
                >
                  {activeCat?.subcategories.map((sub) => (
                    <option key={sub.id} value={sub.slug}>{sub.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-black text-slate-700 uppercase mb-1">Product Type *</label>
                <select
                  value={selectedProductType}
                  onChange={(e) => setSelectedProductType(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none"
                >
                  {activeSub?.product_types.map((type) => (
                    <option key={type.id} value={type.slug}>{type.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* ── SECTION 2: Basic Product Details & Dimensions ── */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Package className="w-5 h-5 text-indigo-600" />
              <div>
                <h2 className="text-base font-black text-slate-900">2. Product Specifications & Logistics</h2>
                <p className="text-xs text-slate-500">Provide product name, SKU, brand and parcel dimensions for courier freight.</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-black text-slate-700 uppercase mb-1">Product Title / Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vintage Washed Heavy Oversized Denim Jacket"
                    value={basicInfo.name}
                    onChange={(e) => setBasicInfo({ ...basicInfo, name: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-black text-slate-700 uppercase mb-1">Brand Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Roadster X"
                    value={basicInfo.brand}
                    onChange={(e) => setBasicInfo({ ...basicInfo, brand: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-black text-slate-700 uppercase mb-1">SKU / Item Code *</label>
                  <input
                    type="text"
                    required
                    value={basicInfo.sku}
                    onChange={(e) => setBasicInfo({ ...basicInfo, sku: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase font-bold focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-black text-slate-700 uppercase mb-1">HSN Code</label>
                  <input
                    type="text"
                    value={basicInfo.hsn_code}
                    onChange={(e) => setBasicInfo({ ...basicInfo, hsn_code: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-black text-slate-700 uppercase mb-1">Shipping Charge (₹0 for Free)</label>
                  <input
                    type="number"
                    value={basicInfo.shipping_charge}
                    onChange={(e) => setBasicInfo({ ...basicInfo, shipping_charge: Number(e.target.value) })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Parcel Dimensions for Shiprocket */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-black text-slate-800 uppercase tracking-wider block">
                  Shiprocket Logistics Package Dimensions
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500">Length (cm)</label>
                    <input
                      type="number"
                      value={basicInfo.length_cm}
                      onChange={(e) => setBasicInfo({ ...basicInfo, length_cm: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500">Width (cm)</label>
                    <input
                      type="number"
                      value={basicInfo.width_cm}
                      onChange={(e) => setBasicInfo({ ...basicInfo, width_cm: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500">Height (cm)</label>
                    <input
                      type="number"
                      value={basicInfo.height_cm}
                      onChange={(e) => setBasicInfo({ ...basicInfo, height_cm: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500">Weight (kg)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={basicInfo.weight_kg}
                      onChange={(e) => setBasicInfo({ ...basicInfo, weight_kg: Number(e.target.value) })}
                      className="w-full p-2 bg-white border border-slate-200 rounded-xl font-bold"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-black text-slate-700 uppercase mb-1">Detailed Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Material specs, weave, wash care, sizing instructions..."
                  value={basicInfo.description}
                  onChange={(e) => setBasicInfo({ ...basicInfo, description: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-600 focus:outline-none resize-none"
                />
              </div>
            </div>
          </div>

          {/* ── SECTION 3: Multi-Color Variants & 4 Image Photos ── */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-purple-600" /> 3. Color Variations & Multi-Image Gallery
                </h2>
                <p className="text-xs text-slate-500">Each color has 4 images (Main + 3 Gallery Angles) and its own size variants.</p>
              </div>

              <button
                type="button"
                onClick={handleAddColor}
                className="flex items-center gap-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add Color Option
              </button>
            </div>

            {colors.map((color, colorIdx) => (
              <div
                key={colorIdx}
                className="bg-white rounded-3xl border-2 border-purple-100 p-6 sm:p-8 shadow-sm space-y-6 relative"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full border-2 border-white shadow" style={{ backgroundColor: color.color_code }} />
                    <span className="font-black text-sm text-slate-900">Color Variant #{colorIdx + 1}: {color.color_name}</span>
                  </div>

                  {colors.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveColor(colorIdx)}
                      className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove Color
                    </button>
                  )}
                </div>

                {/* Color Name & Hex Code */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase mb-1">Color Name *</label>
                    <input
                      type="text"
                      required
                      value={color.color_name}
                      onChange={(e) => {
                        const updated = [...colors];
                        updated[colorIdx].color_name = e.target.value;
                        setColors(updated);
                      }}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase mb-1">Color Hex Code</label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={color.color_code}
                        onChange={(e) => {
                          const updated = [...colors];
                          updated[colorIdx].color_code = e.target.value;
                          setColors(updated);
                        }}
                        className="w-10 h-10 p-0.5 border border-slate-200 rounded-xl cursor-pointer"
                      />
                      <input
                        type="text"
                        value={color.color_code}
                        onChange={(e) => {
                          const updated = [...colors];
                          updated[colorIdx].color_code = e.target.value;
                          setColors(updated);
                        }}
                        className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                      />
                    </div>
                  </div>
                </div>

                {/* 4 Image URLs (Main + 3 Angles) */}
                <div className="space-y-2">
                  <label className="block text-xs font-black text-slate-800 uppercase">
                    4 High-Resolution Product Images (AWS S3 Image URLs) *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="block text-[11px] font-bold text-slate-500 mb-1">1. Main Cover Image *</span>
                      <input
                        type="text"
                        required
                        value={color.image_main}
                        onChange={(e) => {
                          const updated = [...colors];
                          updated[colorIdx].image_main = e.target.value;
                          setColors(updated);
                        }}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px]"
                      />
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold text-slate-500 mb-1">2. Side Angle Image</span>
                      <input
                        type="text"
                        value={color.image1}
                        onChange={(e) => {
                          const updated = [...colors];
                          updated[colorIdx].image1 = e.target.value;
                          setColors(updated);
                        }}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px]"
                      />
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold text-slate-500 mb-1">3. Back View Image</span>
                      <input
                        type="text"
                        value={color.image2}
                        onChange={(e) => {
                          const updated = [...colors];
                          updated[colorIdx].image2 = e.target.value;
                          setColors(updated);
                        }}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px]"
                      />
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold text-slate-500 mb-1">4. Fabric Detail Close-up</span>
                      <input
                        type="text"
                        value={color.image3}
                        onChange={(e) => {
                          const updated = [...colors];
                          updated[colorIdx].image3 = e.target.value;
                          setColors(updated);
                        }}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-[11px]"
                      />
                    </div>
                  </div>
                </div>

                {/* ── SIZE & STOCK & PRICING MATRIX FOR THIS COLOR ── */}
                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-800 uppercase flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-emerald-600" /> Size & Inventory Matrix for {color.color_name}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddSizeToColor(colorIdx)}
                      className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Size Option
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px]">
                        <tr>
                          <th className="p-2">Size</th>
                          <th className="p-2">Stock (Qty)</th>
                          <th className="p-2">MRP (₹)</th>
                          <th className="p-2">Discount %</th>
                          <th className="p-2">Selling Price (₹)</th>
                          <th className="p-2">Cost Price (₹)</th>
                          <th className="p-2">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {color.variants.map((v, sizeIdx) => (
                          <tr key={sizeIdx}>
                            <td className="p-2">
                              <input
                                type="text"
                                value={v.size}
                                onChange={(e) => handleSizeChange(colorIdx, sizeIdx, "size", e.target.value)}
                                className="w-16 p-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold uppercase text-center"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                value={v.stock}
                                onChange={(e) => handleSizeChange(colorIdx, sizeIdx, "stock", Number(e.target.value))}
                                className="w-20 p-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-center"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                value={v.price_before_discount}
                                onChange={(e) => handleSizeChange(colorIdx, sizeIdx, "price_before_discount", Number(e.target.value))}
                                className="w-24 p-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                value={v.discount}
                                onChange={(e) => handleSizeChange(colorIdx, sizeIdx, "discount", Number(e.target.value))}
                                className="w-16 p-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-center text-rose-600"
                              />
                            </td>
                            <td className="p-2">
                              <span className="font-black text-slate-900 text-sm">₹{v.price_after_discount}</span>
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                value={v.price_we_buy}
                                onChange={(e) => handleSizeChange(colorIdx, sizeIdx, "price_we_buy", Number(e.target.value))}
                                className="w-24 p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-500"
                              />
                            </td>
                            <td className="p-2">
                              {color.variants.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveSize(colorIdx, sizeIdx)}
                                  className="text-rose-500 hover:text-rose-700"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-xl shadow-blue-500/30 text-sm transition transform active:scale-95 disabled:opacity-70 flex items-center gap-2"
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Publish & Submit for Quality Review <CheckCircle2 className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
