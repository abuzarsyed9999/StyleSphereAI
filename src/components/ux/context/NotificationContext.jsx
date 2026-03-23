// src/components/ux/context/NotificationContext.jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import { mockNotifications } from "../data/uxData";

const NotificationContext = createContext(null);

// Load initial notifications from localStorage or use mock data
const loadInitialNotifications = () => {
  const saved = localStorage.getItem("notifications");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return mockNotifications;
    }
  }
  return mockNotifications;
};

const initialState = {
  notifications: loadInitialNotifications(),
  unreadCount: 0,
};

function notificationReducer(state, action) {
  let updatedNotifications;
  switch (action.type) {
    case "ADD_NOTIFICATION":
      updatedNotifications = [action.payload, ...state.notifications];
      return {
        notifications: updatedNotifications,
        unreadCount: updatedNotifications.filter((n) => !n.read).length,
      };
    case "MARK_AS_READ":
      updatedNotifications = state.notifications.map((n) =>
        n.id === action.payload ? { ...n, read: true } : n,
      );
      return {
        notifications: updatedNotifications,
        unreadCount: updatedNotifications.filter((n) => !n.read).length,
      };
    case "MARK_ALL_READ":
      updatedNotifications = state.notifications.map((n) => ({
        ...n,
        read: true,
      }));
      return {
        notifications: updatedNotifications,
        unreadCount: 0,
      };
    case "CLEAR_ALL":
      return {
        notifications: [],
        unreadCount: 0,
      };
    case "REMOVE_NOTIFICATION":
      updatedNotifications = state.notifications.filter(
        (n) => n.id !== action.payload,
      );
      return {
        notifications: updatedNotifications,
        unreadCount: updatedNotifications.filter((n) => !n.read).length,
      };
    default:
      return state;
  }
}

export const NotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  // Persist notifications to localStorage on change
  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(state.notifications));
  }, [state.notifications]);

  const addNotification = useCallback((notification) => {
    dispatch({ type: "ADD_NOTIFICATION", payload: notification });
  }, []);

  const markAsRead = useCallback((id) => {
    dispatch({ type: "MARK_AS_READ", payload: id });
  }, []);

  const markAllAsRead = useCallback(() => {
    dispatch({ type: "MARK_ALL_READ" });
  }, []);

  const clearAll = useCallback(() => {
    dispatch({ type: "CLEAR_ALL" });
  }, []);

  const removeNotification = useCallback((id) => {
    dispatch({ type: "REMOVE_NOTIFICATION", payload: id });
  }, []);

  const value = {
    notifications: state.notifications,
    unreadCount: state.unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    clearAll,
    removeNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context)
    throw new Error("useNotification must be used within NotificationProvider");
  return context;
};
