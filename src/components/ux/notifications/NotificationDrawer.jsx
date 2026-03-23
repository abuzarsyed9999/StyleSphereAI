// src/components/ux/notifications/NotificationDrawer.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { useNotification } from "../hooks/useNotification";
import NotificationItem from "./NotificationItem";

const NotificationDrawer = ({ onClose }) => {
  const { isDark } = useTheme();
  const { notifications, unreadCount, markAllAsRead, clearAll } =
    useNotification();

  const hasUnread = unreadCount > 0;
  const hasAny = notifications.length > 0;

  return (
    <div
      className={`w-80 sm:w-96 rounded-lg shadow-xl overflow-hidden ${
        isDark ? "bg-gray-800" : "bg-white"
      } border ${isDark ? "border-gray-700" : "border-gray-200"}`}
    >
      <div
        className={`flex justify-between items-center p-3 border-b ${isDark ? "border-gray-700" : "border-gray-100"}`}
      >
        <h3
          className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Notifications
        </h3>
        <div className="flex gap-2">
          {hasUnread && (
            <button
              onClick={markAllAsRead}
              className={`text-xs ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-700"}`}
            >
              Mark all read
            </button>
          )}
          {hasAny && (
            <button
              onClick={clearAll}
              className={`text-xs ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-700"}`}
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div
            className={`p-6 text-center text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            No notifications
          </div>
        ) : (
          notifications.map((notif) => (
            <NotificationItem key={notif.id} notification={notif} />
          ))
        )}
      </div>

      <div
        className={`p-2 text-center border-t ${isDark ? "border-gray-700" : "border-gray-100"}`}
      >
        <button
          onClick={onClose}
          className={`text-xs ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-700"}`}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default NotificationDrawer;
