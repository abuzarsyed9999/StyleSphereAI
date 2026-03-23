// src/context/WishlistContext.jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from "react";

const STORAGE_KEY = "stylesphere_wishlist_v1";

const initialState = {
  items: [],
  isLoading: true,
};

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case "LOAD_WISHLIST":
      return { ...state, items: action.payload, isLoading: false };

    case "TOGGLE_ITEM": {
      const { product } = action.payload;
      if (!product?.id) {
        console.warn("⚠️ toggleWishlist: product missing id", product);
        return state;
      }

      const productId = String(product.id);
      const existingIndex = state.items.findIndex(
        (item) => String(item.id) === productId,
      );

      if (existingIndex > -1) {
        const newItems = state.items.filter(
          (item) => String(item.id) !== productId,
        );
        return { ...state, items: newItems };
      } else {
        return {
          ...state,
          items: [
            ...state.items,
            {
              ...product,
              id: productId,
              addedAt: new Date().toISOString(),
            },
          ],
        };
      }
    }

    case "REMOVE_ITEM": {
      const { id } = action.payload;
      if (!id) return state;
      return {
        ...state,
        items: state.items.filter((item) => String(item.id) !== String(id)),
      };
    }

    case "CLEAR_WISHLIST":
      return { ...state, items: [] };

    case "MOVE_TO_CART": {
      const { id } = action.payload;
      if (!id) return state;
      return {
        ...state,
        items: state.items.filter((item) => String(item.id) !== String(id)),
      };
    }

    default:
      return state;
  }
};

export const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const normalized = parsed.map((item) => ({
          ...item,
          id: String(item.id),
        }));
        dispatch({ type: "LOAD_WISHLIST", payload: normalized });
      } else {
        dispatch({ type: "LOAD_WISHLIST", payload: [] });
      }
    } catch (error) {
      console.error("Failed to load wishlist:", error);
      dispatch({ type: "LOAD_WISHLIST", payload: [] });
    }
  }, []);

  // Save to localStorage when items change
  useEffect(() => {
    if (typeof window === "undefined" || state.isLoading) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch (error) {
      console.error("Failed to save wishlist:", error);
    }
  }, [state.items, state.isLoading]);

  const toggleWishlist = useCallback((product) => {
    if (!product?.id) {
      console.warn("⚠️ toggleWishlist called without product.id", product);
      return;
    }
    console.log("✅ toggleWishlist:", product.id, product.name);
    dispatch({ type: "TOGGLE_ITEM", payload: { product } });
  }, []);

  const removeFromWishlist = useCallback((id) => {
    if (!id) return;
    dispatch({ type: "REMOVE_ITEM", payload: { id: String(id) } });
  }, []);

  const clearWishlist = useCallback(() => {
    dispatch({ type: "CLEAR_WISHLIST" });
  }, []);

  const moveToCart = useCallback((product, addToCartFn) => {
    if (!product?.id) return;
    if (addToCartFn) {
      addToCartFn(product, 1, product.variant || {});
    }
    dispatch({ type: "MOVE_TO_CART", payload: { id: String(product.id) } });
  }, []);

  const isInWishlist = useCallback(
    (productId) => {
      if (!productId) return false;
      const idStr = String(productId);
      return state.items.some((item) => String(item.id) === idStr);
    },
    [state.items],
  );

  const value = useMemo(
    () => ({
      ...state,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      moveToCart,
      isInWishlist,
      wishlistCount: state.items.length,
    }),
    [
      state,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      moveToCart,
      isInWishlist,
    ],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};
