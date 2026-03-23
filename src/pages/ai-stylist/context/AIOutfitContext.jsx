// src/pages/ai-stylist/context/AIOutfitContext.jsx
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
  SET_OUTFITS: "SET_OUTFITS",
  ADD_OUTFIT: "ADD_OUTFIT",
  UPDATE_OUTFIT: "UPDATE_OUTFIT",
  DELETE_OUTFIT: "DELETE_OUTFIT",
  SET_SAVED_OUTFITS: "SET_SAVED_OUTFITS",
  ADD_TO_SAVED: "ADD_TO_SAVED",
  REMOVE_FROM_SAVED: "REMOVE_FROM_SAVED",
  SET_HISTORY: "SET_HISTORY",
  ADD_TO_HISTORY: "ADD_TO_HISTORY",
  SET_CURRENT_OUTFIT: "SET_CURRENT_OUTFIT",
  SET_PREFERENCES: "SET_PREFERENCES",
  UPDATE_PREFERENCES: "UPDATE_PREFERENCES",
  SET_FILTERS: "SET_FILTERS",
  SET_PAGINATION: "SET_PAGINATION",
  CLEAR_STATE: "CLEAR_STATE",
};

// Initial state
const initialState = {
  outfits: [],
  savedOutfits: [],
  history: [],
  currentOutfit: null,
  preferences: {},
  loading: false,
  error: null,
  filters: {
    occasion: null,
    mood: null,
    weather: null,
    budget: null,
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
  },
};

// Reducer with safe handling
const aiOutfitReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACTION_TYPES.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case ACTION_TYPES.SET_OUTFITS:
      return {
        ...state,
        outfits: action.payload?.outfits || [],
        pagination: {
          ...state.pagination,
          total: action.payload?.total || 0,
        },
        loading: false,
      };

    case ACTION_TYPES.ADD_OUTFIT:
      return {
        ...state,
        outfits: [action.payload, ...state.outfits].filter(Boolean),
        loading: false,
      };

    case ACTION_TYPES.UPDATE_OUTFIT:
      return {
        ...state,
        outfits: state.outfits.map((o) =>
          o?.id === action.payload?.id ? { ...o, ...action.payload } : o,
        ),
        loading: false,
      };

    case ACTION_TYPES.DELETE_OUTFIT:
      return {
        ...state,
        outfits: state.outfits.filter((o) => o?.id !== action.payload),
        loading: false,
      };

    case ACTION_TYPES.SET_SAVED_OUTFITS:
      return { ...state, savedOutfits: action.payload || [] };

    case ACTION_TYPES.ADD_TO_SAVED:
      if (!action.payload) return state;
      if (state.savedOutfits.some((o) => o?.id === action.payload?.id)) {
        return state;
      }
      return {
        ...state,
        savedOutfits: [action.payload, ...state.savedOutfits],
      };

    case ACTION_TYPES.REMOVE_FROM_SAVED:
      return {
        ...state,
        savedOutfits: state.savedOutfits.filter(
          (o) => o?.id !== action.payload,
        ),
      };

    case ACTION_TYPES.SET_HISTORY:
      return { ...state, history: action.payload || [] };

    case ACTION_TYPES.ADD_TO_HISTORY:
      if (!action.payload) return state;
      return {
        ...state,
        history: [action.payload, ...state.history].slice(0, 20),
      };

    case ACTION_TYPES.SET_CURRENT_OUTFIT:
      return { ...state, currentOutfit: action.payload };

    case ACTION_TYPES.SET_PREFERENCES:
      return { ...state, preferences: action.payload || {} };

    case ACTION_TYPES.UPDATE_PREFERENCES:
      return {
        ...state,
        preferences: { ...state.preferences, ...action.payload },
      };

    case ACTION_TYPES.SET_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case ACTION_TYPES.SET_PAGINATION:
      return {
        ...state,
        pagination: { ...state.pagination, ...action.payload },
      };

    case ACTION_TYPES.CLEAR_STATE:
      return initialState;

    default:
      return state;
  }
};

