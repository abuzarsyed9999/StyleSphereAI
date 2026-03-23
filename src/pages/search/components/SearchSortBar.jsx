// src/pages/search/components/SearchSortBar.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { sortOptions } from "../data/searchData";

const SearchSortBar = ({ sortBy, onSortChange }) => {
  const { isDark } = useTheme();

  return (
    <div className="flex justify-end">
      <div className="relative">
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className={`appearance-none pl-4 pr-8 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500 ${
            isDark
              ? "bg-gray-800 border-gray-700 text-white"
              : "bg-white border-gray-300 text-gray-900"
          }`}
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <svg
          className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  );
};

export default SearchSortBar;
