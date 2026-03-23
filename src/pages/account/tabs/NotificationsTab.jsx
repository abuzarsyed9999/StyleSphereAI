// src/pages/account/tabs/NotificationsTab.jsx
import React, { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { useAccount } from "../context/AccountContext";
import { useToast } from "../../../context/ToastContext";

const NotificationsTab = () => {
  const { isDark } = useTheme();
  const { notifications, updateNotifications } = useAccount();
  const { addToast } = useToast();

  const [prefs, setPrefs] = useState(notifications);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setPrefs({ ...prefs, [e.target.name]: e.target.checked });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const result = await updateNotifications(prefs);
    if (result.success) {
      addToast("Notification preferences updated", "success");
    } else {
      addToast(result.error || "Failed to update preferences", "error");
    }
    setIsLoading(false);
  };

  return (
    <div
      className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
    >
      <h2
        className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        Notification Preferences
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p
              className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Email Notifications
            </p>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Receive updates via email
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              name="email"
              className="sr-only peer"
              checked={prefs.email}
              onChange={handleChange}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p
              className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
            >
              SMS Notifications
            </p>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Receive updates via SMS
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              name="sms"
              className="sr-only peer"
              checked={prefs.sms}
              onChange={handleChange}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p
              className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Order Updates
            </p>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Shipping and delivery updates
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              name="orderUpdates"
              className="sr-only peer"
              checked={prefs.orderUpdates}
              onChange={handleChange}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p
              className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Promotions & Offers
            </p>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Exclusive deals and promotions
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              name="promotions"
              className="sr-only peer"
              checked={prefs.promotions}
              onChange={handleChange}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors disabled:opacity-50"
        >
          {isLoading ? "Saving..." : "Save Preferences"}
        </button>
      </form>
    </div>
  );
};

export default NotificationsTab;
