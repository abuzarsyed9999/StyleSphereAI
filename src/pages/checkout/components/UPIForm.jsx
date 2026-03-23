// src/pages/checkout/components/UPIForm.jsx
import React, { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";

const UPIForm = ({ onSubmit, isLoading = false }) => {
  const { isDark } = useTheme();
  const [upiId, setUpiId] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!upiId.includes("@")) {
      setError("Enter a valid UPI ID (e.g., name@okhdfcbank)");
      return;
    }
    setError("");
    onSubmit?.(upiId);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          className={`block text-sm font-medium mb-1 ${isDark ? "text-gray-300" : "text-gray-700"}`}
        >
          UPI ID
        </label>
        <input
          type="text"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
          placeholder="username@okhdfcbank"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500
            ${isDark ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-900"}
            ${error ? "border-red-500" : ""}`}
        />
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
      >
        {isLoading ? "Processing..." : "Pay with UPI"}
      </button>
    </form>
  );
};

export default UPIForm;
