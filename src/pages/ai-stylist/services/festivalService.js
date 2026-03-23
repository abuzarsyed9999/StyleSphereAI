// src/pages/ai-stylist/services/festivalService.js
// Festival calendar and detection service

import { FESTIVALS } from "../data/festivals";

/**
 * Get all festivals
 * @returns {Array} - All festivals
 */
export const getAllFestivals = () => {
  return FESTIVALS;
};

/**
 * Get festival by ID
 * @param {string} festivalId - Festival ID
 * @returns {Object} - Festival details
 */
export const getFestivalById = (festivalId) => {
  return FESTIVALS.find((f) => f.id === festivalId);
};

/**
 * Get current festival
 * @returns {Object|null} - Current festival
 */
export const getCurrentFestival = () => {
  const today = new Date();
  return FESTIVALS.find((f) => {
    const festivalDate = new Date(f.date);
    const endDate = new Date(festivalDate);
    endDate.setDate(endDate.getDate() + (f.days || 1));
    return today >= festivalDate && today <= endDate;
  });
};

/**
 * Get upcoming festivals
 * @param {number} days - Days to look ahead
 * @returns {Array} - Upcoming festivals
 */
export const getUpcomingFestivals = (days = 90) => {
  const today = new Date();
  const futureDate = new Date(today);
  futureDate.setDate(today.getDate() + days);

  return FESTIVALS.filter((f) => {
    const festivalDate = new Date(f.date);
    return festivalDate > today && festivalDate <= futureDate;
  }).sort((a, b) => new Date(a.date) - new Date(b.date));
};

/**
 * Get festivals by month
 * @param {number} month - Month (0-11)
 * @returns {Array} - Festivals in month
 */
export const getFestivalsByMonth = (month) => {
  return FESTIVALS.filter((f) => new Date(f.date).getMonth() === month).sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  );
};

/**
 * Get festivals by region
 * @param {string} region - Region name
 * @returns {Array} - Festivals in region
 */
export const getFestivalsByRegion = (region) => {
  return FESTIVALS.filter(
    (f) => f.region === region || f.region === "All India",
  );
};

/**
 * Get festival recommendations based on date
 * @param {Date} date - Date to check
 * @returns {Array} - Festival recommendations
 */
export const getFestivalRecommendations = (date = new Date()) => {
  const festivals = getUpcomingFestivals(60);

  return festivals.map((festival) => ({
    ...festival,
    daysUntil: Math.ceil(
      (new Date(festival.date) - date) / (1000 * 60 * 60 * 24),
    ),
    outfitSuggestions: festival.outfitSuggestions || [],
    colorPalette: festival.colors || [],
    shoppingList: generateShoppingList(festival),
    preparation: generatePreparationTimeline(festival, date),
  }));
};

/**
 * Generate shopping list for festival
 * @param {Object} festival - Festival object
 * @returns {Array} - Shopping list
 */
const generateShoppingList = (festival) => {
  return [
    ...(festival.outfitSuggestions || []).map((item) => ({
      item,
      category: "clothing",
      priority: "High",
    })),
    ...(festival.colors || []).map((color) => ({
      item: `${color} accessories`,
      category: "accessories",
      priority: "Medium",
    })),
    { item: "Traditional jewelry", category: "jewelry", priority: "High" },
    { item: "Footwear", category: "footwear", priority: "Medium" },
    { item: "Gifts for family", category: "gifts", priority: "Medium" },
  ];
};

/**
 * Generate preparation timeline
 * @param {Object} festival - Festival object
 * @param {Date} currentDate - Current date
 * @returns {Array} - Timeline
 */
const generatePreparationTimeline = (festival, currentDate) => {
  const daysUntil = Math.ceil(
    (new Date(festival.date) - currentDate) / (1000 * 60 * 60 * 24),
  );
  const timeline = [];

  if (daysUntil > 30) {
    timeline.push(
      { days: "30+ days", task: "Start planning outfit themes" },
      { days: "25 days", task: "Research trends and styles" },
      { days: "20 days", task: "Create outfit shortlist" },
      { days: "15 days", task: "Start shopping" },
      { days: "10 days", task: "Order online" },
      { days: "5 days", task: "Try outfits and accessories" },
      { days: "1 day", task: "Final preparations" },
    );
  } else if (daysUntil > 15) {
    timeline.push(
      { days: `${daysUntil} days`, task: "Finalize outfit choice" },
      { days: `${daysUntil - 5} days`, task: "Purchase outfit" },
      { days: `${daysUntil - 2} days`, task: "Accessories shopping" },
      { days: "1 day", task: "Final trial" },
    );
  } else {
    timeline.push(
      { days: `${daysUntil} days`, task: "Quick purchase from local stores" },
      { days: `${daysUntil - 1} days`, task: "Ready outfit" },
    );
  }

  return timeline;
};

/**
 * Get festival countdown
 * @param {string} festivalId - Festival ID
 * @returns {Object} - Countdown info
 */
export const getFestivalCountdown = (festivalId) => {
  const festival = getFestivalById(festivalId);
  if (!festival) return null;

  const now = new Date();
  const festivalDate = new Date(festival.date);
  const diffTime = festivalDate - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return {
    festival: festival.name,
    date: festival.date,
    daysLeft: diffDays,
    isToday: diffDays === 0,
    isPast: diffDays < 0,
    message:
      diffDays > 0
        ? `${diffDays} days until ${festival.name}!`
        : diffDays === 0
          ? `Today is ${festival.name}!`
          : `${festival.name} has passed.`,
  };
};

/**
 * Check if today is a festival
 * @returns {Object|null} - Today's festival
 */
export const isFestivalToday = () => {
  const today = new Date().toISOString().split("T")[0];
  return FESTIVALS.find((f) => f.date === today);
};

/**
 * Get festivals between dates
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {Array} - Festivals in range
 */
export const getFestivalsBetweenDates = (startDate, endDate) => {
  return FESTIVALS.filter((f) => {
    const festivalDate = new Date(f.date);
    return festivalDate >= startDate && festivalDate <= endDate;
  });
};

/**
 * Get festival by name
 * @param {string} name - Festival name
 * @returns {Object|null} - Festival details
 */
export const getFestivalByName = (name) => {
  return FESTIVALS.find((f) => f.name.toLowerCase() === name.toLowerCase());
};

export default {
  getAllFestivals,
  getFestivalById,
  getCurrentFestival,
  getUpcomingFestivals,
  getFestivalsByMonth,
  getFestivalsByRegion,
  getFestivalRecommendations,
  getFestivalCountdown,
  isFestivalToday,
  getFestivalsBetweenDates,
  getFestivalByName,
};
