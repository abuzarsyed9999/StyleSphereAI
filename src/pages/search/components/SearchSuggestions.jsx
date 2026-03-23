// src/pages/search/components/SearchSuggestions.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const SearchSuggestions = ({ suggestions, onSelect }) => {
  const { isDark } = useTheme();

  if (!suggestions.length) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-1 rounded-lg shadow-lg z-50 overflow-hidden">
      <div
        className={`${isDark ? "bg-gray-800" : "bg-white"} border ${isDark ? "border-gray-700" : "border-gray-200"} rounded-lg`}
      >
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(suggestion)}
            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
              idx !== suggestions.length - 1
                ? `border-b ${isDark ? "border-gray-700" : "border-gray-100"}`
                : ""
            } ${isDark ? "text-gray-300" : "text-gray-700"}`}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchSuggestions;
