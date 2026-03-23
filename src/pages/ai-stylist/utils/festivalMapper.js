// src/pages/ai-stylist/utils/festivalMapper.js
// Map festivals to outfit recommendations

import { FESTIVALS } from "../data/festivals";

/**
 * Get outfit recommendation for a festival
 * @param {string} festivalId - Festival ID
 * @returns {Object} - Festival outfit recommendations
 */
export const getOutfitForFestival = (festivalId) => {
  const festival = FESTIVALS.find((f) => f.id === festivalId);
  if (!festival) return getDefaultFestivalOutfit();

  return {
    festival: festival.name,
    date: festival.date,
    description: festival.description,
    dressCode: festival.dressCode,
    colors: festival.colors,
    outfitSuggestions: festival.outfitSuggestions || [],
    giftIdeas: festival.giftIdeas || [],
    food: festival.food || [],
    rituals: festival.rituals || [],
    traditions: festival.traditions || [],
  };
};

/**
 * Get default festival outfit
 * @returns {Object} - Default outfit
 */
const getDefaultFestivalOutfit = () => ({
  festival: "Festival",
  dressCode: "Traditional/Ethnic",
  colors: ["Red", "Gold", "Orange"],
  outfitSuggestions: ["Kurta", "Saree", "Lehenga"],
});

/**
 * Get outfit by festival type
 * @param {string} type - Festival type (religious, harvest, national)
 * @returns {Array} - Festival suggestions
 */
export const getOutfitsByFestivalType = (type) => {
  const typeMap = {
    religious: ["Diwali", "Eid", "Navratri", "Ganesh Chaturthi"],
    harvest: ["Pongal", "Onam", "Bihu", "Lohri"],
    national: ["Republic Day", "Independence Day", "Gandhi Jayanti"],
  };

  const festivalNames = typeMap[type] || [];
  return festivalNames
    .map((name) => {
      const festival = FESTIVALS.find((f) => f.name === name);
      return festival ? getOutfitForFestival(festival.id) : null;
    })
    .filter(Boolean);
};

/**
 * Get upcoming festivals with outfit suggestions
 * @param {number} days - Days to look ahead
 * @returns {Array} - Upcoming festivals with outfits
 */
export const getUpcomingFestivalOutfits = (days = 30) => {
  const today = new Date();
  const upcoming = FESTIVALS.filter((f) => {
    const festivalDate = new Date(f.date);
    const diffTime = festivalDate - today;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return diffDays > 0 && diffDays <= days;
  }).sort((a, b) => new Date(a.date) - new Date(b.date));

  return upcoming.map((festival) => ({
    ...getOutfitForFestival(festival.id),
    daysUntil: Math.ceil(
      (new Date(festival.date) - today) / (1000 * 60 * 60 * 24),
    ),
    date: festival.date,
  }));
};

/**
 * Get color palette for festival
 * @param {string} festivalId - Festival ID
 * @returns {Array} - Color palette
 */
export const getFestivalColorPalette = (festivalId) => {
  const festival = FESTIVALS.find((f) => f.id === festivalId);
  return festival?.colors || ["Red", "Gold", "Orange"];
};

/**
 * Get dress code for festival
 * @param {string} festivalId - Festival ID
 * @returns {string} - Dress code
 */
export const getFestivalDressCode = (festivalId) => {
  const festival = FESTIVALS.find((f) => f.id === festivalId);
  return festival?.dressCode || "Traditional/Ethnic";
};

/**
 * Get outfit tips for festival
 * @param {string} festivalId - Festival ID
 * @returns {Array} - Outfit tips
 */
export const getFestivalOutfitTips = (festivalId) => {
  const festival = FESTIVALS.find((f) => f.id === festivalId);
  return (
    festival?.outfitTips || [
      "Choose traditional colors",
      "Comfortable fit for long hours",
      "Accessorize with traditional jewelry",
    ]
  );
};

/**
 * Get festival by region
 * @param {string} region - Region name
 * @returns {Array} - Festivals in region
 */
export const getFestivalsByRegion = (region) => {
  return FESTIVALS.filter(
    (f) => f.region === region || f.region === "All India",
  ).map((f) => getOutfitForFestival(f.id));
};

/**
 * Get festival by month
 * @param {number} month - Month (0-11)
 * @returns {Array} - Festivals in month
 */
export const getFestivalsByMonth = (month) => {
  return FESTIVALS.filter((f) => new Date(f.date).getMonth() === month).map(
    (f) => getOutfitForFestival(f.id),
  );
};

/**
 * Get complete festival styling guide
 * @param {string} festivalId - Festival ID
 * @returns {Object} - Complete styling guide
 */
export const getFestivalStylingGuide = (festivalId) => {
  const festival = FESTIVALS.find((f) => f.id === festivalId);
  if (!festival) return null;

  const today = new Date();
  const festivalDate = new Date(festival.date);
  const daysUntil = Math.ceil((festivalDate - today) / (1000 * 60 * 60 * 24));

  return {
    festival: festival.name,
    date: festival.date,
    daysUntil,
    description: festival.description,
    dressCode: festival.dressCode,
    colors: festival.colors,
    outfitSuggestions: festival.outfitSuggestions || [],
    giftIdeas: festival.giftIdeas || [],
    food: festival.food || [],
    traditions: festival.traditions || [],
    preparation: {
      timeline: getPreparationTimeline(daysUntil),
      shopping: getShoppingList(festival),
      tips: festival.outfitTips || [],
    },
  };
};

/**
 * Get preparation timeline based on days until festival
 * @param {number} daysUntil - Days until festival
 * @returns {Array} - Timeline tasks
 */
const getPreparationTimeline = (daysUntil) => {
  if (daysUntil > 30) {
    return [
      { days: "30+ days", task: "Start planning outfit themes" },
      { days: "25 days", task: "Research trends and styles" },
      { days: "20 days", task: "Create outfit shortlist" },
      { days: "15 days", task: "Start shopping" },
      { days: "10 days", task: "Order online" },
      { days: "5 days", task: "Try outfits and accessories" },
      { days: "1 day", task: "Final preparations" },
    ];
  } else if (daysUntil > 15) {
    return [
      { days: `${daysUntil} days`, task: "Finalize outfit choice" },
      { days: `${daysUntil - 5} days`, task: "Purchase outfit" },
      { days: `${daysUntil - 2} days`, task: "Accessories shopping" },
      { days: "1 day", task: "Final trial" },
    ];
  } else {
    return [
      { days: `${daysUntil} days`, task: "Quick purchase from local stores" },
      { days: `${daysUntil - 1} days`, task: "Ready outfit" },
    ];
  }
};

/**
 * Get shopping list for festival
 * @param {Object} festival - Festival object
 * @returns {Array} - Shopping list items
 */
const getShoppingList = (festival) => {
  return [
    ...(festival.outfitSuggestions || []).map((item) => ({
      item,
      priority: "High",
    })),
    ...(festival.colors || []).map((color) => ({
      item: `${color} accessories`,
      priority: "Medium",
    })),
    { item: "Traditional jewelry", priority: "High" },
    { item: "Footwear", priority: "Medium" },
    { item: "Gifts for family", priority: "Medium" },
    ...(festival.food || []).map((food) => ({ item: food, priority: "Low" })),
  ];
};

export default {
  getOutfitForFestival,
  getOutfitsByFestivalType,
  getUpcomingFestivalOutfits,
  getFestivalColorPalette,
  getFestivalDressCode,
  getFestivalOutfitTips,
  getFestivalsByRegion,
  getFestivalsByMonth,
  getFestivalStylingGuide,
};
