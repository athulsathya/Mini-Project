import React, { createContext, useContext, useState, useEffect } from "react";
const CartContext = createContext();
export const useCart = () => useContext(CartContext);
const CART_KEY = "fo_cart_v1";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(CART_KEY);
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, { ...product, qty: 1, addedAt: Date.now() }]);
  };
  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((p, idx) => idx !== id));
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, setCart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