// ✅ Create context with null default to prevent undefined errors
const AIOutfitContext = createContext(null);

// Provider component
export const AIOutfitProvider = ({ children }) => {
  const [state, dispatch] = useReducer(aiOutfitReducer, initialState);
  const { user } = useAuth();

  // Helper function to save to localStorage with error handling
  const saveToLocalStorage = useCallback(
    (key, data) => {
      if (!user) return;
      try {
        localStorage.setItem(`${key}_${user.id}`, JSON.stringify(data));
      } catch (e) {
        console.warn(`localStorage save failed for ${key}:`, e);
      }
    },
    [user],
  );

  // Load user data
  const loadUserData = useCallback(() => {
    if (!user) return;

    try {
      // Load saved outfits
      const saved = localStorage.getItem(`saved_outfits_${user.id}`);
      if (saved) {
        dispatch({
          type: ACTION_TYPES.SET_SAVED_OUTFITS,
          payload: JSON.parse(saved),
        });
      }

      // Load history
      const history = localStorage.getItem(`outfit_history_${user.id}`);
      if (history) {
        dispatch({
          type: ACTION_TYPES.SET_HISTORY,
          payload: JSON.parse(history),
        });
      }

      // Load preferences
      const prefs = localStorage.getItem(`outfit_prefs_${user.id}`);
      if (prefs) {
        dispatch({
          type: ACTION_TYPES.SET_PREFERENCES,
          payload: JSON.parse(prefs),
        });
      }
    } catch (error) {
      console.error("Load user data error:", error);
      dispatch({
        type: ACTION_TYPES.SET_ERROR,
        payload: "Failed to load user data",
      });
    }
  }, [user]);

  // Load data when user changes
  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      dispatch({ type: ACTION_TYPES.CLEAR_STATE });
    }
  }, [user, loadUserData]);

  // Check if outfit is saved
  const isSaved = useCallback(
    (outfitId) => {
      if (!outfitId) return false;
      return state.savedOutfits?.some((o) => o?.id === outfitId) || false;
    },
    [state.savedOutfits],
  );

  // Get outfit by ID
  const getOutfitById = useCallback(
    (outfitId) => {
      if (!outfitId) return null;
      return (
        state.outfits?.find((o) => o?.id === outfitId) ||
        state.savedOutfits?.find((o) => o?.id === outfitId) ||
        null
      );
    },
    [state.outfits, state.savedOutfits],
  );

  // Actions
  const setLoading = useCallback((loading) => {
    dispatch({ type: ACTION_TYPES.SET_LOADING, payload: loading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: ACTION_TYPES.SET_ERROR, payload: error });
  }, []);

  const setOutfits = useCallback((outfits, total) => {
    dispatch({
      type: ACTION_TYPES.SET_OUTFITS,
      payload: { outfits: outfits || [], total: total || 0 },
    });
  }, []);

  const addOutfit = useCallback((outfit) => {
    if (!outfit) return;
    dispatch({ type: ACTION_TYPES.ADD_OUTFIT, payload: outfit });
  }, []);

  const updateOutfit = useCallback((outfit) => {
    if (!outfit?.id) return;
    dispatch({ type: ACTION_TYPES.UPDATE_OUTFIT, payload: outfit });
  }, []);

  const deleteOutfit = useCallback((outfitId) => {
    if (!outfitId) return;
    dispatch({ type: ACTION_TYPES.DELETE_OUTFIT, payload: outfitId });
  }, []);

  const addToSaved = useCallback(
    (outfit) => {
      if (!outfit) return;
      if (state.savedOutfits?.some((o) => o?.id === outfit.id)) {
        return;
      }
      const updated = [outfit, ...(state.savedOutfits || [])];
      dispatch({ type: ACTION_TYPES.ADD_TO_SAVED, payload: outfit });
      saveToLocalStorage("saved_outfits", updated);
    },
    [state.savedOutfits, saveToLocalStorage],
  );

  const removeFromSaved = useCallback(
    (outfitId) => {
      if (!outfitId) return;
      const updated = (state.savedOutfits || []).filter(
        (o) => o?.id !== outfitId,
      );
      dispatch({ type: ACTION_TYPES.REMOVE_FROM_SAVED, payload: outfitId });
      saveToLocalStorage("saved_outfits", updated);
    },
    [state.savedOutfits, saveToLocalStorage],
  );

  const addToHistory = useCallback(
    (outfit) => {
      if (!outfit) return;
      const updated = [outfit, ...(state.history || [])].slice(0, 20);
      dispatch({ type: ACTION_TYPES.ADD_TO_HISTORY, payload: outfit });
      saveToLocalStorage("outfit_history", updated);
    },
    [state.history, saveToLocalStorage],
  );

  const setCurrentOutfit = useCallback((outfit) => {
    dispatch({ type: ACTION_TYPES.SET_CURRENT_OUTFIT, payload: outfit });
  }, []);

  const setPreferences = useCallback(
    (preferences) => {
      const prefs = preferences || {};
      dispatch({ type: ACTION_TYPES.SET_PREFERENCES, payload: prefs });
      saveToLocalStorage("outfit_prefs", prefs);
    },
    [saveToLocalStorage],
  );

  const updatePreferences = useCallback(
    (updates) => {
      if (!updates) return;
      const updated = { ...(state.preferences || {}), ...updates };
      dispatch({ type: ACTION_TYPES.UPDATE_PREFERENCES, payload: updates });
      saveToLocalStorage("outfit_prefs", updated);
    },
    [state.preferences, saveToLocalStorage],
  );

  const setFilters = useCallback((filters) => {
    dispatch({ type: ACTION_TYPES.SET_FILTERS, payload: filters || {} });
  }, []);

  const setPagination = useCallback((pagination) => {
    dispatch({ type: ACTION_TYPES.SET_PAGINATION, payload: pagination || {} });
  }, []);

  const clearState = useCallback(() => {
    dispatch({ type: ACTION_TYPES.CLEAR_STATE });
  }, []);

  // Reset filters helper
  const clearFilters = useCallback(() => {
    dispatch({ type: ACTION_TYPES.SET_FILTERS, payload: initialState.filters });
  }, []);

  // Reset pagination helper
  const resetPagination = useCallback(() => {
    dispatch({
      type: ACTION_TYPES.SET_PAGINATION,
      payload: initialState.pagination,
    });
  }, []);

  const value = {
    // State
    outfits: state.outfits || [],
    savedOutfits: state.savedOutfits || [],
    history: state.history || [],
    currentOutfit: state.currentOutfit,
    preferences: state.preferences || {},
    loading: state.loading,
    error: state.error,
    filters: state.filters || {},
    pagination: state.pagination || {},
    // Actions
    setLoading,
    setError,
    setOutfits,
    addOutfit,
    updateOutfit,
    deleteOutfit,
    addToSaved,
    removeFromSaved,
    addToHistory,
    setCurrentOutfit,
    setPreferences,
    updatePreferences,
    setFilters,
    setPagination,
    clearState,
    clearFilters,
    resetPagination,
    // Utilities
    isSaved,
    getOutfitById,
  };

  return (
    <AIOutfitContext.Provider value={value}>
      {children}
    </AIOutfitContext.Provider>
  );
};

// ✅ PRIMARY HOOK - useAIOutfit (matches import in AIWardrobe.jsx)
export const useAIOutfit = () => {
  const context = useContext(AIOutfitContext);
  if (!context) {
    throw new Error("useAIOutfit must be used within an AIOutfitProvider");
  }
  return context;
};

// ✅ ALIAS HOOK - useAIOutfitContext (for compatibility with other files)
export const useAIOutfitContext = useAIOutfit;

export default AIOutfitContext;
