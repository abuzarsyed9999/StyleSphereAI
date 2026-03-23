// src/pages/ai-stylist/hooks/useFestival.js
import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../../../context/AuthContext";

// Indian festivals data
const FESTIVALS = [
  {
    id: "diwali",
    name: "Diwali",
    emoji: "🪔",
    color: "#f59e0b",
    date: "2025-10-20",
    description: "Festival of Lights",
    dressCode: "Traditional/Ethnic",
    colors: ["Gold", "Red", "Orange"],
    days: 5,
    region: "All India",
    outfitTips: ["Silk sarees", "Kurtas", "Lehengas", "Jewelry"],
  },
  {
    id: "eid",
    name: "Eid",
    emoji: "🌙",
    color: "#10b981",
    date: "2025-04-10",
    description: "Eid al-Fitr",
    dressCode: "Traditional/Festive",
    colors: ["Green", "Gold", "White"],
    days: 1,
    region: "All India",
    outfitTips: ["Kurtas", "Sherwanis", "Ethnic wear"],
  },
  {
    id: "holi",
    name: "Holi",
    emoji: "🌈",
    color: "#8b5cf6",
    date: "2025-03-14",
    description: "Festival of Colors",
    dressCode: "Casual/White",
    colors: ["White", "Bright colors"],
    days: 1,
    region: "All India",
    outfitTips: ["White clothes", "Comfortable wear", "Old clothes"],
  },
  {
    id: "navratri",
    name: "Navratri",
    emoji: "💃",
    color: "#ec4899",
    date: "2025-09-22",
    description: "Nine nights of dance",
    dressCode: "Traditional/Garba",
    colors: ["Bright", "Colorful"],
    days: 9,
    region: "Gujarat, Maharashtra",
    outfitTips: ["Chaniya choli", "Kurtis", "Dresses"],
  },
  {
    id: "pongal",
    name: "Pongal",
    emoji: "🌾",
    color: "#f97316",
    date: "2025-01-15",
    description: "Harvest Festival",
    dressCode: "Traditional",
    colors: ["Yellow", "Orange", "Green"],
    days: 4,
    region: "Tamil Nadu",
    outfitTips: ["Cotton sarees", "Veshti", "Traditional wear"],
  },
  {
    id: "raksha",
    name: "Raksha Bandhan",
    emoji: "🎀",
    color: "#ec4899",
    date: "2025-08-09",
    description: "Sibling bond",
    dressCode: "Traditional",
    colors: ["Red", "Gold", "Maroon"],
    days: 1,
    region: "All India",
    outfitTips: ["Kurtas", "Ethnic wear", "Festive clothes"],
  },
  {
    id: "ganesh",
    name: "Ganesh Chaturthi",
    emoji: "🐘",
    color: "#f97316",
    date: "2025-08-27",
    description: "Lord Ganesha's birthday",
    dressCode: "Traditional",
    colors: ["Red", "Orange", "Yellow"],
    days: 10,
    region: "Maharashtra",
    outfitTips: ["Traditional wear", "Kurtas", "Sarees"],
  },
  {
    id: "dussehra",
    name: "Dussehra",
    emoji: "🏹",
    color: "#f59e0b",
    date: "2025-10-02",
    description: "Victory of good over evil",
    dressCode: "Traditional",
    colors: ["Red", "Gold", "Maroon"],
    days: 1,
    region: "All India",
    outfitTips: ["Ethnic wear", "Traditional clothes"],
  },
  {
    id: "onam",
    name: "Onam",
    emoji: "🌼",
    color: "#10b981",
    date: "2025-09-05",
    description: "Kerala harvest festival",
    dressCode: "Traditional",
    colors: ["White", "Gold", "Green"],
    days: 10,
    region: "Kerala",
    outfitTips: ["Kasavu saree", "Mundu", "Traditional wear"],
  },
  {
    id: "christmas",
    name: "Christmas",
    emoji: "🎄",
    color: "#ef4444",
    date: "2025-12-25",
    description: "Merry Christmas",
    dressCode: "Festive/Party",
    colors: ["Red", "Green", "White"],
    days: 1,
    region: "All India",
    outfitTips: ["Party wear", "Festive clothes", "Red/Green outfits"],
  },
];

