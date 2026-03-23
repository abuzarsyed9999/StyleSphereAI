// src/pages/checkout/components/WalletList.jsx
import React, { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";

const wallets = [
  { id: "paytm", name: "Paytm", icon: "📱", color: "#00BAF2" },
  { id: "phonepe", name: "PhonePe", icon: "📱", color: "#5F259F" },
  { id: "googlepay", name: "Google Pay", icon: "💳", color: "#4285F4" },
  { id: "amazonpay", name: "Amazon Pay", icon: "📦", color: "#FF9900" },
  { id: "mobikwik", name: "MobiKwik", icon: "👛", color: "#FF6900" },
];

const WalletList = ({ onSelect, isLoading = false }) => {
  const { isDark } = useTheme();
  const [selected, setSelected] = useState(null);

  const handleSelect = (wallet) => {
    setSelected(wallet.id);
    onSelect?.(wallet);
  };

  return (
    <div className="space-y-3">
      {wallets.map((wallet) => (
        <button
          key={wallet.id}
          onClick={() => handleSelect(wallet)}
          className={`
            w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all
            ${
              selected === wallet.id
                ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                : `${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"} hover:border-gray-300 dark:hover:border-gray-600`
            }
          `}
        >
          <span className="text-2xl">{wallet.icon}</span>
          <div className="flex-1 text-left">
            <p
              className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {wallet.name}
            </p>
          </div>
          {selected === wallet.id && (
            <svg
              className="w-5 h-5 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <polyline points="20 6 9 17 4 12" strokeWidth="2" />
            </svg>
          )}
        </button>
      ))}
    </div>
  );
};

export default WalletList;
