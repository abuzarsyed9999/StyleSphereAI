// src/pages/payment/pages/PaymentSuccessPage.jsx
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import { usePayment } from "../context/PaymentContext";

const PaymentSuccessPage = () => {
  const { isDark } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { resetPayment } = usePayment();
  const { receipt, order } = location.state || {};

  const handleContinueShopping = () => {
    resetPayment();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div
        className={`max-w-md w-full rounded-lg p-8 text-center ${isDark ? "bg-gray-800" : "bg-white"} shadow-xl`}
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1
          className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Payment Successful!
        </h1>
        <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Thank you for your purchase. Your order has been confirmed.
        </p>
        {order && (
          <div
            className={`text-sm p-3 rounded-lg mb-4 ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <p className="font-medium">Order ID: {order.id}</p>
            <p>Amount: ₹{order.amount}</p>
          </div>
        )}
        <button
          onClick={handleContinueShopping}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;
