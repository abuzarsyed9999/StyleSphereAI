// src/context/CartContext.jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
} from "react";

// --- Constants ---
const STORAGE_KEY = "stylesphere_cart_v1";
const GST_RATE = 0.18; // 18% GST
const FREE_SHIPPING_THRESHOLD = 5000; // Free shipping above ₹5000
const STANDARD_SHIPPING_COST = 500;

// --- Initial State ---
const initialState = {
  items: [],
  isOpen: false,
  isLoading: true, // For hydration check
};

// --- Reducer Actions ---
const cartReducer = (state, action) => {
  switch (action.type) {
    case "LOAD_CART":
      return { ...state, items: action.payload, isLoading: false };

    case "ADD_ITEM": {
      const { product, quantity, variant } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) =>
          item.id === product.id &&
          item.variant?.size === variant?.size &&
          item.variant?.color === variant?.color,
      );

      let newItems;
      if (existingIndex > -1) {
        // Update quantity if variant matches
        newItems = state.items.map((item, index) =>
          index === existingIndex
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + quantity,
                  product.stock || 99,
                ),
              }
            : item,
        );
      } else {
        // Add new item
        newItems = [
          ...state.items,
          {
            ...product,
            quantity,
            variant,
            addedAt: new Date().toISOString(),
          },
        ];
      }
      return { ...state, items: newItems, isOpen: true };
    }

    case "REMOVE_ITEM": {
      const { id, variant } = action.payload;
      return {
        ...state,
        items: state.items.filter(
          (item) =>
            !(
              item.id === id &&
              item.variant?.size === variant?.size &&
              item.variant?.color === variant?.color
            ),
        ),
      };
    }

    case "UPDATE_QUANTITY": {
      const { id, variant, quantity } = action.payload;
      if (quantity < 1) {
        // If quantity goes below 1, remove item
        return {
          ...state,
          items: state.items.filter(
            (item) =>
              !(
                item.id === id &&
                item.variant?.size === variant?.size &&
                item.variant?.color === variant?.color
              ),
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id &&
          item.variant?.size === variant?.size &&
          item.variant?.color === variant?.color
            ? { ...item, quantity: Math.min(quantity, item.stock || 99) }
            : item,
        ),
      };
    }

    case "CLEAR_CART":
      return { ...state, items: [] };

    case "TOGGLE_CART":
      return { ...state, isOpen: !state.isOpen };

    case "OPEN_CART":
      return { ...state, isOpen: true };

    case "CLOSE_CART":
      return { ...state, isOpen: false };

    default:
      return state;
  }
};

// --- Context Creation ---
const CartContext = createContext(null);

// --- Provider Component ---
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // 1. Hydration: Load cart from localStorage on mount (Client-side only)
  useEffect(() => {
    const savedCart = localStorage.getItem(STORAGE_KEY);
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        dispatch({ type: "LOAD_CART", payload: parsed });
      } catch (error) {
        console.error("Failed to parse cart from localStorage", error);
        localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: "LOAD_CART", payload: [] });
      }
    } else {
      dispatch({ type: "LOAD_CART", payload: [] });
    }
  }, []);

  // 2. Persistence: Save to localStorage whenever items change
  useEffect(() => {
    if (!state.isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    }
  }, [state.items, state.isLoading]);

  // 3. Calculations (Memoized for Performance)
  const cartSummary = useMemo(() => {
    const subtotal = state.items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );
    const shipping =
      subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
    const tax = subtotal * GST_RATE;
    const total = subtotal + shipping + tax;
    const itemCount = state.items.reduce((acc, item) => acc + item.quantity, 0);

    return { subtotal, shipping, tax, total, itemCount };
  }, [state.items]);

  // 4. Action Wrappers
  const addToCart = (product, quantity = 1, variant = {}) => {
    dispatch({ type: "ADD_ITEM", payload: { product, quantity, variant } });
  };

  const removeFromCart = (id, variant) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id, variant } });
  };

  const updateQuantity = (id, variant, quantity) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, variant, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const toggleCart = () => {
    dispatch({ type: "TOGGLE_CART" });
  };

  const openCart = () => {
    dispatch({ type: "OPEN_CART" });
  };

  const closeCart = () => {
    dispatch({ type: "CLOSE_CART" });
  };

  // 5. Delivery Estimation (Amazon/Flipkart Style)
  const getEstimatedDelivery = () => {
    const date = new Date();
    date.setDate(date.getDate() + 3); // Standard 3 days
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  const value = {
    ...state,
    ...cartSummary,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    getEstimatedDelivery,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// --- Custom Hook ---
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
