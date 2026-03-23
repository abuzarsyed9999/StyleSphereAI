// src/pages/ai-stylist/hooks/useGiftFinder.js
import { useState, useCallback, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useGiftFinder = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [savedGifts, setSavedGifts] = useState([]);
  const [history, setHistory] = useState([]);
  const [preferences, setPreferences] = useState({});

  // Load saved gifts and history
  useEffect(() => {
    if (user) {
      loadSavedGifts();
      loadHistory();
    }
  }, [user]);

  const loadSavedGifts = () => {
    try {
      const saved = localStorage.getItem(`saved_gifts_${user?.id}`);
      if (saved) {
        setSavedGifts(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load saved gifts:", err);
    }
  };

  const loadHistory = () => {
    try {
      const saved = localStorage.getItem(`gift_history_${user?.id}`);
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  };

  // Find gifts based on criteria
  const findGifts = useCallback(
    async (criteria) => {
      setLoading(true);
      setError(null);

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Mock gift recommendations based on criteria
        const gifts = generateGiftRecommendations(criteria);
        setRecommendations(gifts);

        // Save to history
        const searchEntry = {
          id: Date.now(),
          criteria,
          results: gifts.length,
          timestamp: new Date().toISOString(),
        };

        const updatedHistory = [searchEntry, ...history].slice(0, 20);
        setHistory(updatedHistory);

        if (user) {
          localStorage.setItem(
            `gift_history_${user.id}`,
            JSON.stringify(updatedHistory),
          );
        }

        return gifts;
      } catch (err) {
        setError("Failed to find gifts");
        return [];
      } finally {
        setLoading(false);
      }
    },
    [history, user],
  );

  // Generate mock gift recommendations
  const generateGiftRecommendations = (criteria) => {
    const { relationship, occasion, budget, interests, personality } = criteria;

    const allGifts = [
      {
        id: 1001,
        name: "Titan Raga Analog Watch",
        category: "accessories",
        price: 3999,
        originalPrice: 5999,
        discount: 33,
        brand: "Titan",
        rating: 4.5,
        reviews: 1234,
        image:
          "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
        occasions: ["birthday", "anniversary", "valentine"],
        relationships: ["spouse", "partner", "parent"],
        tags: ["elegant", "premium", "gift-worthy"],
        matchScore: 98,
      },
      {
        id: 1002,
        name: "Fastrack Analog Watch",
        category: "accessories",
        price: 1995,
        originalPrice: 2995,
        discount: 33,
        brand: "Fastrack",
        rating: 4.3,
        reviews: 3456,
        image:
          "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
        occasions: ["birthday", "graduation", "promotion"],
        relationships: ["sibling", "friend", "colleague"],
        tags: ["sporty", "casual", "trendy"],
        matchScore: 92,
      },
      {
        id: 1003,
        name: "Tanishq Gold Necklace",
        category: "jewelry",
        price: 24999,
        originalPrice: 29999,
        discount: 16,
        brand: "Tanishq",
        rating: 4.8,
        reviews: 567,
        image:
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
        occasions: ["wedding", "anniversary", "engagement"],
        relationships: ["spouse", "partner", "parent"],
        tags: ["traditional", "premium", "heirloom"],
        matchScore: 96,
      },
      {
        id: 1004,
        name: "Samsung Galaxy Buds2 Pro",
        category: "electronics",
        price: 9999,
        originalPrice: 11999,
        discount: 16,
        brand: "Samsung",
        rating: 4.6,
        reviews: 2345,
        image:
          "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500",
        occasions: ["birthday", "promotion", "graduation"],
        relationships: ["sibling", "friend", "colleague"],
        tags: ["tech", "wireless", "premium"],
        matchScore: 94,
      },
      {
        id: 1005,
        name: "Forest Essentials Gift Hamper",
        category: "beauty",
        price: 2999,
        originalPrice: 3999,
        discount: 25,
        brand: "Forest Essentials",
        rating: 4.7,
        reviews: 890,
        image:
          "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
        occasions: ["diwali", "eid", "mothers-day"],
        relationships: ["parent", "spouse", "friend"],
        tags: ["luxury", "natural", "gift-set"],
        matchScore: 95,
      },
      {
        id: 1006,
        name: "Prestige Smart Grill",
        category: "kitchen",
        price: 3999,
        originalPrice: 5499,
        discount: 27,
        brand: "Prestige",
        rating: 4.4,
        reviews: 1567,
        image:
          "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500",
        occasions: ["housewarming", "anniversary", "diwali"],
        relationships: ["parent", "colleague", "neighbor"],
        tags: ["useful", "kitchen", "appliance"],
        matchScore: 88,
      },
      {
        id: 1007,
        name: "Levi's Denim Jacket",
        category: "fashion",
        price: 3999,
        originalPrice: 5999,
        discount: 33,
        brand: "Levi's",
        rating: 4.5,
        reviews: 3456,
        image:
          "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
        occasions: ["birthday", "christmas", "new-year"],
        relationships: ["sibling", "friend", "child"],
        tags: ["stylish", "denim", "casual"],
        matchScore: 89,
      },
      {
        id: 1008,
        name: "Kindle Paperwhite",
        category: "electronics",
        price: 12999,
        originalPrice: 14999,
        discount: 13,
        brand: "Amazon",
        rating: 4.7,
        reviews: 5678,
        image:
          "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=500",
        occasions: ["birthday", "graduation", "retirement"],
        relationships: ["parent", "friend", "colleague"],
        tags: ["reading", "tech", "useful"],
        matchScore: 91,
      },
    ];

    // Filter based on criteria
    let filtered = allGifts.filter((gift) => {
      let match = true;

      if (relationship && !gift.relationships.includes(relationship)) {
        match = false;
      }

      if (occasion && !gift.occasions.includes(occasion)) {
        match = false;
      }

      if (budget && (gift.price > budget.max || gift.price < budget.min)) {
        match = false;
      }

      return match;
    });

    // Sort by match score
    filtered.sort((a, b) => b.matchScore - a.matchScore);

    return filtered.slice(0, 10);
  };

  // Save gift to wishlist
  const saveGift = useCallback(
    async (gift) => {
      try {
        const updated = [
          ...savedGifts,
          { ...gift, savedAt: new Date().toISOString() },
        ];
        setSavedGifts(updated);

        if (user) {
          localStorage.setItem(
            `saved_gifts_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to save gift");
        return false;
      }
    },
    [savedGifts, user],
  );

  // Remove saved gift
  const removeSavedGift = useCallback(
    async (giftId) => {
      try {
        const updated = savedGifts.filter((g) => g.id !== giftId);
        setSavedGifts(updated);

        if (user) {
          localStorage.setItem(
            `saved_gifts_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to remove gift");
        return false;
      }
    },
    [savedGifts, user],
  );

  // Get gift details
  const getGiftDetails = useCallback(
    async (giftId) => {
      setLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 500));

        const gift =
          recommendations.find((g) => g.id === giftId) ||
          savedGifts.find((g) => g.id === giftId);

        return gift || null;
      } catch (err) {
        setError("Failed to get gift details");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [recommendations, savedGifts],
  );

  // Clear history
  const clearHistory = useCallback(() => {
    setHistory([]);
    if (user) {
      localStorage.removeItem(`gift_history_${user.id}`);
    }
  }, [user]);

  return {
    loading,
    error,
    recommendations,
    savedGifts,
    history,
    preferences,
    findGifts,
    saveGift,
    removeSavedGift,
    getGiftDetails,
    clearHistory,
  };
};

export default useGiftFinder;
