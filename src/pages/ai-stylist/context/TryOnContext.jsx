// src/pages/ai-stylist/context/TryOnContext.jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { useAuth } from "../../../context/AuthContext";

// Action types
const ACTION_TYPES = {
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  SET_CAMERA_ACTIVE: "SET_CAMERA_ACTIVE",
  SET_CAPTURED_IMAGE: "SET_CAPTURED_IMAGE",
  SET_PROCESSED_IMAGE: "SET_PROCESSED_IMAGE",
  SET_SELECTED_ITEM: "SET_SELECTED_ITEM",
  SET_HISTORY: "SET_HISTORY",
  ADD_TO_HISTORY: "ADD_TO_HISTORY",
  SET_SAVED_RESULTS: "SET_SAVED_RESULTS",
  ADD_TO_SAVED: "ADD_TO_SAVED",
  REMOVE_FROM_SAVED: "REMOVE_FROM_SAVED",
  SET_CREDITS: "SET_CREDITS",
  UPDATE_CREDITS: "UPDATE_CREDITS",
  UPDATE_SETTINGS: "UPDATE_SETTINGS",
  RESET_TRYON: "RESET_TRYON",
  CLEAR_STATE: "CLEAR_STATE",
};

// Initial state
const initialState = {
  cameraActive: false,
  capturedImage: null,
  processedImage: null,
  selectedItem: null,
  history: [],
  savedResults: [],
  credits: 10,
  loading: false,
  error: null,
  settings: {
    zoom: 1,
    rotation: 0,
    brightness: 100,
    contrast: 100,
    autoCapture: false,
    countdown: 3,
  },
};

// Reducer
const tryOnReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACTION_TYPES.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case ACTION_TYPES.SET_CAMERA_ACTIVE:
      return { ...state, cameraActive: action.payload };

    case ACTION_TYPES.SET_CAPTURED_IMAGE:
      return { ...state, capturedImage: action.payload };

    case ACTION_TYPES.SET_PROCESSED_IMAGE:
      return { ...state, processedImage: action.payload, loading: false };

    case ACTION_TYPES.SET_SELECTED_ITEM:
      return { ...state, selectedItem: action.payload };

    case ACTION_TYPES.SET_HISTORY:
      return { ...state, history: action.payload };

    case ACTION_TYPES.ADD_TO_HISTORY:
      return {
        ...state,
        history: [action.payload, ...state.history].slice(0, 20),
      };

    case ACTION_TYPES.SET_SAVED_RESULTS:
      return { ...state, savedResults: action.payload };

    case ACTION_TYPES.ADD_TO_SAVED:
      return {
        ...state,
        savedResults: [action.payload, ...state.savedResults],
      };

    case ACTION_TYPES.REMOVE_FROM_SAVED:
      return {
        ...state,
        savedResults: state.savedResults.filter((r) => r.id !== action.payload),
      };

    case ACTION_TYPES.SET_CREDITS:
      return { ...state, credits: action.payload };

    case ACTION_TYPES.UPDATE_CREDITS:
      return { ...state, credits: state.credits + action.payload };

    case ACTION_TYPES.UPDATE_SETTINGS:
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };

    case ACTION_TYPES.RESET_TRYON:
      return {
        ...state,
        capturedImage: null,
        processedImage: null,
        selectedItem: null,
      };

    case ACTION_TYPES.CLEAR_STATE:
      return initialState;

    default:
      return state;
  }
};

// Create context
const TryOnContext = createContext();

