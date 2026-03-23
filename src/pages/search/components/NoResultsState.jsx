// src/pages/search/components/NoResultsState.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const NoResultsState = ({ onResetFilters }) => {
  const { isDark } = useTheme();

  return (
    <div className="text-center py-12">
      <svg
        className="w-24 h-24 mx-auto mb-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <h3
        className={`text-lg font-semibold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        No results found
      </h3>
      <p
        className={`text-sm mb-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}
      >
        Try adjusting your search or filters to find what you're looking for.
      </p>
      <button
        onClick={onResetFilters}
        className="text-green-600 hover:text-green-700 text-sm font-medium"
      >
        Clear all filters
      </button>
    </div>
  );
};

export default NoResultsState;
