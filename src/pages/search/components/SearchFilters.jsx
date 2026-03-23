// src/pages/search/components/SearchFilters.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { categories, genders, priceRanges } from "../data/searchData";

const SearchFilters = ({ filters, onFilterChange, onReset }) => {
  const { isDark } = useTheme();

  const handleCategoryChange = (cat) => {
    onFilterChange("category", cat);
  };

  const handleGenderChange = (gender) => {
    onFilterChange("gender", gender);
  };

  const handlePriceChange = (range) => {
    onFilterChange("priceRange", range);
  };

  const handleStockToggle = () => {
    onFilterChange("inStockOnly", !filters.inStockOnly);
  };

  return (
    <div
      className={`p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3
          className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Filters
        </h3>
        <button
          onClick={onReset}
          className="text-sm text-green-600 hover:text-green-700"
        >
          Reset
        </button>
      </div>

      {/* Category */}
      <div className="mb-4">
        <h4
          className={`text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}
        >
          Category
        </h4>
        <div className="space-y-1">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="category"
                value={cat}
                checked={filters.category === cat}
                onChange={() => handleCategoryChange(cat)}
                className="text-green-600 focus:ring-green-500"
              />
              <span className={isDark ? "text-gray-300" : "text-gray-700"}>
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Gender */}
      <div className="mb-4">
        <h4
          className={`text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}
        >
          Gender
        </h4>
        <div className="space-y-1">
          {genders.map((gen) => (
            <label key={gen} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="gender"
                value={gen}
                checked={filters.gender === gen}
                onChange={() => handleGenderChange(gen)}
                className="text-green-600 focus:ring-green-500"
              />
              <span className={isDark ? "text-gray-300" : "text-gray-700"}>
                {gen}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-4">
        <h4
          className={`text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}
        >
          Price Range
        </h4>
        <div className="space-y-1">
          {priceRanges.map((range, idx) => (
            <label key={idx} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="price"
                value={range.label}
                checked={filters.priceRange === range}
                onChange={() => handlePriceChange(range)}
                className="text-green-600 focus:ring-green-500"
              />
              <span className={isDark ? "text-gray-300" : "text-gray-700"}>
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* In Stock Only */}
      <div className="mb-2">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={handleStockToggle}
            className="text-green-600 focus:ring-green-500 rounded"
          />
          <span className={isDark ? "text-gray-300" : "text-gray-700"}>
            In Stock Only
          </span>
        </label>
      </div>
    </div>
  );
};

export default SearchFilters;
