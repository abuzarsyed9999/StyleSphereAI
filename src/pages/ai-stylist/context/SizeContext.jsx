// src/pages/ai-stylist/context/SizeContext.jsx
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
  SET_MEASUREMENTS: "SET_MEASUREMENTS",
  SET_BODY_PROFILE: "SET_BODY_PROFILE",
  SET_SIZE_HISTORY: "SET_SIZE_HISTORY",
  ADD_TO_HISTORY: "ADD_TO_HISTORY",
  SET_PREDICTIONS: "SET_PREDICTIONS",
  ADD_PREDICTION: "ADD_PREDICTION",
  SET_SAVED_SIZES: "SET_SAVED_SIZES",
  ADD_TO_SAVED: "ADD_TO_SAVED",
  REMOVE_FROM_SAVED: "REMOVE_FROM_SAVED",
  SET_PREFERENCES: "SET_PREFERENCES",
  UPDATE_PREFERENCES: "UPDATE_PREFERENCES",
  CLEAR_STATE: "CLEAR_STATE",
};

// Initial state
const initialState = {
  measurements: null,
  bodyProfile: null,
  sizeHistory: [],
  predictions: {},
  savedSizes: [],
  loading: false,
  error: null,
  preferences: {
    unit: "cm",
    fitPreference: "regular",
    sizeSystem: "IN",
  },
};

// Reducer
const sizeReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACTION_TYPES.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case ACTION_TYPES.SET_MEASUREMENTS:
      return { ...state, measurements: action.payload };

    case ACTION_TYPES.SET_BODY_PROFILE:
      return { ...state, bodyProfile: action.payload };

    case ACTION_TYPES.SET_SIZE_HISTORY:
      return { ...state, sizeHistory: action.payload };

    case ACTION_TYPES.ADD_TO_HISTORY:
      return {
        ...state,
        sizeHistory: [action.payload, ...state.sizeHistory].slice(0, 50),
      };

    case ACTION_TYPES.SET_PREDICTIONS:
      return { ...state, predictions: action.payload };

    case ACTION_TYPES.ADD_PREDICTION:
      return {
        ...state,
        predictions: {
          ...state.predictions,
          [action.payload.productId]: action.payload,
        },
      };

    case ACTION_TYPES.SET_SAVED_SIZES:
      return { ...state, savedSizes: action.payload };

    case ACTION_TYPES.ADD_TO_SAVED:
      return {
        ...state,
        savedSizes: [action.payload, ...state.savedSizes],
      };

    case ACTION_TYPES.REMOVE_FROM_SAVED:
      return {
        ...state,
        savedSizes: state.savedSizes.filter((s) => s.id !== action.payload),
      };

    case ACTION_TYPES.SET_PREFERENCES:
      return { ...state, preferences: action.payload };

    case ACTION_TYPES.UPDATE_PREFERENCES:
      return {
        ...state,
        preferences: { ...state.preferences, ...action.payload },
      };

    case ACTION_TYPES.CLEAR_STATE:
      return initialState;

    default:
      return state;
  }
};

// Create context
const SizeContext = createContext();

