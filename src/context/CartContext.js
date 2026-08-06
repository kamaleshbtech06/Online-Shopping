import React, { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

const COUPONS = {
  WELCOME10: 0.1,
  MAKER15: 0.15,
};

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [coupon, setCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  const addToCart = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { product, qty }];
    });
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQty = (productId, qty) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, qty } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
    setCoupon(null);
  };

  const applyCoupon = (code) => {
    const key = code.trim().toUpperCase();
    if (COUPONS[key]) {
      setCoupon({ code: key, discount: COUPONS[key] });
      setCouponError("");
    } else {
      setCoupon(null);
      setCouponError("That code isn't valid.");
    }
  };

  const count = useMemo(
    () => items.reduce((sum, i) => sum + i.qty, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.qty * i.product.price, 0),
    [items]
  );

  const discount = coupon ? subtotal * coupon.discount : 0;
  const shipping = items.length === 0 || subtotal - discount >= 100 ? 0 : 8;
  const total = subtotal - discount + shipping;

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    count,
    subtotal,
    coupon,
    couponError,
    applyCoupon,
    discount,
    shipping,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
