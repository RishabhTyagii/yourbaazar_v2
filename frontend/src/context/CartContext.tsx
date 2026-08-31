"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { cartApi } from "@/lib/api";

export interface CartItem {
  id: string; // unique composite key: `${productId}-${colorId}-${variantId}`
  productId: number;
  slug: string;
  name: string;
  brand: string;
  colorId: number;
  colorName: string;
  colorImage: string;
  variantId: number;
  size: string;
  quantity: number;
  price: number; // selling price
  mrp: number; // original price
  discount: number;
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  cartMrpTotal: number;
  cartSavings: number;
  deliveryCharge: number;
  grandTotal: number;
  addToCart: (item: Omit<CartItem, "id">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { token, isLoggedIn } = useAuth();

  // Load from localStorage on initial render
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ybz_cart");
      if (saved) {
        setCartItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
    }
  }, []);

  // Save to localStorage whenever cartItems changes
  useEffect(() => {
    try {
      localStorage.setItem("ybz_cart", JSON.stringify(cartItems));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [cartItems]);

  const addToCart = (newItem: Omit<CartItem, "id">) => {
    const compositeId = `${newItem.productId}-${newItem.colorId}-${newItem.variantId}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === compositeId);
      if (existing) {
        return prev.map((item) =>
          item.id === compositeId
            ? { ...item, quantity: item.quantity + (newItem.quantity || 1) }
            : item
        );
      }
      return [...prev, { ...newItem, id: compositeId }];
    });

    // Optionally sync with backend if token exists
    if (token && isLoggedIn) {
      cartApi.add(token, newItem.productId, newItem.colorId, newItem.variantId, newItem.quantity).catch(() => {});
    }
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartMrpTotal = cartItems.reduce((acc, item) => acc + item.mrp * item.quantity, 0);
  const cartSavings = Math.max(0, cartMrpTotal - cartTotal);
  const deliveryCharge = cartTotal >= 2600 || cartTotal === 0 ? 0 : 99;
  const grandTotal = cartTotal + deliveryCharge;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        cartMrpTotal,
        cartSavings,
        deliveryCharge,
        grandTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