// Provider component
export const SizeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(sizeReducer, initialState);
  const { user } = useAuth();

  // Helper function to save to localStorage
  const saveToLocalStorage = useCallback(
    (key, data) => {
      if (user) {
        localStorage.setItem(`${key}_${user.id}`, JSON.stringify(data));
      }
    },
    [user],
  );

  // Load user data - DEFINED FIRST
  const loadUserData = useCallback(() => {
    if (!user) return;

    try {
      // Load measurements
      const measurements = localStorage.getItem(`measurements_${user.id}`);
      if (measurements) {
        dispatch({
          type: ACTION_TYPES.SET_MEASUREMENTS,
          payload: JSON.parse(measurements),
        });
      }

      // Load body profile
      const profile = localStorage.getItem(`body_profile_${user.id}`);
      if (profile) {
        dispatch({
          type: ACTION_TYPES.SET_BODY_PROFILE,
          payload: JSON.parse(profile),
        });
      }

      // Load size history
      const history = localStorage.getItem(`size_history_${user.id}`);
      if (history) {
        dispatch({
          type: ACTION_TYPES.SET_SIZE_HISTORY,
          payload: JSON.parse(history),
        });
      }

      // Load saved sizes
      const saved = localStorage.getItem(`saved_sizes_${user.id}`);
      if (saved) {
        dispatch({
          type: ACTION_TYPES.SET_SAVED_SIZES,
          payload: JSON.parse(saved),
        });
      }

      // Load preferences
      const prefs = localStorage.getItem(`size_prefs_${user.id}`);
      if (prefs) {
        dispatch({
          type: ACTION_TYPES.SET_PREFERENCES,
          payload: JSON.parse(prefs),
        });
      }
    } catch (error) {
      dispatch({
        type: ACTION_TYPES.SET_ERROR,
        payload: "Failed to load size data",
      });
    }
  }, [user, dispatch]);

  // Load data when user changes - USED AFTER DEFINITION
  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      dispatch({ type: ACTION_TYPES.CLEAR_STATE });
    }
  }, [user, loadUserData]);

  // Actions
  const setLoading = useCallback((loading) => {
    dispatch({ type: ACTION_TYPES.SET_LOADING, payload: loading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: ACTION_TYPES.SET_ERROR, payload: error });
  }, []);

  const saveMeasurements = useCallback(
    (measurements) => {
      dispatch({ type: ACTION_TYPES.SET_MEASUREMENTS, payload: measurements });
      saveToLocalStorage("measurements", measurements);
    },
    [saveToLocalStorage],
  );

  const saveBodyProfile = useCallback(
    (profile) => {
      dispatch({ type: ACTION_TYPES.SET_BODY_PROFILE, payload: profile });
      saveToLocalStorage("body_profile", profile);
    },
    [saveToLocalStorage],
  );

  const addToHistory = useCallback(
    (entry) => {
      const updated = [entry, ...state.sizeHistory].slice(0, 50);
      dispatch({ type: ACTION_TYPES.ADD_TO_HISTORY, payload: entry });
      saveToLocalStorage("size_history", updated);
    },
    [state.sizeHistory, saveToLocalStorage],
  );

  const addPrediction = useCallback(
    (prediction) => {
      dispatch({ type: ACTION_TYPES.ADD_PREDICTION, payload: prediction });

      // Also save to localStorage (as part of predictions object)
      const updated = {
        ...state.predictions,
        [prediction.productId]: prediction,
      };
      saveToLocalStorage("size_predictions", updated);
    },
    [state.predictions, saveToLocalStorage],
  );

  const saveSize = useCallback(
    (size) => {
      const savedSize = {
        id: Date.now(),
        ...size,
        savedAt: new Date().toISOString(),
      };

      const updated = [savedSize, ...state.savedSizes];
      dispatch({ type: ACTION_TYPES.ADD_TO_SAVED, payload: savedSize });
      saveToLocalStorage("saved_sizes", updated);
    },
    [state.savedSizes, saveToLocalStorage],
  );

  const removeSavedSize = useCallback(
    (sizeId) => {
      const updated = state.savedSizes.filter((s) => s.id !== sizeId);
      dispatch({ type: ACTION_TYPES.REMOVE_FROM_SAVED, payload: sizeId });
      saveToLocalStorage("saved_sizes", updated);
    },
    [state.savedSizes, saveToLocalStorage],
  );

  const updatePreferences = useCallback(
    (preferences) => {
      const updated = { ...state.preferences, ...preferences };
      dispatch({ type: ACTION_TYPES.UPDATE_PREFERENCES, payload: preferences });
      saveToLocalStorage("size_prefs", updated);
    },
    [state.preferences, saveToLocalStorage],
  );

  // ✅ MOVED UP: Determine brand fit - defined BEFORE predictSize
  const determineBrandFit = useCallback((brand, size) => {
    const brandFits = {
      "H&M": "True to size",
      Zara: "Size up",
      "Levi's": "True to size",
      Bata: "True to size",
      Nike: "Size down",
      Adidas: "True to size",
      Manyavar: "True to size",
      Arrow: "True to size",
    };

    return brandFits[brand] || "True to size";
  }, []);

  // ✅ MOVED UP: Get BMI category - defined BEFORE calculateBMI
  const getBMICategory = useCallback((bmi) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Overweight";
    return "Obese";
  }, []);

  // Predict size for product - now can safely use determineBrandFit
  const predictSize = useCallback(
    (product) => {
      if (!state.measurements) {
        setError("Please enter your measurements first");
        return null;
      }

      let predictedSize = "";
      let confidence = 0;
      let alternatives = [];

      // Simple prediction logic based on measurements
      if (product.category === "shirts" || product.category === "tops") {
        const chest = state.measurements.chest || 96;
        if (chest < 88) predictedSize = "XS";
        else if (chest < 92) predictedSize = "S";
        else if (chest < 96) predictedSize = "M";
        else if (chest < 100) predictedSize = "L";
        else if (chest < 104) predictedSize = "XL";
        else predictedSize = "XXL";

        confidence = 94;
        alternatives = ["M", "L"];
      } else if (
        product.category === "jeans" ||
        product.category === "bottoms"
      ) {
        const waist = state.measurements.waist || 82;
        if (waist < 71) predictedSize = "28";
        else if (waist < 76) predictedSize = "30";
        else if (waist < 81) predictedSize = "32";
        else if (waist < 86) predictedSize = "34";
        else if (waist < 91) predictedSize = "36";
        else predictedSize = "38";

        confidence = 91;
        alternatives = ["32", "34"];
      } else if (product.category === "footwear") {
        const footLength = state.measurements.foot_length || 26;
        if (footLength < 24) predictedSize = "6";
        else if (footLength < 25) predictedSize = "7";
        else if (footLength < 26) predictedSize = "8";
        else if (footLength < 27) predictedSize = "9";
        else if (footLength < 28) predictedSize = "10";
        else predictedSize = "11";

        confidence = 93;
        alternatives = ["8", "9"];
      } else {
        predictedSize = "M";
        confidence = 75;
        alternatives = ["S", "L"];
      }

      const prediction = {
        productId: product.id,
        productName: product.name,
        predictedSize,
        confidence,
        alternatives,
        timestamp: new Date().toISOString(),
        brandFit: determineBrandFit(product.brand, predictedSize), // ✅ Now works!
      };

      addPrediction(prediction);
      return prediction;
    },
    [state.measurements, addPrediction, setError, determineBrandFit], // ✅ Added dependency
  );

  // Record fit feedback
  const recordFitFeedback = useCallback(
    (product, size, fit, notes = "") => {
      const entry = {
        id: Date.now(),
        productId: product.id,
        productName: product.name,
        brand: product.brand,
        category: product.category,
        size,
        fit,
        notes,
        date: new Date().toISOString().split("T")[0],
      };

      addToHistory(entry);
      return entry;
    },
    [addToHistory],
  );

  // Calculate BMI - now can safely use getBMICategory
  const calculateBMI = useCallback(() => {
    if (!state.measurements?.height || !state.measurements?.weight) return null;

    const heightInM = state.measurements.height / 100;
    const bmi = state.measurements.weight / (heightInM * heightInM);

    return {
      value: bmi.toFixed(1),
      category: getBMICategory(bmi), // ✅ Now works!
    };
  }, [state.measurements, getBMICategory]); // ✅ Added dependency

  // Get size statistics
  const getSizeStats = useCallback(() => {
    const perfectFits = state.sizeHistory.filter(
      (h) => h.fit === "perfect",
    ).length;
    const tightFits = state.sizeHistory.filter((h) => h.fit === "tight").length;
    const looseFits = state.sizeHistory.filter((h) => h.fit === "loose").length;

    return {
      total: state.sizeHistory.length,
      perfectFits,
      tightFits,
      looseFits,
      accuracy:
        state.sizeHistory.length > 0
          ? ((perfectFits / state.sizeHistory.length) * 100).toFixed(1)
          : 0,
    };
  }, [state.sizeHistory]);

  const value = {
    ...state,
    setLoading,
    setError,
    saveMeasurements,
    saveBodyProfile,
    addToHistory,
    addPrediction,
    saveSize,
    removeSavedSize,
    updatePreferences,
    predictSize,
    recordFitFeedback,
    calculateBMI,
    getSizeStats,
  };

  return <SizeContext.Provider value={value}>{children}</SizeContext.Provider>;
};

// Custom hook to use the context
export const useSize = () => {
  const context = useContext(SizeContext);
  if (!context) {
    throw new Error("useSize must be used within a SizeProvider");
  }
  return context;
};
