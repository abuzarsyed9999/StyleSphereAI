import { createContext, useContext, useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════
   StyleSphere — WishlistContext.jsx
   Global wishlist state. Wraps entire app in App.jsx.

   Usage:
     const { ids, items, toggle, isWishlisted,
             clearWishlist, count } = useWishlist();
═══════════════════════════════════════════════════ */

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved =
        typeof window !== "undefined" && localStorage.getItem("ss_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toastMsg, setToastMsg] = useState(null);

  /* Persist */
  useEffect(() => {
    try {
      localStorage.setItem("ss_wishlist", JSON.stringify(items));
    } catch {}
  }, [items]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  /* Toggle: pass full product object */
  const toggle = (product) => {
    const exists = items.some((i) => i.id === product.id);
    if (exists) {
      setItems((w) => w.filter((i) => i.id !== product.id));
      showToast(`Removed from wishlist`);
    } else {
      setItems((w) => [...w, product]);
      showToast(`${product.name} saved to wishlist`);
    }
  };

  /* Toggle by id only (when full product not available) */
  const toggleById = (id, productData) => {
    const exists = items.some((i) => i.id === id);
    if (exists) {
      setItems((w) => w.filter((i) => i.id !== id));
    } else if (productData) {
      setItems((w) => [...w, productData]);
    }
  };

  const isWishlisted = (id) => items.some((i) => i.id === id);
  const clearWishlist = () => setItems([]);
  const ids = items.map((i) => i.id);
  const count = items.length;

  return (
    <WishlistContext.Provider
      value={{
        items,
        ids,
        count,
        toggle,
        toggleById,
        isWishlisted,
        clearWishlist,
        toastMsg,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