// Provider component
export const TryOnProvider = ({ children }) => {
  const [state, dispatch] = useReducer(tryOnReducer, initialState);
  const { user } = useAuth();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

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
      // Load history
      const history = localStorage.getItem(`tryon_history_${user.id}`);
      if (history) {
        dispatch({
          type: ACTION_TYPES.SET_HISTORY,
          payload: JSON.parse(history),
        });
      }

      // Load saved results
      const saved = localStorage.getItem(`tryon_saved_${user.id}`);
      if (saved) {
        dispatch({
          type: ACTION_TYPES.SET_SAVED_RESULTS,
          payload: JSON.parse(saved),
        });
      }

      // Load credits
      const credits = localStorage.getItem(`tryon_credits_${user.id}`);
      if (credits) {
        dispatch({
          type: ACTION_TYPES.SET_CREDITS,
          payload: parseInt(credits),
        });
      } else {
        // Default free credits
        dispatch({ type: ACTION_TYPES.SET_CREDITS, payload: 10 });
        localStorage.setItem(`tryon_credits_${user.id}`, "10");
      }
    } catch (error) {
      dispatch({
        type: ACTION_TYPES.SET_ERROR,
        payload: "Failed to load user data",
      });
    }
  }, [user, dispatch]);

  // Use effect to load data when user changes - USED AFTER DEFINITION
  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      dispatch({ type: ACTION_TYPES.CLEAR_STATE });
    }
  }, [user, loadUserData]);

  // Start camera
  const startCamera = useCallback(async (facingMode = "user") => {
    dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });

    try {
      // Stop any existing stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      dispatch({ type: ACTION_TYPES.SET_CAMERA_ACTIVE, payload: true });
      dispatch({ type: ACTION_TYPES.SET_ERROR, payload: null });
    } catch (error) {
      dispatch({
        type: ACTION_TYPES.SET_ERROR,
        payload: "Unable to access camera. Please check permissions.",
      });
    } finally {
      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
    }
  }, []);

  // Stop camera
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    dispatch({ type: ACTION_TYPES.SET_CAMERA_ACTIVE, payload: false });
  }, []);

  // Capture photo
  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return null;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Apply settings
    context.filter = `brightness(${state.settings.brightness}%) contrast(${state.settings.contrast}%)`;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/png");
    dispatch({ type: ACTION_TYPES.SET_CAPTURED_IMAGE, payload: imageData });

    return imageData;
  }, [state.settings]);

  // Apply virtual try-on
  const applyTryOn = useCallback(
    async (item) => {
      if (!state.capturedImage) {
        dispatch({
          type: ACTION_TYPES.SET_ERROR,
          payload: "Please capture or upload a photo first",
        });
        return null;
      }

      if (state.credits <= 0) {
        dispatch({
          type: ACTION_TYPES.SET_ERROR,
          payload: "Insufficient credits. Please purchase more.",
        });
        return null;
      }

      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });
      dispatch({ type: ACTION_TYPES.SET_SELECTED_ITEM, payload: item });

      try {
        // Simulate AI processing
        await new Promise((resolve) => setTimeout(resolve, 3000));

        // In production, this would call an AI service
        const processed = state.capturedImage; // Placeholder

        dispatch({
          type: ACTION_TYPES.SET_PROCESSED_IMAGE,
          payload: processed,
        });

        // Deduct credit
        const newCredits = state.credits - 1;
        dispatch({ type: ACTION_TYPES.SET_CREDITS, payload: newCredits });

        if (user) {
          localStorage.setItem(
            `tryon_credits_${user.id}`,
            newCredits.toString(),
          );
        }

        // Add to history
        const historyEntry = {
          id: Date.now(),
          item,
          image: processed,
          date: new Date().toISOString(),
        };

        const updatedHistory = [historyEntry, ...state.history].slice(0, 20);
        dispatch({ type: ACTION_TYPES.ADD_TO_HISTORY, payload: historyEntry });
        saveToLocalStorage("tryon_history", updatedHistory);

        return processed;
      } catch (error) {
        dispatch({
          type: ACTION_TYPES.SET_ERROR,
          payload: "Failed to apply virtual try-on",
        });
        return null;
      } finally {
        dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
      }
    },
    [
      state.capturedImage,
      state.credits,
      state.history,
      user,
      saveToLocalStorage,
    ],
  );

  // Upload image
  const uploadImage = useCallback((file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        dispatch({
          type: ACTION_TYPES.SET_CAPTURED_IMAGE,
          payload: e.target.result,
        });
        resolve(e.target.result);
      };

      reader.onerror = () => {
        dispatch({
          type: ACTION_TYPES.SET_ERROR,
          payload: "Failed to read file",
        });
        reject();
      };

      reader.readAsDataURL(file);
    });
  }, []);

  // Save result
  const saveResult = useCallback(() => {
    if (!state.processedImage) return false;

    const savedEntry = {
      id: Date.now(),
      image: state.processedImage,
      item: state.selectedItem,
      date: new Date().toISOString(),
    };

    const updated = [savedEntry, ...state.savedResults];
    dispatch({ type: ACTION_TYPES.ADD_TO_SAVED, payload: savedEntry });
    saveToLocalStorage("tryon_saved", updated);

    return true;
  }, [
    state.processedImage,
    state.selectedItem,
    state.savedResults,
    saveToLocalStorage,
  ]);

  // Delete saved result
  const deleteSavedResult = useCallback(
    (resultId) => {
      const updated = state.savedResults.filter((r) => r.id !== resultId);
      dispatch({ type: ACTION_TYPES.REMOVE_FROM_SAVED, payload: resultId });
      saveToLocalStorage("tryon_saved", updated);
    },
    [state.savedResults, saveToLocalStorage],
  );

  // Clear history
  const clearHistory = useCallback(() => {
    dispatch({ type: ACTION_TYPES.SET_HISTORY, payload: [] });
    if (user) {
      localStorage.removeItem(`tryon_history_${user.id}`);
    }
  }, [user]);

  // Reset try-on
  const resetTryOn = useCallback(() => {
    dispatch({ type: ACTION_TYPES.RESET_TRYON });
  }, []);

  // Update settings
  const updateSettings = useCallback((settings) => {
    dispatch({ type: ACTION_TYPES.UPDATE_SETTINGS, payload: settings });
  }, []);

  // Purchase credits
  const purchaseCredits = useCallback(
    (amount) => {
      dispatch({ type: ACTION_TYPES.UPDATE_CREDITS, payload: amount });
      if (user) {
        const newCredits = state.credits + amount;
        localStorage.setItem(`tryon_credits_${user.id}`, newCredits.toString());
      }
    },
    [user, state.credits],
  );

  const value = {
    ...state,
    videoRef,
    canvasRef,
    startCamera,
    stopCamera,
    capturePhoto,
    applyTryOn,
    uploadImage,
    saveResult,
    deleteSavedResult,
    clearHistory,
    resetTryOn,
    updateSettings,
    purchaseCredits,
  };

  return (
    <TryOnContext.Provider value={value}>{children}</TryOnContext.Provider>
  );
};

// Custom hook to use the context
export const useTryOn = () => {
  const context = useContext(TryOnContext);
  if (!context) {
    throw new Error("useTryOn must be used within a TryOnProvider");
  }
  return context;
};