export const useFestival = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentFestival, setCurrentFestival] = useState(null);
  const [upcomingFestivals, setUpcomingFestivals] = useState([]);
  const [selectedFestival, setSelectedFestival] = useState(null);
  const [userRegion, setUserRegion] = useState("All India");

  // Load user region from profile
  useEffect(() => {
    if (user) {
      // In production, get from user profile
      const savedRegion = localStorage.getItem(`user_region_${user.id}`);
      if (savedRegion) {
        setUserRegion(savedRegion);
      }
    }
  }, [user]);

  // Calculate current and upcoming festivals
  useEffect(() => {
    const today = new Date();

    // Find current festival (if any)
    const current = FESTIVALS.find((f) => {
      const festivalDate = new Date(f.date);
      const endDate = new Date(festivalDate);
      endDate.setDate(endDate.getDate() + (f.days || 1));
      return today >= festivalDate && today <= endDate;
    });

    setCurrentFestival(current);

    // Find upcoming festivals
    const upcoming = FESTIVALS.filter((f) => new Date(f.date) > today)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 5);

    setUpcomingFestivals(upcoming);
  }, []);

  // Get festivals by region
  const getFestivalsByRegion = useCallback((region) => {
    if (region === "All India") {
      return FESTIVALS;
    }
    return FESTIVALS.filter(
      (f) => f.region === region || f.region === "All India",
    );
  }, []);

  // Get festival by ID
  const getFestivalById = useCallback((id) => {
    return FESTIVALS.find((f) => f.id === id);
  }, []);

  // Get festival by date
  const getFestivalByDate = useCallback((date) => {
    const targetDate = new Date(date);
    return FESTIVALS.find((f) => {
      const festivalDate = new Date(f.date);
      return festivalDate.toDateString() === targetDate.toDateString();
    });
  }, []);

  // Get outfit recommendations for festival
  const getOutfitRecommendations = useCallback((festivalId) => {
    const festival = FESTIVALS.find((f) => f.id === festivalId);
    if (!festival) return [];

    return festival.outfitTips || [];
  }, []);

  // Get color palette for festival
  const getColorPalette = useCallback((festivalId) => {
    const festival = FESTIVALS.find((f) => f.id === festivalId);
    return festival?.colors || [];
  }, []);

  // Get days until festival
  const getDaysUntil = useCallback((festivalId) => {
    const festival = FESTIVALS.find((f) => f.id === festivalId);
    if (!festival) return null;

    const today = new Date();
    const festivalDate = new Date(festival.date);
    const diffTime = festivalDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
  }, []);

  // Check if festival is active
  const isFestivalActive = useCallback((festivalId) => {
    const festival = FESTIVALS.find((f) => f.id === festivalId);
    if (!festival) return false;

    const today = new Date();
    const startDate = new Date(festival.date);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + (festival.days || 1));

    return today >= startDate && today <= endDate;
  }, []);

  // Get upcoming festivals for region
  const getUpcomingForRegion = useCallback((region) => {
    const today = new Date();
    return FESTIVALS.filter(
      (f) =>
        (f.region === region || f.region === "All India") &&
        new Date(f.date) > today,
    ).sort((a, b) => new Date(a.date) - new Date(b.date));
  }, []);

  return {
    loading,
    error,
    currentFestival,
    upcomingFestivals,
    selectedFestival,
    userRegion,
    setSelectedFestival,
    setUserRegion,
    getFestivalsByRegion,
    getFestivalById,
    getFestivalByDate,
    getOutfitRecommendations,
    getColorPalette,
    getDaysUntil,
    isFestivalActive,
    getUpcomingForRegion,
    allFestivals: FESTIVALS,
  };
};

export default useFestival;
