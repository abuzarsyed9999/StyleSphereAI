// src/pages/ai-stylist/context/WardrobeContext.jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import { useAuth } from "../../../context/AuthContext";

// Action types
const ACTION_TYPES = {
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  SET_ITEMS: "SET_ITEMS",
  ADD_ITEM: "ADD_ITEM",
  UPDATE_ITEM: "UPDATE_ITEM",
  DELETE_ITEM: "DELETE_ITEM",
  SET_FILTERED_ITEMS: "SET_FILTERED_ITEMS",
  SET_CATEGORIES: "SET_CATEGORIES",
  SET_SELECTED_CATEGORY: "SET_SELECTED_CATEGORY",
  SET_SEARCH_QUERY: "SET_SEARCH_QUERY",
  SET_SORT_BY: "SET_SORT_BY",
  SET_FILTERS: "SET_FILTERS",
  UPDATE_STATS: "UPDATE_STATS",
  CLEAR_STATE: "CLEAR_STATE",
};

// Initial state
const initialState = {
  items: [],
  filteredItems: [],
  categories: [],
  selectedCategory: "all",
  searchQuery: "",
  sortBy: "recent",
  filters: {},
  stats: {
    totalItems: 0,
    totalValue: 0,
    mostWorn: null,
    categories: {},
    seasons: {},
    occasions: {},
  },
  loading: false,
  error: null,
};

// Reducer
const wardrobeReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACTION_TYPES.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case ACTION_TYPES.SET_ITEMS:
      return { ...state, items: action.payload };

    case ACTION_TYPES.ADD_ITEM:
      return { ...state, items: [action.payload, ...state.items] };

    case ACTION_TYPES.UPDATE_ITEM:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item,
        ),
      };

    case ACTION_TYPES.DELETE_ITEM:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case ACTION_TYPES.SET_FILTERED_ITEMS:
      return { ...state, filteredItems: action.payload };

    case ACTION_TYPES.SET_CATEGORIES:
      return { ...state, categories: action.payload };

    case ACTION_TYPES.SET_SELECTED_CATEGORY:
      return { ...state, selectedCategory: action.payload };

    case ACTION_TYPES.SET_SEARCH_QUERY:
      return { ...state, searchQuery: action.payload };

    case ACTION_TYPES.SET_SORT_BY:
      return { ...state, sortBy: action.payload };

    case ACTION_TYPES.SET_FILTERS:
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case ACTION_TYPES.UPDATE_STATS:
      return { ...state, stats: action.payload };

    case ACTION_TYPES.CLEAR_STATE:
      return initialState;

    default:
      return state;
  }
};

// Create context with default value to prevent undefined errors
const WardrobeContext = createContext(null);

