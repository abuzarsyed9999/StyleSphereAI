// src/pages/account/tabs/OverviewTab.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import { useAccount } from "../context/AccountContext";
import { formatPrice } from "../data/accountData";

const OverviewTab = () => {
  const { isDark } = useTheme();
  const { user, orders, addresses } = useAccount();

  const recentOrders = orders.slice(0, 3);
  const totalOrders = orders.length;
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="space-y-6">
      {/* Welcome message */}
      <div
        className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
      >
        <h2
          className={`text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Welcome back, {user?.name.split(" ")[0]}!
        </h2>
        <p className={`mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Here's what's happening with your account.
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          className={`p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
        >
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            Total Orders
          </p>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {totalOrders}
          </p>
        </div>
        <div
          className={`p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
        >
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            Total Spent
          </p>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {formatPrice(totalSpent)}
          </p>
        </div>
        <div
          className={`p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
        >
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            Saved Addresses
          </p>
          <p
            className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {addresses.length}
          </p>
        </div>
      </div>

      {/* Recent orders */}
      <div
        className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
      >
        <div className="flex justify-between items-center mb-4">
          <h3
            className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Recent Orders
          </h3>
          <Link
            to="/account/orders"
            className="text-sm text-green-600 hover:text-green-700"
          >
            View all
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p
            className={`text-center py-8 ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            No orders yet. Start shopping!
          </p>
        ) : (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className={`flex justify-between items-center p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}
              >
                <div>
                  <p
                    className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    Order #{order.id}
                  </p>
                  <p
                    className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}
                  >
                    {order.date}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {formatPrice(order.total)}
                  </p>
                  <p
                    className={`text-xs ${order.status === "Delivered" ? "text-green-600" : order.status === "Shipped" ? "text-blue-600" : "text-orange-600"}`}
                  >
                    {order.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Loyalty points */}
      <div
        className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
      >
        <div className="flex justify-between items-center">
          <div>
            <h3
              className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Loyalty Points
            </h3>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              You have {user?.loyaltyPoints} points
            </p>
          </div>
          <Link
            to="/account/loyalty"
            className="text-sm text-green-600 hover:text-green-700"
          >
            View rewards
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;
