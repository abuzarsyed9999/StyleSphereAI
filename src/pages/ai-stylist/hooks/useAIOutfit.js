// src/pages/ai-stylist/hooks/useAIOutfit.js
import { useState, useCallback, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useAIOutfit = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [outfits, setOutfits] = useState([]);
  const [savedOutfits, setSavedOutfits] = useState([]);
  const [history, setHistory] = useState([]);
  const [preferences, setPreferences] = useState({});

  // Load user's saved outfits and history
  useEffect(() => {
    if (user) {
      loadSavedOutfits();
      loadHistory();
      loadPreferences();
    }
  }, [user]);

  const loadSavedOutfits = () => {
    try {
      const saved = localStorage.getItem(`saved_outfits_${user?.id}`);
      if (saved) {
        setSavedOutfits(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load saved outfits:", err);
    }
  };

  const loadHistory = () => {
    try {
      const saved = localStorage.getItem(`outfit_history_${user?.id}`);
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  };

  const loadPreferences = () => {
    try {
      const saved = localStorage.getItem(`style_prefs_${user?.id}`);
      if (saved) {
        setPreferences(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load preferences:", err);
    }
  };

  // Generate outfit based on user preferences
  const generateOutfit = useCallback(
    async (params) => {
      setLoading(true);
      setError(null);

      try {
        // Simulate API call to AI service
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Mock AI response based on params
        const generatedOutfits = [
          {
            id: Date.now(),
            name: `${params.occasion || "Casual"} ${params.mood || "Style"}`,
            matchScore: Math.floor(Math.random() * 20) + 80,
            items: generateItems(params),
            totalPrice: Math.floor(Math.random() * 5000) + 2000,
            occasion: params.occasion || "casual",
            mood: params.mood || "relaxed",
            weather: params.weather || "sunny",
            image:
              "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500",
            likes: 0,
            saved: false,
          },
          {
            id: Date.now() + 1,
            name: `Evening ${params.occasion || "Party"} Look`,
            matchScore: Math.floor(Math.random() * 20) + 75,
            items: generateItems({ ...params, style: "party" }),
            totalPrice: Math.floor(Math.random() * 8000) + 3000,
            occasion: params.occasion || "party",
            mood: params.mood || "confident",
            weather: params.weather || "cool",
            image:
              "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
            likes: 0,
            saved: false,
          },
          {
            id: Date.now() + 2,
            name: `Professional ${params.occasion || "Office"} Wear`,
            matchScore: Math.floor(Math.random() * 20) + 85,
            items: generateItems({ ...params, style: "formal" }),
            totalPrice: Math.floor(Math.random() * 6000) + 3000,
            occasion: params.occasion || "office",
            mood: params.mood || "professional",
            weather: params.weather || "cloudy",
            image:
              "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
            likes: 0,
            saved: false,
          },
        ];

        setOutfits(generatedOutfits);

        // Save to history
        const newHistory = [...generatedOutfits, ...history].slice(0, 20);
        setHistory(newHistory);

        if (user) {
          localStorage.setItem(
            `outfit_history_${user.id}`,
            JSON.stringify(newHistory),
          );
        }

        return generatedOutfits;
      } catch (err) {
        setError(err.message || "Failed to generate outfits");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [user, history],
  );

  // Generate mock items helper
  const generateItems = (params) => {
    const items = [];
    const categories = ["shirt", "pants", "shoes", "accessory"];
    const brands = ["H&M", "Zara", "Levi's", "Bata", "Nike", "Adidas"];
    const colors = ["Black", "White", "Blue", "Gray", "Brown"];

    for (let i = 0; i < 3; i++) {
      items.push({
        id: Date.now() + i,
        name: `${categories[i].charAt(0).toUpperCase() + categories[i].slice(1)} ${i + 1}`,
        price: Math.floor(Math.random() * 1500) + 500,
        brand: brands[Math.floor(Math.random() * brands.length)],
        category: categories[i],
        color: colors[Math.floor(Math.random() * colors.length)],
        size: ["S", "M", "L", "XL"][Math.floor(Math.random() * 4)],
        image: `https://images.unsplash.com/photo-${1500000000 + i}?w=500`,
      });
    }
    return items;
  };

  // Save outfit to favorites
  const saveOutfit = useCallback(
    async (outfitId) => {
      try {
        const outfit = outfits.find((o) => o.id === outfitId);
        if (!outfit) throw new Error("Outfit not found");

        const updated = [
          ...savedOutfits,
          { ...outfit, savedAt: new Date().toISOString() },
        ];
        setSavedOutfits(updated);

        if (user) {
          localStorage.setItem(
            `saved_outfits_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return true;
      } catch (err) {
        setError(err.message);
        return false;
      }
    },
    [outfits, savedOutfits, user],
  );

  // Remove outfit from favorites
  const removeSavedOutfit = useCallback(
    async (outfitId) => {
      try {
        const updated = savedOutfits.filter((o) => o.id !== outfitId);
        setSavedOutfits(updated);

        if (user) {
          localStorage.setItem(
            `saved_outfits_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return true;
      } catch (err) {
        setError(err.message);
        return false;
      }
    },
    [savedOutfits, user],
  );

  // Like outfit
  const likeOutfit = useCallback(async (outfitId) => {
    setOutfits((prev) =>
      prev.map((o) =>
        o.id === outfitId ? { ...o, likes: (o.likes || 0) + 1 } : o,
      ),
    );
  }, []);

  // Get outfit recommendations based on user preferences
  const getRecommendations = useCallback(async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const recommendations = [
        {
          id: "rec1",
          name: "Based on your style",
          outfits: outfits.slice(0, 3),
        },
        {
          id: "rec2",
          name: "Trending in your city",
          outfits: outfits.slice(1, 4),
        },
      ];

      return recommendations;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [outfits]);

  // Update user style preferences
  const updatePreferences = useCallback(
    async (newPrefs) => {
      const updated = { ...preferences, ...newPrefs };
      setPreferences(updated);
      if (user) {
        localStorage.setItem(`style_prefs_${user.id}`, JSON.stringify(updated));
      }
    },
    [user, preferences],
  );

  // Clear history
  const clearHistory = useCallback(() => {
    setHistory([]);
    if (user) {
      localStorage.removeItem(`outfit_history_${user.id}`);
    }
  }, [user]);

  return {
    loading,
    error,
    outfits,
    savedOutfits,
    history,
    preferences,
    generateOutfit,
    saveOutfit,
    removeSavedOutfit,
    likeOutfit,
    getRecommendations,
    updatePreferences,
    clearHistory,
  };
};

export default useAIOutfit;