// Provider component
export const WardrobeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(wardrobeReducer, initialState);
  const { user } = useAuth();

  // Helper function to save to localStorage
  const saveToLocalStorage = useCallback(
    (key, data) => {
      if (user) {
        try {
          localStorage.setItem(`${key}_${user.id}`, JSON.stringify(data));
        } catch (e) {
          console.warn("localStorage save failed:", e);
        }
      }
    },
    [user],
  );

  // Generate sample items
  const generateSampleItems = useCallback(() => {
    return [
      {
        id: 1,
        name: "White Linen Shirt",
        brand: "H&M",
        category: "tops",
        subCategory: "shirts",
        size: "M",
        color: "white",
        price: 1299,
        purchaseDate: "2024-01-15",
        wearCount: 12,
        lastWorn: "2024-03-10",
        image:
          "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        favorite: true,
        season: "summer",
        occasions: ["casual", "office"],
        tags: ["linen", "breathable"],
      },
      {
        id: 2,
        name: "Slim Fit Jeans",
        brand: "Levi's",
        category: "bottoms",
        subCategory: "jeans",
        size: "32",
        color: "blue",
        price: 2499,
        purchaseDate: "2024-01-10",
        wearCount: 25,
        lastWorn: "2024-03-12",
        image:
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
        favorite: true,
        season: "all",
        occasions: ["casual", "weekend"],
        tags: ["denim", "comfortable"],
      },
      {
        id: 3,
        name: "Black Formal Shoes",
        brand: "Bata",
        category: "footwear",
        subCategory: "formal",
        size: "9",
        color: "black",
        price: 1899,
        purchaseDate: "2024-02-01",
        wearCount: 8,
        lastWorn: "2024-03-05",
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        favorite: false,
        season: "all",
        occasions: ["formal", "office"],
        tags: ["leather", "formal"],
      },
      {
        id: 4,
        name: "Maroon Kurta",
        brand: "Manyavar",
        category: "ethnic",
        subCategory: "kurta",
        size: "L",
        color: "maroon",
        price: 2999,
        purchaseDate: "2024-02-15",
        wearCount: 5,
        lastWorn: "2024-02-28",
        image:
          "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        favorite: true,
        season: "festival",
        occasions: ["festival", "wedding"],
        tags: ["traditional", "ethnic"],
      },
      {
        id: 5,
        name: "Leather Jacket",
        brand: "Zara",
        category: "outerwear",
        subCategory: "jacket",
        size: "L",
        color: "brown",
        price: 3999,
        purchaseDate: "2024-01-20",
        wearCount: 3,
        lastWorn: "2024-02-15",
        image:
          "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
        favorite: true,
        season: "winter",
        occasions: ["party", "casual"],
        tags: ["leather", "stylish"],
      },
    ];
  }, []);

  // Load wardrobe
  const loadWardrobe = useCallback(() => {
    if (!user) return;

    dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });

    try {
      const saved = localStorage.getItem(`wardrobe_${user.id}`);
      if (saved) {
        const items = JSON.parse(saved);
        dispatch({ type: ACTION_TYPES.SET_ITEMS, payload: items });
      } else {
        const sampleItems = generateSampleItems();
        dispatch({ type: ACTION_TYPES.SET_ITEMS, payload: sampleItems });
        try {
          localStorage.setItem(
            `wardrobe_${user.id}`,
            JSON.stringify(sampleItems),
          );
        } catch (e) {
          console.warn("localStorage init failed:", e);
        }
      }

      const categories = localStorage.getItem(`wardrobe_categories_${user.id}`);
      if (categories) {
        dispatch({
          type: ACTION_TYPES.SET_CATEGORIES,
          payload: JSON.parse(categories),
        });
      }
    } catch (error) {
      console.error("Load wardrobe error:", error);
      dispatch({
        type: ACTION_TYPES.SET_ERROR,
        payload: "Failed to load wardrobe",
      });
    } finally {
      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
    }
  }, [user, generateSampleItems]);

  // Filter and sort items
  const filterAndSortItems = useCallback(() => {
    let filtered = [...state.items];

    if (state.selectedCategory !== "all") {
      filtered = filtered.filter(
        (item) => item.category === state.selectedCategory,
      );
    }

    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.brand.toLowerCase().includes(query) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(query)),
      );
    }

    Object.entries(state.filters).forEach(([key, value]) => {
      if (value && Array.isArray(value) && value.length > 0) {
        filtered = filtered.filter((item) => value.includes(item[key]));
      }
    });

    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case "recent":
          return new Date(b.purchaseDate) - new Date(a.purchaseDate);
        case "price-high":
          return b.price - a.price;
        case "price-low":
          return a.price - b.price;
        case "wearCount":
          return b.wearCount - a.wearCount;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    dispatch({ type: ACTION_TYPES.SET_FILTERED_ITEMS, payload: filtered });
  }, [
    state.items,
    state.selectedCategory,
    state.searchQuery,
    state.sortBy,
    state.filters,
  ]);

  // Calculate stats
  const calculateStats = useCallback(() => {
    const items = state.items;
    const totalItems = items.length;
    const totalValue = items.reduce((sum, item) => sum + (item.price || 0), 0);

    const mostWorn = items.reduce(
      (max, item) =>
        (item.wearCount || 0) > (max?.wearCount || 0) ? item : max,
      null,
    );

    const categories = {};
    const seasons = {};
    const occasions = {};

    items.forEach((item) => {
      categories[item.category] = (categories[item.category] || 0) + 1;
      if (item.season) {
        seasons[item.season] = (seasons[item.season] || 0) + 1;
      }
      item.occasions?.forEach((occ) => {
        occasions[occ] = (occasions[occ] || 0) + 1;
      });
    });

    dispatch({
      type: ACTION_TYPES.UPDATE_STATS,
      payload: {
        totalItems,
        totalValue,
        mostWorn,
        categories,
        seasons,
        occasions,
      },
    });
  }, [state.items]);

  // Load data when user changes
  useEffect(() => {
    if (user) {
      loadWardrobe();
    } else {
      dispatch({ type: ACTION_TYPES.CLEAR_STATE });
    }
  }, [user, loadWardrobe]);

  // Filter and sort when dependencies change
  useEffect(() => {
    if (state.items.length > 0) {
      filterAndSortItems();
      calculateStats();
    }
  }, [
    state.items,
    state.selectedCategory,
    state.searchQuery,
    state.sortBy,
    state.filters,
    filterAndSortItems,
    calculateStats,
  ]);

  // Actions
  const setLoading = useCallback((loading) => {
    dispatch({ type: ACTION_TYPES.SET_LOADING, payload: loading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: ACTION_TYPES.SET_ERROR, payload: error });
  }, []);

  const addItem = useCallback(
    (item) => {
      const newItem = {
        ...item,
        id: item.id || Date.now(),
        wearCount: item.wearCount || 0,
        purchaseDate:
          item.purchaseDate || new Date().toISOString().split("T")[0],
      };

      const updated = [newItem, ...state.items];
      dispatch({ type: ACTION_TYPES.ADD_ITEM, payload: newItem });
      saveToLocalStorage("wardrobe", updated);
      return newItem;
    },
    [state.items, saveToLocalStorage],
  );

  const updateItem = useCallback(
    (itemId, updates) => {
      const updated = state.items.map((item) =>
        item.id === itemId ? { ...item, ...updates } : item,
      );
      dispatch({
        type: ACTION_TYPES.UPDATE_ITEM,
        payload: { id: itemId, ...updates },
      });
      saveToLocalStorage("wardrobe", updated);
    },
    [state.items, saveToLocalStorage],
  );

  const deleteItem = useCallback(
    (itemId) => {
      const updated = state.items.filter((item) => item.id !== itemId);
      dispatch({ type: ACTION_TYPES.DELETE_ITEM, payload: itemId });
      saveToLocalStorage("wardrobe", updated);
    },
    [state.items, saveToLocalStorage],
  );

  const incrementWear = useCallback(
    (itemId) => {
      const item = state.items.find((i) => i.id === itemId);
      if (item) {
        updateItem(itemId, {
          wearCount: (item.wearCount || 0) + 1,
          lastWorn: new Date().toISOString().split("T")[0],
        });
      }
    },
    [state.items, updateItem],
  );

  const toggleFavorite = useCallback(
    (itemId) => {
      const item = state.items.find((i) => i.id === itemId);
      if (item) {
        updateItem(itemId, { favorite: !item.favorite });
      }
    },
    [state.items, updateItem],
  );

  const setSelectedCategory = useCallback((category) => {
    dispatch({ type: ACTION_TYPES.SET_SELECTED_CATEGORY, payload: category });
  }, []);

  const setSearchQuery = useCallback((query) => {
    dispatch({ type: ACTION_TYPES.SET_SEARCH_QUERY, payload: query });
  }, []);

  const setSortBy = useCallback((sort) => {
    dispatch({ type: ACTION_TYPES.SET_SORT_BY, payload: sort });
  }, []);

  const setFilters = useCallback((filters) => {
    dispatch({ type: ACTION_TYPES.SET_FILTERS, payload: filters });
  }, []);

  const clearFilters = useCallback(() => {
    dispatch({ type: ACTION_TYPES.SET_FILTERS, payload: {} });
    dispatch({ type: ACTION_TYPES.SET_SELECTED_CATEGORY, payload: "all" });
    dispatch({ type: ACTION_TYPES.SET_SEARCH_QUERY, payload: "" });
    dispatch({ type: ACTION_TYPES.SET_SORT_BY, payload: "recent" });
  }, []);

  const value = {
    // State
    items: state.items,
    filteredItems: state.filteredItems,
    categories: state.categories,
    selectedCategory: state.selectedCategory,
    searchQuery: state.searchQuery,
    sortBy: state.sortBy,
    filters: state.filters,
    stats: state.stats,
    loading: state.loading,
    error: state.error,
    // Actions
    setLoading,
    setError,
    addItem,
    updateItem,
    deleteItem,
    incrementWear,
    toggleFavorite,
    setSelectedCategory,
    setSearchQuery,
    setSortBy,
    setFilters,
    clearFilters,
    refresh: loadWardrobe,
  };

  return (
    <WardrobeContext.Provider value={value}>
      {children}
    </WardrobeContext.Provider>
  );
};

// ✅ PRIMARY HOOK - useWardrobe (matches import in AIWardrobe.jsx)
export const useWardrobe = () => {
  const context = useContext(WardrobeContext);
  if (!context) {
    throw new Error("useWardrobe must be used within a WardrobeProvider");
  }
  return context;
};

// ✅ ALIAS HOOK - useWardrobeContext (for compatibility with other files)
export const useWardrobeContext = useWardrobe;

export default WardrobeContext;
