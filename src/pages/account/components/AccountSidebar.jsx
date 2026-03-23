// src/pages/account/components/AccountSidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";

const menuItems = [
  { id: "overview", label: "Overview", icon: "📊", path: "/account" },
  { id: "orders", label: "Orders", icon: "📦", path: "/account/orders" },
  { id: "profile", label: "Profile", icon: "👤", path: "/account/profile" },
  {
    id: "addresses",
    label: "Addresses",
    icon: "📍",
    path: "/account/addresses",
  },
  { id: "wishlist", label: "Wishlist", icon: "❤️", path: "/account/wishlist" },
  {
    id: "notifications",
    label: "Notifications",
    icon: "🔔",
    path: "/account/notifications",
  },
  { id: "loyalty", label: "Loyalty", icon: "⭐", path: "/account/loyalty" },
];

const AccountSidebar = ({ activeTab, onTabChange }) => {
  const { isDark } = useTheme();

  const handleClick = (tabId, path) => {
    if (onTabChange) onTabChange(tabId);
    // If using React Router, you might navigate here or let the parent handle
  };

  return (
    <div
      className={`rounded-lg p-4 ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
    >
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            onClick={() => handleClick(item.id, item.path)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                isActive
                  ? "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400"
                  : `${isDark ? "text-gray-300 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-100"}`
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default AccountSidebar;
