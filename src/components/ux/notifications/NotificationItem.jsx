// src/components/ux/notifications/NotificationItem.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import { useNotification } from "../hooks/useNotification";

const NotificationItem = ({ notification }) => {
  const { isDark } = useTheme();
  const { markAsRead, removeNotification } = useNotification();

  const handleClick = () => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
  };

  const handleRemove = (e) => {
    e.preventDefault();
    e.stopPropagation();
    removeNotification(notification.id);
  };

  const getTypeIcon = () => {
    switch (notification.type) {
      case "order":
        return "📦";
      case "shipping":
        return "🚚";
      case "promo":
        return "🎉";
      default:
        return "🔔";
    }
  };

  return (
    <Link
      to={notification.link}
      onClick={handleClick}
      className={`block p-3 border-b transition-colors ${
        notification.read
          ? isDark
            ? "bg-gray-800 border-gray-700 hover:bg-gray-700"
            : "bg-white border-gray-100 hover:bg-gray-50"
          : isDark
            ? "bg-gray-700 border-gray-600 hover:bg-gray-600"
            : "bg-blue-50 border-gray-100 hover:bg-blue-100"
      }`}
    >
      <div className="flex gap-3">
        <div className="flex-shrink-0 text-xl">{getTypeIcon()}</div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-2">
            <p
              className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {notification.title}
            </p>
            <button
              onClick={handleRemove}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Remove notification"
            >
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <p
            className={`text-xs mt-0.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            {notification.message}
          </p>
          <p
            className={`text-xs mt-1 ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            {notification.time}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default NotificationItem;
