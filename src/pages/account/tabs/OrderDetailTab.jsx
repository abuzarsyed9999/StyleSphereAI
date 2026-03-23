// src/pages/account/tabs/OrderDetailTab.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { formatPrice, formatDate } from "../data/accountData";

const OrderDetailTab = ({ order, onBack }) => {
  const { isDark } = useTheme();

  return (
    <div
      className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
    >
      <button
        onClick={onBack}
        className="mb-4 text-green-600 hover:text-green-700 flex items-center gap-1"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Orders
      </button>

      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h2
              className={`text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Order #{order.id}
            </h2>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Placed on {formatDate(order.date)}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${order.status === "Delivered" ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300" : order.status === "Shipped" ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300" : "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"}`}
          >
            {order.status}
          </span>
        </div>

        {/* Items */}
        <div>
          <h3
            className={`font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}
          >
            Items
          </h3>
          <div className="space-y-2">
            {order.items.map((item, idx) => (
              <div
                key={idx}
                className={`flex justify-between py-2 border-b ${isDark ? "border-gray-700" : "border-gray-100"}`}
              >
                <div>
                  <p
                    className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {item.name}
                  </p>
                  <p
                    className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
                  >
                    Qty: {item.quantity}
                  </p>
                </div>
                <p
                  className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Total */}
        <div
          className={`pt-4 flex justify-end ${isDark ? "border-t border-gray-700" : "border-t border-gray-200"}`}
        >
          <div className="text-right">
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              Total Amount
            </p>
            <p
              className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {formatPrice(order.total)}
            </p>
          </div>
        </div>

        {/* Tracking info if available */}
        {order.tracking && (
          <div
            className={`mt-4 p-4 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}
          >
            <p
              className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Tracking Number
            </p>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              {order.tracking}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderDetailTab;
