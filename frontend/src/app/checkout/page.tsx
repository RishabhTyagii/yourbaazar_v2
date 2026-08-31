"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, CreditCard, Wallet, Truck, CheckCircle2, ArrowRight } from "lucide-react";
import { fetchApi } from "@/lib/api";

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

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "RAZORPAY" | "WALLET">("COD");
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState<any>(null);

  useEffect(() => {
    // Load customer addresses
    fetchApi<Address[]>("/auth/addresses")
      .then((data) => {
        setAddresses(data);
        if (data.length > 0) {
          const def = data.find((a) => a.is_default) || data[0];
          setSelectedAddressId(def.id);
        }
      })
      .catch(() => {});

    // Load Razorpay script dynamically
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handlePlaceOrder = async () => {
    if (!selectedAddressId && addresses.length > 0) {
      alert("Please select a delivery address.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetchApi<{ order: any; razorpay: any }>("/orders/checkout", {
        method: "POST",
        body: JSON.stringify({
          address_id: selectedAddressId,
          payment_method: paymentMethod,
          address_line1: "Default delivery address",
          city: "New Delhi",
          postal_code: "110001",
        }),
      });

      if (paymentMethod === "RAZORPAY" && response.razorpay) {
        // Open Razorpay Modal
        const options = {
          key: response.razorpay.key_id,
          amount: response.razorpay.amount,
          currency: "INR",
          name: "YourBaazar",
          description: `Order #${response.order.order_number}`,
          order_id: response.razorpay.razorpay_order_id,
          handler: async (rzpRes: any) => {
            try {
              await fetchApi("/orders/verify-payment", {
                method: "POST",
                body: JSON.stringify({
                  order_id: response.order.id,
                  razorpay_order_id: rzpRes.razorpay_order_id,
                  razorpay_payment_id: rzpRes.razorpay_payment_id,
                  razorpay_signature: rzpRes.razorpay_signature,
                }),
              });
              setOrderPlaced(response.order);
            } catch (err) {
              alert("Payment verification failed. Please contact support.");
            }
          },
          prefill: {
            name: response.order.customer_name,
            email: response.order.customer_email,
            contact: response.order.customer_phone,
          },
          theme: { color: "#2563eb" },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        setOrderPlaced(response.order);
      }
    } catch (err: any) {
      alert(err.message || "Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="max-w-xl mx-auto my-12 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center space-y-6">
        <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900">Order Placed Successfully!</h1>
          <p className="text-sm text-slate-500">Order Number: <strong>{orderPlaced.order_number}</strong></p>
          <p className="text-xs text-slate-400">Tracking ID: {orderPlaced.tracking_id}</p>
        </div>
        <button
          onClick={() => router.push("/orders")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition"
        >
          View My Orders
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-black text-slate-900">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Steps */}
        <div className="md:col-span-2 space-y-6">
          {/* Step 1: Address */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" /> 1. Delivery Address
            </h2>

            {addresses.length === 0 ? (
              <div className="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl">
                No saved address found. Primary profile address will be used automatically.
              </div>
            ) : (
              <div className="space-y-2">
                {addresses.map((a) => (
                  <label
                    key={a.id}
                    className={`block p-4 rounded-2xl border cursor-pointer transition ${
                      selectedAddressId === a.id
                        ? "border-blue-600 bg-blue-50/50"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddressId === a.id}
                        onChange={() => setSelectedAddressId(a.id)}
                        className="text-blue-600"
                      />
                      <div>
                        <p className="font-bold text-sm text-slate-800">{a.full_name}</p>
                        <p className="text-xs text-slate-500">
                          {a.address_line1}, {a.city}, {a.state} - {a.postal_code}
                        </p>
                        <p className="text-xs text-slate-500">Phone: {a.phone_number}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Step 2: Payment Method */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-600" /> 2. Payment Method
            </h2>

            <div className="space-y-2">
              {[
                { id: "COD", label: "Cash on Delivery (COD)", desc: "Pay with cash at your doorstep", icon: Truck },
                { id: "RAZORPAY", label: "Online Payment (Razorpay / UPI / Cards)", desc: "100% Secure 256-bit encryption", icon: CreditCard },
                { id: "WALLET", label: "YourBaazar Wallet", desc: "Instant checkout with available wallet balance", icon: Wallet },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`block p-4 rounded-2xl border cursor-pointer transition ${
                    paymentMethod === opt.id
                      ? "border-blue-600 bg-blue-50/50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id as any)}
                      className="text-blue-600"
                    />
                    <opt.icon className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-bold text-sm text-slate-800">{opt.label}</p>
                      <p className="text-xs text-slate-500">{opt.desc}</p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order Placement Action */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm h-fit space-y-6">
          <h2 className="text-lg font-bold text-slate-900">Review & Place Order</h2>
          <div className="bg-slate-50 p-4 rounded-2xl text-xs text-slate-600 space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Safe & Encrypted Checkout</span>
            </div>
            <p>By placing your order, you agree to YourBaazar Terms & Conditions.</p>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
          >
            {loading ? "Processing..." : "Confirm & Place Order"} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
