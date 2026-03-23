// src/pages/search/components/SearchBar.jsx
import React, { useState, useRef, useEffect } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { useSearch } from "../hooks/useSearch";
import RecentSearches from "./RecentSearches";
import SearchSuggestions from "./SearchSuggestions";

const SearchBar = () => {
  const { isDark } = useTheme();
  const {
    query,
    setQuery,
    recentSearches,
    suggestions,
    addRecentSearch,
    clearRecentSearches,
  } = useSearch();
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        !inputRef.current.contains(e.target)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (term) => {
    if (term.trim()) {
      setQuery(term);
      addRecentSearch(term);
      setShowDropdown(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(query);
  };

  const handleSuggestionSelect = (suggestion) => {
    setQuery(suggestion);
    handleSearch(suggestion);
  };

  const handleRecentSelect = (term) => {
    setQuery(term);
    handleSearch(term);
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="flex">
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search for products, brands, categories..."
            className={`w-full px-4 py-3 pl-10 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
              isDark
                ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
            }`}
          />
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <button
          type="submit"
          className="px-6 bg-green-600 hover:bg-green-700 text-white rounded-r-lg transition-colors"
        >
          Search
        </button>
      </form>

      {showDropdown && (query.length > 0 || recentSearches.length > 0) && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-1 z-50"
        >
          {query.length > 0 && (
            <SearchSuggestions
              suggestions={suggestions}
              onSelect={handleSuggestionSelect}
            />
          )}
          {query.length === 0 && (
            <RecentSearches
              searches={recentSearches}
              onSelect={handleRecentSelect}
              onClear={clearRecentSearches}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
