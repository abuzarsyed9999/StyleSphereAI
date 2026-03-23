// src/pages/checkout/components/CardForm.jsx
import React, { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import CardPreview from "./CardPreview";

const CardForm = ({ onSubmit, isLoading = false }) => {
  const { isDark } = useTheme();
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardHolder: "",
    expiry: "",
    cvv: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!cardData.cardNumber.replace(/\s/g, "").match(/^\d{16}$/)) {
      newErrors.cardNumber = "Enter a valid 16-digit card number";
    }
    if (!cardData.cardHolder.trim()) {
      newErrors.cardHolder = "Cardholder name is required";
    }
    if (!cardData.expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
      newErrors.expiry = "Use format MM/YY";
    }
    if (!cardData.cvv.match(/^\d{3,4}$/)) {
      newErrors.cvv = "CVV must be 3 or 4 digits";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let formatted = value;

    if (name === "cardNumber") {
      formatted = value.replace(/\D/g, "").slice(0, 16);
      // add spaces every 4 digits for display
      const parts = formatted.match(/.{1,4}/g);
      formatted = parts ? parts.join(" ") : formatted;
    }
    if (name === "expiry") {
      formatted = value.replace(/\D/g, "").slice(0, 4);
      if (formatted.length >= 3) {
        formatted = formatted.slice(0, 2) + "/" + formatted.slice(2);
      }
    }
    if (name === "cvv") {
      formatted = value.replace(/\D/g, "").slice(0, 4);
    }

    setCardData({ ...cardData, [name]: formatted });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit?.(cardData);
    }
  };

  return (
    <div className="space-y-6">
      <CardPreview
        cardNumber={cardData.cardNumber}
        cardHolder={cardData.cardHolder}
        expiry={cardData.expiry}
        cvv={cardData.cvv}
      />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            className={`block text-sm font-medium mb-1 ${isDark ? "text-gray-300" : "text-gray-700"}`}
          >
            Card Number
          </label>
          <input
            type="text"
            name="cardNumber"
            value={cardData.cardNumber}
            onChange={handleChange}
            placeholder="1234 5678 9012 3456"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500
              ${isDark ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-900"}
              ${errors.cardNumber ? "border-red-500" : ""}`}
          />
          {errors.cardNumber && (
            <p className="mt-1 text-xs text-red-500">{errors.cardNumber}</p>
          )}
        </div>

        <div>
          <label
            className={`block text-sm font-medium mb-1 ${isDark ? "text-gray-300" : "text-gray-700"}`}
          >
            Cardholder Name
          </label>
          <input
            type="text"
            name="cardHolder"
            value={cardData.cardHolder}
            onChange={handleChange}
            placeholder="John Doe"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500
              ${isDark ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-900"}
              ${errors.cardHolder ? "border-red-500" : ""}`}
          />
          {errors.cardHolder && (
            <p className="mt-1 text-xs text-red-500">{errors.cardHolder}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Expiry (MM/YY)
            </label>
            <input
              type="text"
              name="expiry"
              value={cardData.expiry}
              onChange={handleChange}
              placeholder="MM/YY"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500
                ${isDark ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-900"}
                ${errors.expiry ? "border-red-500" : ""}`}
            />
            {errors.expiry && (
              <p className="mt-1 text-xs text-red-500">{errors.expiry}</p>
            )}
          </div>
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              CVV
            </label>
            <input
              type="text"
              name="cvv"
              value={cardData.cvv}
              onChange={handleChange}
              placeholder="123"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500
                ${isDark ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-900"}
                ${errors.cvv ? "border-red-500" : ""}`}
            />
            {errors.cvv && (
              <p className="mt-1 text-xs text-red-500">{errors.cvv}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
        >
          {isLoading ? "Processing..." : "Pay with Card"}
        </button>
      </form>
    </div>
  );
};

export default CardForm;
