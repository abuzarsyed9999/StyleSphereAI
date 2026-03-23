import React, { useState, useEffect } from "react";
import { useCart } from "../../../context/CartContext";
import { useCheckout } from "../context/CheckoutContext";
import { useTheme } from "../../../context/ThemeContext";
import { SHIPPING_OPTIONS } from "../data/checkoutData";
import ShippingOptionCard from "../components/ShippingOptionCard";

const ShippingStep = ({ onNext, onBack }) => {
  const { isDark } = useTheme();
  const { total: cartTotal } = useCart();
  const { shippingMethod, setShippingMethod } = useCheckout();
  const [selectedMethod, setSelectedMethod] = useState(shippingMethod);
  const [error, setError] = useState("");

  // Compute actual price for each option based on free shipping threshold
  const getEffectivePrice = (option) => {
    if (option.freeThreshold && cartTotal >= option.freeThreshold) {
      return 0;
    }
    return option.price;
  };

  // Handle selection
  const handleSelect = (option) => {
    setSelectedMethod(option);
    setError("");
  };

  const handleNext = () => {
    if (!selectedMethod) {
      setError("Please select a shipping method");
      return;
    }
    setShippingMethod(selectedMethod);
    onNext();
  };

  // Determine if any option is free due to threshold
  const hasFreeShipping = SHIPPING_OPTIONS.some(
    (opt) => getEffectivePrice(opt) === 0,
  );

  return (
    <div>
      <h2
        className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        Delivery Method
      </h2>

      {hasFreeShipping && cartTotal < 500 && (
        <div
          className={`mb-4 p-3 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-100"}`}
        >
          <p
            className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}
          >
            🎉 Add ₹{500 - cartTotal} more to get{" "}
            <strong>FREE Standard Delivery</strong>
          </p>
        </div>
      )}

      <div className="space-y-3 mb-6">
        {SHIPPING_OPTIONS.map((option) => {
          const effectivePrice = getEffectivePrice(option);
          const optionToDisplay = { ...option, price: effectivePrice };
          return (
            <ShippingOptionCard
              key={option.id}
              option={optionToDisplay}
              isSelected={selectedMethod?.id === option.id}
              onSelect={handleSelect}
            />
          );
        })}
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
        >
          Continue to Payment
        </button>
      </div>
    </div>
  );
};

export default ShippingStep;
