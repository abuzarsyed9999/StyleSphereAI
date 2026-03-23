// src/pages/account/tabs/OrdersTab.jsx
import React, { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { useAccount } from "../context/AccountContext";
import { formatPrice, formatDate } from "../data/accountData";
import OrderDetailTab from "./OrderDetailTab";

const OrdersTab = () => {
  const { isDark } = useTheme();
  const { orders } = useAccount();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "text-green-600";
      case "Shipped":
        return "text-blue-600";
      case "Processing":
        return "text-orange-600";
      default:
        return "text-gray-500";
    }
  };

  if (selectedOrder) {
    return (
      <OrderDetailTab
        order={selectedOrder}
        onBack={() => setSelectedOrder(null)}
      />
    );
  }

  return (
    <div
      className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
    >
      <h2
        className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        Order History
      </h2>
      {orders.length === 0 ? (
        <p
          className={`text-center py-8 ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          No orders yet. Start shopping!
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr
                className={`border-b ${isDark ? "border-gray-700" : "border-gray-200"}`}
              >
                <th className="text-left py-3 px-2 text-sm font-medium">
                  Order ID
                </th>
                <th className="text-left py-3 px-2 text-sm font-medium">
                  Date
                </th>
                <th className="text-left py-3 px-2 text-sm font-medium">
                  Total
                </th>
                <th className="text-left py-3 px-2 text-sm font-medium">
                  Status
                </th>
                <th className="text-left py-3 px-2 text-sm font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className={`border-b ${isDark ? "border-gray-700" : "border-gray-100"}`}
                >
                  <td className="py-3 px-2 text-sm">{order.id}</td>
                  <td className="py-3 px-2 text-sm">
                    {formatDate(order.date)}
                  </td>
                  <td className="py-3 px-2 text-sm font-medium">
                    {formatPrice(order.total)}
                  </td>
                  <td className="py-3 px-2 text-sm">
                    <span className={getStatusColor(order.status)}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-sm">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="text-green-600 hover:text-green-700 text-sm"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrdersTab;
