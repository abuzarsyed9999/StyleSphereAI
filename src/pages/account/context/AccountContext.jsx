// src/pages/account/context/AccountContext.jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import {
  mockUser,
  mockOrders,
  mockAddresses,
  notificationPreferences,
  loyaltyTiers,
} from "../data/accountData";

const AccountContext = createContext(null);

const initialState = {
  user: mockUser,
  orders: mockOrders,
  addresses: mockAddresses,
  notifications: notificationPreferences,
  loyaltyTiers,
  isLoading: false,
  error: null,
};

function accountReducer(state, action) {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "UPDATE_PROFILE":
      return { ...state, user: { ...state.user, ...action.payload } };
    case "ADD_ADDRESS":
      return { ...state, addresses: [...state.addresses, action.payload] };
    case "UPDATE_ADDRESS":
      return {
        ...state,
        addresses: state.addresses.map((addr) =>
          addr.id === action.payload.id ? { ...addr, ...action.payload } : addr,
        ),
      };
    case "DELETE_ADDRESS":
      return {
        ...state,
        addresses: state.addresses.filter((addr) => addr.id !== action.payload),
      };
    case "SET_DEFAULT_ADDRESS":
      return {
        ...state,
        addresses: state.addresses.map((addr) => ({
          ...addr,
          isDefault: addr.id === action.payload,
        })),
      };
    case "UPDATE_NOTIFICATIONS":
      return {
        ...state,
        notifications: { ...state.notifications, ...action.payload },
      };
    case "SET_ORDERS":
      return { ...state, orders: action.payload };
    default:
      return state;
  }
}

export const AccountProvider = ({ children }) => {
  const [state, dispatch] = useReducer(accountReducer, initialState);

  // Simulate loading data from API
  useEffect(() => {
    // In a real app, you'd fetch user data here
    // For now, we just use mock data
    dispatch({ type: "SET_LOADING", payload: false });
  }, []);

  // Profile actions
  const updateProfile = useCallback(async (profileData) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch({ type: "UPDATE_PROFILE", payload: profileData });
      return { success: true };
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
      return { success: false, error: err.message };
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  // Address actions
  const addAddress = useCallback(async (address) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newAddress = { ...address, id: `addr_${Date.now()}` };
      dispatch({ type: "ADD_ADDRESS", payload: newAddress });
      return { success: true, address: newAddress };
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
      return { success: false, error: err.message };
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  const updateAddress = useCallback(async (address) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch({ type: "UPDATE_ADDRESS", payload: address });
      return { success: true };
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
      return { success: false, error: err.message };
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  const deleteAddress = useCallback(async (addressId) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch({ type: "DELETE_ADDRESS", payload: addressId });
      return { success: true };
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
      return { success: false, error: err.message };
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  const setDefaultAddress = useCallback(async (addressId) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch({ type: "SET_DEFAULT_ADDRESS", payload: addressId });
      return { success: true };
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
      return { success: false, error: err.message };
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  // Orders actions
  const fetchOrders = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      // In real app, fetch from API
      await new Promise((resolve) => setTimeout(resolve, 500));
      // For now, we keep the mock orders
      // dispatch({ type: 'SET_ORDERS', payload: ordersFromApi });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  // Notification preferences actions
  const updateNotifications = useCallback(async (prefs) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      dispatch({ type: "UPDATE_NOTIFICATIONS", payload: prefs });
      return { success: true };
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
      return { success: false, error: err.message };
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      updateProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      fetchOrders,
      updateNotifications,
    }),
    [
      state,
      updateProfile,
      addAddress,
      updateAddress,
      deleteAddress,
      setDefaultAddress,
      fetchOrders,
      updateNotifications,
    ],
  );

  return (
    <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
  );
};

export const useAccount = () => {
  const context = useContext(AccountContext);
  if (!context)
    throw new Error("useAccount must be used within AccountProvider");
  return context;
};
