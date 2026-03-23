// src/pages/search/hooks/useSearch.js
import { useSearch as useSearchContext } from "../context/SearchContext";

export const useSearch = () => {
  const {
    query,
    results,
    filters,
    sortBy,
    isLoading,
    recentSearches,
    suggestions,
    setQuery,
    setFilter,
    setSortBy,
    resetFilters,
    addRecentSearch,
    clearRecentSearches,
  } = useSearchContext();

  return {
    query,
    results,
    filters,
    sortBy,
    isLoading,
    recentSearches,
    suggestions,
    setQuery,
    setFilter,
    setSortBy,
    resetFilters,
    addRecentSearch,
    clearRecentSearches,
  };
};
