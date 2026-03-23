// src/pages/search/components/RecentSearches.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const RecentSearches = ({ searches, onSelect, onClear }) => {
  const { isDark } = useTheme();

  if (!searches.length) return null;

  return (
    <div className="p-4 border-t border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-2">
        <span
          className={`text-xs font-medium ${isDark ? "text-gray-400" : "text-gray-500"}`}
        >
          Recent Searches
        </span>
        <button
          onClick={onClear}
          className="text-xs text-green-600 hover:text-green-700"
        >
          Clear
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {searches.map((term, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(term)}
            className={`px-3 py-1 rounded-full text-sm ${
              isDark
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;
