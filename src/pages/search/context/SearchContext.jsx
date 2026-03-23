// src/pages/search/context/SearchContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from "react";
import { mockProducts, filterProducts, sortProducts } from "../data/searchData";

const SearchContext = createContext(null);

const initialState = {
  query: "",
  results: [],
  filters: {
    category: "All",
    gender: "All",
    priceRange: null,
    inStockOnly: false,
  },
  sortBy: "relevance",
  isLoading: false,
  recentSearches: [],
  suggestions: [],
};

function searchReducer(state, action) {
  switch (action.type) {
    case "SET_QUERY":
      return { ...state, query: action.payload };
    case "SET_RESULTS":
      return { ...state, results: action.payload };
    case "SET_FILTER":
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.key]: action.payload.value,
        },
      };
    case "SET_SORT_BY":
      return { ...state, sortBy: action.payload };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_RECENT_SEARCHES":
      return { ...state, recentSearches: action.payload };
    case "ADD_RECENT_SEARCH":
      const newRecent = [
        action.payload,
        ...state.recentSearches.filter((s) => s !== action.payload),
      ].slice(0, 5);
      return { ...state, recentSearches: newRecent };
    case "SET_SUGGESTIONS":
      return { ...state, suggestions: action.payload };
    case "RESET_FILTERS":
      return { ...state, filters: initialState.filters, sortBy: "relevance" };
    default:
      return state;
  }
}

export const SearchProvider = ({ children }) => {
  const [state, dispatch] = useReducer(searchReducer, initialState);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("search_recent");
    if (saved) {
      dispatch({ type: "SET_RECENT_SEARCHES", payload: JSON.parse(saved) });
    }
  }, []);

  // Save recent searches to localStorage
  useEffect(() => {
    localStorage.setItem("search_recent", JSON.stringify(state.recentSearches));
  }, [state.recentSearches]);

  // Perform search whenever query, filters, or sort changes
  useEffect(() => {
    const performSearch = async () => {
      dispatch({ type: "SET_LOADING", payload: true });
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 300));
      let filtered = filterProducts(mockProducts, state.query, state.filters);
      filtered = sortProducts(filtered, state.sortBy);
      dispatch({ type: "SET_RESULTS", payload: filtered });
      dispatch({ type: "SET_LOADING", payload: false });
    };
    performSearch();
  }, [state.query, state.filters, state.sortBy]);

  // Generate suggestions based on query
  useEffect(() => {
    if (state.query.length < 2) {
      dispatch({ type: "SET_SUGGESTIONS", payload: [] });
      return;
    }
    const suggestions = mockProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(state.query.toLowerCase()) ||
          p.brand.toLowerCase().includes(state.query.toLowerCase()),
      )
      .slice(0, 5)
      .map((p) => p.name);
    dispatch({ type: "SET_SUGGESTIONS", payload: suggestions });
  }, [state.query]);

  const actions = {
    setQuery: (query) => dispatch({ type: "SET_QUERY", payload: query }),
    setFilter: (key, value) =>
      dispatch({ type: "SET_FILTER", payload: { key, value } }),
    setSortBy: (sort) => dispatch({ type: "SET_SORT_BY", payload: sort }),
    resetFilters: () => dispatch({ type: "RESET_FILTERS" }),
    addRecentSearch: (term) =>
      dispatch({ type: "ADD_RECENT_SEARCH", payload: term }),
    clearRecentSearches: () =>
      dispatch({ type: "SET_RECENT_SEARCHES", payload: [] }),
  };

  const value = { ...state, ...actions };

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) throw new Error("useSearch must be used within SearchProvider");
  return context;
};
