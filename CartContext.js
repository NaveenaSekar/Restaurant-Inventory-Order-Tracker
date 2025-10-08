import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

const STORAGE_KEY = 'jn_crafts_cart_v1';

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      setItems(raw ? JSON.parse(raw) : []);
    } catch {
      setItems([]);
    }
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const addItem = (product, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((p) => p.id === product.id);
      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeItem = (productId) => {
    setItems((prev) => prev.filter((p) => p.id !== productId));
  };

  const setQuantity = (productId, quantity) => {
    setItems((prev) => prev.map((p) => (p.id === productId ? { ...p, quantity } : p)));
  };

  const clear = () => {
    setItems([]);
  };

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
    const total = subtotal + shipping;
    const count = items.reduce((sum, p) => sum + p.quantity, 0);
    return { subtotal, shipping, total, count };
  }, [items]);

  const value = { items, addItem, removeItem, setQuantity, clear, totals };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;


