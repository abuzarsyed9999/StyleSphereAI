// src/pages/ai-stylist/hooks/useWardrobe.js
import { useState, useCallback, useEffect, useMemo } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useWardrobe = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [filters, setFilters] = useState({});
  const [stats, setStats] = useState({
    totalItems: 0,
    totalValue: 0,
    mostWorn: null,
    categories: {},
    seasons: {},
    occasions: {},
  });

  // Load wardrobe items
  useEffect(() => {
    if (user) {
      loadWardrobe();
    }
  }, [user]);

  // Update filtered items when filters change
  useEffect(() => {
    filterAndSortItems();
  }, [items, selectedCategory, searchQuery, sortBy, filters]);

  // Calculate stats when items change
  useEffect(() => {
    calculateStats();
  }, [items]);

  const loadWardrobe = async () => {
    setLoading(true);
    try {
      const saved = localStorage.getItem(`wardrobe_${user?.id}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        setItems(parsed);
      } else {
        // Initialize with sample items for demo
        const sampleItems = generateSampleItems();
        setItems(sampleItems);
        localStorage.setItem(
          `wardrobe_${user?.id}`,
          JSON.stringify(sampleItems),
        );
      }
    } catch (err) {
      setError("Failed to load wardrobe");
    } finally {
      setLoading(false);
    }
  };

  const generateSampleItems = () => {
    return [
      {
        id: 1,
        name: "White Linen Shirt",
        brand: "H&M",
        category: "tops",
        subCategory: "shirts",
        size: "M",
        color: "white",
        price: 1299,
        purchaseDate: "2024-01-15",
        wearCount: 12,
        lastWorn: "2024-03-10",
        image:
          "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        favorite: true,
        season: "summer",
        occasions: ["casual", "office"],
        tags: ["linen", "breathable"],
      },
      {
        id: 2,
        name: "Slim Fit Jeans",
        brand: "Levi's",
        category: "bottoms",
        subCategory: "jeans",
        size: "32",
        color: "blue",
        price: 2499,
        purchaseDate: "2024-01-10",
        wearCount: 25,
        lastWorn: "2024-03-12",
        image:
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
        favorite: true,
        season: "all",
        occasions: ["casual", "weekend"],
        tags: ["denim", "comfortable"],
      },
      {
        id: 3,
        name: "Black Formal Shoes",
        brand: "Bata",
        category: "footwear",
        subCategory: "formal",
        size: "9",
        color: "black",
        price: 1899,
        purchaseDate: "2024-02-01",
        wearCount: 8,
        lastWorn: "2024-03-05",
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        favorite: false,
        season: "all",
        occasions: ["formal", "office"],
        tags: ["leather", "formal"],
      },
      {
        id: 4,
        name: "Maroon Kurta",
        brand: "Manyavar",
        category: "ethnic",
        subCategory: "kurta",
        size: "L",
        color: "maroon",
        price: 2999,
        purchaseDate: "2024-02-15",
        wearCount: 5,
        lastWorn: "2024-02-28",
        image:
          "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        favorite: true,
        season: "festival",
        occasions: ["festival", "wedding"],
        tags: ["traditional", "ethnic"],
      },
      {
        id: 5,
        name: "Leather Jacket",
        brand: "Zara",
        category: "outerwear",
        subCategory: "jacket",
        size: "L",
        color: "brown",
        price: 3999,
        purchaseDate: "2024-01-20",
        wearCount: 3,
        lastWorn: "2024-02-15",
        image:
          "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
        favorite: true,
        season: "winter",
        occasions: ["party", "casual"],
        tags: ["leather", "stylish"],
      },
    ];
  };

  const filterAndSortItems = () => {
    let filtered = [...items];

    // Apply category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.brand.toLowerCase().includes(query) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(query)),
      );
    }

    // Apply custom filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value.length > 0) {
        filtered = filtered.filter((item) => value.includes(item[key]));
      }
    });

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.purchaseDate) - new Date(a.purchaseDate);
        case "price-high":
          return b.price - a.price;
        case "price-low":
          return a.price - b.price;
        case "wearCount":
          return b.wearCount - a.wearCount;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredItems(filtered);
  };

  const calculateStats = () => {
    const totalItems = items.length;
    const totalValue = items.reduce((sum, item) => sum + item.price, 0);

    const mostWorn = items.reduce(
      (max, item) => (item.wearCount > (max?.wearCount || 0) ? item : max),
      null,
    );

    const categories = {};
    const seasons = {};
    const occasions = {};

    items.forEach((item) => {
      // Category counts
      categories[item.category] = (categories[item.category] || 0) + 1;

      // Season counts
      if (item.season) {
        seasons[item.season] = (seasons[item.season] || 0) + 1;
      }

      // Occasion counts
      item.occasions?.forEach((occ) => {
        occasions[occ] = (occasions[occ] || 0) + 1;
      });
    });

    setStats({
      totalItems,
      totalValue,
      mostWorn,
      categories,
      seasons,
      occasions,
    });
  };

  // Add item to wardrobe
  const addItem = useCallback(
    async (item) => {
      setLoading(true);
      try {
        const newItem = {
          ...item,
          id: Date.now(),
          wearCount: 0,
          purchaseDate: new Date().toISOString().split("T")[0],
        };

        const updated = [...items, newItem];
        setItems(updated);

        if (user) {
          localStorage.setItem(`wardrobe_${user.id}`, JSON.stringify(updated));
        }

        return newItem;
      } catch (err) {
        setError("Failed to add item");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [items, user],
  );

  // Update item
  const updateItem = useCallback(
    async (itemId, updates) => {
      setLoading(true);
      try {
        const updated = items.map((item) =>
          item.id === itemId ? { ...item, ...updates } : item,
        );
        setItems(updated);

        if (user) {
          localStorage.setItem(`wardrobe_${user.id}`, JSON.stringify(updated));
        }

        return true;
      } catch (err) {
        setError("Failed to update item");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [items, user],
  );

  // Delete item
  const deleteItem = useCallback(
    async (itemId) => {
      setLoading(true);
      try {
        const updated = items.filter((item) => item.id !== itemId);
        setItems(updated);

        if (user) {
          localStorage.setItem(`wardrobe_${user.id}`, JSON.stringify(updated));
        }

        return true;
      } catch (err) {
        setError("Failed to delete item");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [items, user],
  );

  // Increment wear count
  const incrementWear = useCallback(
    async (itemId) => {
      const item = items.find((i) => i.id === itemId);
      if (!item) return false;

      return updateItem(itemId, {
        wearCount: item.wearCount + 1,
        lastWorn: new Date().toISOString().split("T")[0],
      });
    },
    [items, updateItem],
  );

  // Toggle favorite
  const toggleFavorite = useCallback(
    async (itemId) => {
      const item = items.find((i) => i.id === itemId);
      if (!item) return false;

      return updateItem(itemId, { favorite: !item.favorite });
    },
    [items, updateItem],
  );

  // Get categories for filter
  const getCategories = useCallback(() => {
    const cats = [...new Set(items.map((item) => item.category))];
    return cats.map((cat) => ({
      id: cat,
      name: cat.charAt(0).toUpperCase() + cat.slice(1),
      count: items.filter((item) => item.category === cat).length,
    }));
  }, [items]);

  // Get brands for filter
  const getBrands = useCallback(() => {
    const brands = [...new Set(items.map((item) => item.brand))];
    return brands.map((brand) => ({
      id: brand,
      name: brand,
      count: items.filter((item) => item.brand === brand).length,
    }));
  }, [items]);

  // Get sizes for filter
  const getSizes = useCallback(() => {
    const sizes = [...new Set(items.map((item) => item.size))];
    return sizes.map((size) => ({
      id: size,
      name: size,
      count: items.filter((item) => item.size === size).length,
    }));
  }, [items]);

  // Get colors for filter
  const getColors = useCallback(() => {
    const colors = [...new Set(items.map((item) => item.color))];
    return colors.map((color) => ({
      id: color,
      name: color.charAt(0).toUpperCase() + color.slice(1),
      count: items.filter((item) => item.color === color).length,
    }));
  }, [items]);

  return {
    loading,
    error,
    items,
    filteredItems,
    stats,
    selectedCategory,
    searchQuery,
    sortBy,
    filters,
    setSelectedCategory,
    setSearchQuery,
    setSortBy,
    setFilters,
    addItem,
    updateItem,
    deleteItem,
    incrementWear,
    toggleFavorite,
    getCategories,
    getBrands,
    getSizes,
    getColors,
    refresh: loadWardrobe,
  };
};

export default useWardrobe;
