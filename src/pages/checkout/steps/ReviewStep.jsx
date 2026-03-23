// src/pages/checkout/steps/ReviewStep.jsx
import React, { useState } from "react";
import { useCart } from "../../../context/CartContext";
import { useCheckout } from "../context/CheckoutContext";
import { useTheme } from "../../../context/ThemeContext";
import CartItem from "../../../components/cart/CartItem";
import OrderSummary from "../components/OrderSummary";
import TrustBar from "../components/TrustBar";

const ReviewStep = ({ onPlaceOrder, onBack }) => {
  const { isDark } = useTheme();
  const { items } = useCart();
  const { shippingAddress, shippingMethod, paymentMethod } = useCheckout();
  const [isPlacing, setIsPlacing] = useState(false);

  const handlePlaceOrder = async () => {
    setIsPlacing(true);
    try {
      await onPlaceOrder(); // external function to submit order
    } finally {
      setIsPlacing(false);
    }
  };

  // Helper to get payment method name from id
  const getPaymentMethodName = (methodId) => {
    const methods = {
      cod: "Cash on Delivery",
      card: "Credit/Debit Card",
      upi: "UPI",
      netbanking: "Net Banking",
      wallet: "Mobile Wallet",
    };
    return methods[methodId] || methodId;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main content */}
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h2
            className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Review Your Order
          </h2>

          {/* Items */}
          <div
            className={`rounded-lg border ${isDark ? "border-gray-700" : "border-gray-200"} p-4 mb-4`}
          >
            <h3
              className={`font-medium mb-3 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Items ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {items.map((item) => (
                <CartItem key={`${item.id}-${item.size}`} item={item} />
              ))}
            </div>
          </div>

          {/* Address */}
          <div
            className={`rounded-lg border ${isDark ? "border-gray-700" : "border-gray-200"} p-4 mb-4`}
          >
            <h3
              className={`font-medium mb-3 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Shipping Address
            </h3>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              {shippingAddress.fullName}
              <br />
              {shippingAddress.addressLine1}
              {shippingAddress.addressLine2 && (
                <>, {shippingAddress.addressLine2}</>
              )}
              <br />
              {shippingAddress.city}, {shippingAddress.state} -{" "}
              {shippingAddress.pincode}
              <br />
              📞 {shippingAddress.phone}
            </p>
          </div>

          {/* Shipping Method */}
          <div
            className={`rounded-lg border ${isDark ? "border-gray-700" : "border-gray-200"} p-4 mb-4`}
          >
            <h3
              className={`font-medium mb-3 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Delivery Method
            </h3>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              {shippingMethod?.name} – {shippingMethod?.duration}
              <br />
              {shippingMethod?.price === 0
                ? "Free"
                : `₹${shippingMethod?.price}`}
            </p>
          </div>

          {/* Payment Method */}
          <div
            className={`rounded-lg border ${isDark ? "border-gray-700" : "border-gray-200"} p-4`}
          >
            <h3
              className={`font-medium mb-3 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Payment Method
            </h3>
            <p
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
            >
              {getPaymentMethodName(paymentMethod)}
            </p>
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <button
            onClick={onBack}
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Back
          </button>
          <button
            onClick={handlePlaceOrder}
            disabled={isPlacing}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {isPlacing ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>

      {/* Sidebar with order summary */}
      <div>
        <OrderSummary />
        <div className="mt-6">
          <TrustBar orientation="vertical" />
        </div>
      </div>
    </div>
  );
};

export default ReviewStep;
