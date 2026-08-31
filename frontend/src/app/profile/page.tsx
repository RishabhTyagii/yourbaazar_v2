"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import {
  User, Mail, Phone, MapPin, Wallet, ShieldCheck, Plus, Trash2,
  Edit2, Package, Heart, LogOut, CheckCircle2, ChevronRight
} from "lucide-react";

interface Address {
  id: number;
  full_name: string;
  phone_number: string;
  address_line1: string;
  city: string;
  state: string;
  postal_code: string;
  is_default: boolean;
}

export default function ProfilePage() {
  const { user, isLoggedIn, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"profile" | "addresses" | "wallet">("profile");

  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      full_name: "Rishabh Tyagi",
      phone_number: "+91 98765 43210",
      address_line1: "B-402, Royal Palms Residency, Sector 62",
      city: "Noida",
      state: "Uttar Pradesh",
      postal_code: "201301",
      is_default: true,
    },
  ]);

  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    full_name: "",
    phone_number: "",
    address_line1: "",
    city: "",
    state: "",
    postal_code: "",
  });

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.full_name || !newAddr.address_line1 || !newAddr.city) return;
    const newAddressItem: Address = {
      id: Date.now(),
      ...newAddr,
      is_default: addresses.length === 0,
    };
    setAddresses([...addresses, newAddressItem]);
    setIsAddingAddress(false);
    setNewAddr({ full_name: "", phone_number: "", address_line1: "", city: "", state: "", postal_code: "" });
  };

  const handleDeleteAddress = (id: number) => {
    setAddresses(addresses.filter((a) => a.id !== id));
  };

  const handleSetDefault = (id: number) => {
    setAddresses(addresses.map((a) => ({ ...a, is_default: a.id === id })));
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
          <User className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-slate-900">Please Sign In</h2>
        <p className="text-xs text-slate-500">Sign in to view your profile, addresses and wallet balance.</p>
        <Link href="/login" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg">
          Sign In Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <nav className="text-xs text-slate-400 flex items-center gap-1.5 bg-white rounded-2xl px-4 py-3 border border-slate-100 shadow-sm">
        <Link href="/" className="hover:text-blue-600 font-semibold transition">Home</Link>
        <span>/</span>
        <span className="text-slate-700 font-bold">My Account</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar Nav */}
        <aside className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm space-y-4 h-fit">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-lg flex items-center justify-center shadow-md">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-slate-900 truncate">{user?.name}</p>
              <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-1 text-xs font-bold text-slate-700">
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === "profile" ? "bg-blue-600 text-white shadow-md" : "hover:bg-slate-50"
              }`}
            >
              <User className="w-4 h-4" /> Personal Info
            </button>
            <button
              onClick={() => setActiveTab("addresses")}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === "addresses" ? "bg-blue-600 text-white shadow-md" : "hover:bg-slate-50"
              }`}
            >
              <MapPin className="w-4 h-4" /> Delivery Addresses ({addresses.length})
            </button>
            <button
              onClick={() => setActiveTab("wallet")}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                activeTab === "wallet" ? "bg-blue-600 text-white shadow-md" : "hover:bg-slate-50"
              }`}
            >
              <Wallet className="w-4 h-4" /> YourBaazar Wallet
            </button>
            <Link
              href="/orders"
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl hover:bg-slate-50 transition"
            >
              <Package className="w-4 h-4 text-blue-600" /> My Orders
            </Link>
            <Link
              href="/wishlist"
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl hover:bg-slate-50 transition"
            >
              <Heart className="w-4 h-4 text-rose-500" /> My Wishlist
            </Link>
            <button
              onClick={logout}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 transition pt-2 border-t border-slate-100"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <main className="md:col-span-3 space-y-6">
          {/* Tab 1: Profile Info */}
          {activeTab === "profile" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">Personal Profile</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 font-bold uppercase mb-1">Full Name</label>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800">
                    {user?.name}
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase mb-1">Email Address</label>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800">
                    {user?.email}
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase mb-1">Account Status</label>
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl font-bold text-emerald-700 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Verified Customer
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold uppercase mb-1">Security</label>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl font-bold text-blue-700 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" /> 256-bit Encrypted
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Addresses */}
          {activeTab === "addresses" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-lg font-black text-slate-900">Saved Delivery Addresses</h2>
                <button
                  onClick={() => setIsAddingAddress(!isAddingAddress)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Add New Address
                </button>
              </div>

              {isAddingAddress && (
                <form onSubmit={handleAddAddress} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                  <h3 className="text-xs font-black uppercase text-slate-800">Add New Address</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <input
                      type="text" placeholder="Full Name" required value={newAddr.full_name}
                      onChange={(e) => setNewAddr({ ...newAddr, full_name: e.target.value })}
                      className="p-2.5 bg-white border border-slate-200 rounded-xl font-medium"
                    />
                    <input
                      type="tel" placeholder="Phone Number" required value={newAddr.phone_number}
                      onChange={(e) => setNewAddr({ ...newAddr, phone_number: e.target.value })}
                      className="p-2.5 bg-white border border-slate-200 rounded-xl font-medium"
                    />
                    <input
                      type="text" placeholder="House / Flat / Street / Area" required value={newAddr.address_line1}
                      onChange={(e) => setNewAddr({ ...newAddr, address_line1: e.target.value })}
                      className="sm:col-span-2 p-2.5 bg-white border border-slate-200 rounded-xl font-medium"
                    />
                    <input
                      type="text" placeholder="City" required value={newAddr.city}
                      onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                      className="p-2.5 bg-white border border-slate-200 rounded-xl font-medium"
                    />
                    <input
                      type="text" placeholder="State" required value={newAddr.state}
                      onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                      className="p-2.5 bg-white border border-slate-200 rounded-xl font-medium"
                    />
                    <input
                      type="text" placeholder="PIN Code" required value={newAddr.postal_code}
                      onChange={(e) => setNewAddr({ ...newAddr, postal_code: e.target.value })}
                      className="p-2.5 bg-white border border-slate-200 rounded-xl font-medium"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold">Save Address</button>
                    <button type="button" onClick={() => setIsAddingAddress(false)} className="px-4 py-2 bg-slate-200 text-slate-700 rounded-xl text-xs font-bold">Cancel</button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`p-4 rounded-2xl border-2 transition relative flex flex-col justify-between ${
                      addr.is_default ? "border-blue-600 bg-blue-50/20" : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-black text-slate-900">{addr.full_name}</span>
                        {addr.is_default && (
                          <span className="text-[10px] font-black bg-blue-600 text-white px-2 py-0.5 rounded-full">DEFAULT</span>
                        )}
                      </div>
                      <p className="text-slate-600">{addr.address_line1}</p>
                      <p className="text-slate-600">{addr.city}, {addr.state} - {addr.postal_code}</p>
                      <p className="text-slate-700 font-bold">📞 {addr.phone_number}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-3 text-[11px] font-bold">
                      {!addr.is_default && (
                        <button onClick={() => handleSetDefault(addr.id)} className="text-blue-600 hover:underline">
                          Set as Default
                        </button>
                      )}
                      <button onClick={() => handleDeleteAddress(addr.id)} className="text-rose-600 hover:underline flex items-center gap-1 ml-auto">
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Wallet */}
          {activeTab === "wallet" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">YourBaazar Wallet</h2>
              
              <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-950 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs text-blue-200 font-bold uppercase tracking-wider">Available Balance</span>
                  <p className="text-3xl sm:text-4xl font-black">₹1,500.00</p>
                  <p className="text-[11px] text-emerald-300 font-semibold">100% usable on all products & flash deals</p>
                </div>
                <button className="px-5 py-2.5 bg-white text-blue-950 font-black rounded-xl text-xs shadow-md hover:bg-blue-50 transition">
                  + Add Money
                </button>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase text-slate-800">Recent Transactions</h3>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="p-3.5 bg-white flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-800">Welcome Cashback Credit</p>
                      <p className="text-[10px] text-slate-400">28 Aug 2026, 11:30 AM</p>
                    </div>
                    <span className="font-black text-emerald-600">+₹500.00</span>
                  </div>
                  <div className="p-3.5 bg-white flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-800">Festive Deposit</p>
                      <p className="text-[10px] text-slate-400">25 Aug 2026, 04:15 PM</p>
                    </div>
                    <span className="font-black text-emerald-600">+₹1,000.00</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
