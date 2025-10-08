import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const STORAGE_KEY = 'jn_crafts_favorites_v1';
  const [favoriteItems, setFavoriteItems] = useState([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      setFavoriteItems(raw ? JSON.parse(raw) : []);
    } catch {
      setFavoriteItems([]);
    }
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteItems));
    } catch {}
  }, [favoriteItems]);

  const addFavorite = (product) => {
    setFavoriteItems((prev) => {
      if (prev.some((p) => p.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  const removeFavorite = (productId) => {
    setFavoriteItems((prev) => prev.filter((p) => p.id !== productId));
  };

  const toggleFavorite = (product) => {
    setFavoriteItems((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const value = useMemo(() => ({
    items: favoriteItems,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    count: favoriteItems.length,
    has: (id) => favoriteItems.some((p) => p.id === id)
  }), [favoriteItems]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
};


