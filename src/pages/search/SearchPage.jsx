// src/pages/search/SearchPage.jsx
import React from "react";
import { SearchProvider } from "./context/SearchContext";
import { useSearch } from "./hooks/useSearch";
import SearchBar from "./components/SearchBar";
import SearchFilters from "./components/SearchFilters";
import SearchSortBar from "./components/SearchSortBar";
import SearchResultsGrid from "./components/SearchResultsGrid";
import NoResultsState from "./components/NoResultsState";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import { useTheme } from "../../context/ThemeContext";

// Inner component that uses the search context
const SearchContent = () => {
  const { isDark } = useTheme();
  const {
    results,
    filters,
    sortBy,
    isLoading,
    setFilter,
    setSortBy,
    resetFilters,
  } = useSearch();

  return (
    <>
      <Navbar />
      <div className={`min-h-screen ${isDark ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <SearchBar />
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-72">
              <SearchFilters
                filters={filters}
                onFilterChange={setFilter}
                onReset={resetFilters}
              />
            </div>
            <div className="flex-1">
              <div className="mb-4 flex justify-between items-center">
                <p
                  className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
                >
                  {results.length} {results.length === 1 ? "result" : "results"}{" "}
                  found
                </p>
                <SearchSortBar sortBy={sortBy} onSortChange={setSortBy} />
              </div>
              {results.length === 0 && !isLoading ? (
                <NoResultsState onResetFilters={resetFilters} />
              ) : (
                <SearchResultsGrid products={results} isLoading={isLoading} />
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

// Main SearchPage that wraps everything with the provider
const SearchPage = () => {
  return (
    <SearchProvider>
      <SearchContent />
    </SearchProvider>
  );
};

export default SearchPage;
