// src/pages/ai-stylist/utils/styleMatcher.js
// Style matching algorithms and compatibility scoring

import { STYLES } from "../data/styles";
import { COLORS } from "../data/colors";
import { BODY_TYPES } from "../data/bodyTypes";

/**
 * Calculate style compatibility score
 * @param {Array} userStyles - User's preferred styles
 * @param {Array} outfitStyles - Outfit's styles
 * @returns {number} - Compatibility score (0-100)
 */
export const calculateStyleCompatibility = (userStyles, outfitStyles) => {
  if (!userStyles?.length || !outfitStyles?.length) return 50;

  const matches = userStyles.filter((style) => outfitStyles.includes(style));
  const score =
    (matches.length / Math.max(userStyles.length, outfitStyles.length)) * 100;

  return Math.round(score);
};

/**
 * Match outfit to body type
 * @param {string} bodyType - User's body type
 * @param {Object} outfit - Outfit details
 * @returns {Object} - Body type compatibility
 */
export const matchBodyType = (bodyType, outfit) => {
  const bodyTypeData = BODY_TYPES.find((b) => b.id === bodyType);
  if (!bodyTypeData) return { score: 100, advice: "Universal fit" };

  let score = 100;
  const issues = [];

  // Check if outfit has any items that should be avoided
  outfit.items?.forEach((item) => {
    if (
      bodyTypeData.avoid?.some((a) => item.category?.includes(a.toLowerCase()))
    ) {
      score -= 15;
      issues.push(`${item.name} may not be ideal for your body type`);
    }
  });

  // Check if outfit matches recommended styles
  const hasRecommended = outfit.items?.some((item) =>
    bodyTypeData.suitableFor?.some(
      (s) =>
        item.category?.includes(s.toLowerCase()) ||
        item.style?.includes(s.toLowerCase()),
    ),
  );

  if (hasRecommended) {
    score += 10;
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    bodyType: bodyTypeData.label,
    issues,
    tips: bodyTypeData.tips,
    recommended: bodyTypeData.suitableFor,
    avoid: bodyTypeData.avoid,
  };
};

/**
 * Match outfit to occasion
 * @param {string} occasion - Occasion type
 * @param {Object} outfit - Outfit details
 * @returns {Object} - Occasion compatibility
 */
export const matchOccasion = (occasion, outfit) => {
  if (!occasion || !outfit) return { score: 50 };

  let score = 100;
  const mismatches = [];

  // Check occasion compatibility
  if (outfit.occasion && outfit.occasion !== occasion) {
    score -= 30;
    mismatches.push(`Designed for ${outfit.occasion}, not ${occasion}`);
  }

  // Check formality level
  const formalityMap = {
    wedding: 5,
    party: 4,
    date: 3,
    casual: 2,
    office: 3,
    interview: 4,
    festival: 4,
  };

  const outfitFormality = formalityMap[outfit.occasion] || 3;
  const requiredFormality = formalityMap[occasion] || 3;

  if (Math.abs(outfitFormality - requiredFormality) > 1) {
    score -= 20;
    mismatches.push("Formality level mismatch");
  }

  return {
    score: Math.max(0, score),
    occasion,
    mismatches,
    formality: {
      required: requiredFormality,
      actual: outfitFormality,
    },
  };
};

/**
 * Match outfit to weather
 * @param {Object} weather - Weather conditions
 * @param {Object} outfit - Outfit details
 * @returns {Object} - Weather compatibility
 */
export const matchWeather = (weather, outfit) => {
  if (!weather || !outfit) return { score: 50 };

  let score = 100;
  const warnings = [];

  const temp = weather.temperature || 25;

  // Check temperature compatibility
  outfit.items?.forEach((item) => {
    if (temp > 30 && item.fabric === "wool") {
      score -= 15;
      warnings.push(`${item.name} might be too warm`);
    }
    if (temp < 15 && item.fabric === "linen") {
      score -= 15;
      warnings.push(`${item.name} might be too light`);
    }
  });

  // Check weather condition
  if (
    weather.condition === "rainy" &&
    outfit.items?.some((i) => i.fabric === "leather")
  ) {
    score -= 20;
    warnings.push("Leather items may get damaged in rain");
  }

  if (weather.condition === "sunny" && outfit.colors?.includes("Black")) {
    score -= 10;
    warnings.push("Black absorbs heat, consider lighter colors");
  }

  return {
    score: Math.max(0, score),
    weather: weather.condition,
    temperature: temp,
    warnings,
    advice: getWeatherAdvice(weather, outfit),
  };
};

/**
 * Get weather advice
 * @param {Object} weather - Weather conditions
 * @param {Object} outfit - Outfit details
 * @returns {string} - Weather advice
 */
const getWeatherAdvice = (weather, outfit) => {
  if (weather.condition === "rainy") {
    return "Consider adding a raincoat or carrying an umbrella";
  }
  if (weather.condition === "sunny" && weather.temperature > 30) {
    return "Add sunglasses and a hat for sun protection";
  }
  if (weather.temperature < 20) {
    return "Consider adding a jacket or layers";
  }
  return "Weather appropriate outfit";
};

/**
 * Match colors for harmony
 * @param {Array} colors - Outfit colors
 * @returns {Object} - Color harmony analysis
 */
export const analyzeColorHarmony = (colors) => {
  if (!colors || colors.length < 2) {
    return { score: 100, harmony: "Monochromatic" };
  }

  const colorValues = colors.map((c) => {
    const color = COLORS.find(
      (col) => col.name.toLowerCase() === c.toLowerCase(),
    );
    return color || { category: "neutral" };
  });

  const categories = colorValues.map((c) => c.category);
  const uniqueCategories = [...new Set(categories)];

  let score = 100;
  let harmony = "Complementary";

  if (uniqueCategories.length === 1) {
    harmony = "Monochromatic";
    score = 90;
  } else if (
    uniqueCategories.includes("warm") &&
    uniqueCategories.includes("cool")
  ) {
    harmony = "Complementary";
    score = 85;
  } else if (uniqueCategories.includes("neutral")) {
    harmony = "Balanced";
    score = 80;
  }

  return {
    score,
    harmony,
    colors: colors,
    categories: uniqueCategories,
    recommendation: getColorRecommendation(uniqueCategories),
  };
};

/**
 * Get color recommendation
 * @param {Array} categories - Color categories
 * @returns {string} - Color recommendation
 */
const getColorRecommendation = (categories) => {
  if (categories.includes("warm") && categories.includes("cool")) {
    return "Great balance of warm and cool tones";
  }
  if (categories.includes("neutral")) {
    return "Neutrals are versatile and timeless";
  }
  if (categories.length === 1) {
    return "Monochromatic look is elegant";
  }
  return "Good color combination";
};

/**
 * Find similar styles
 * @param {string} styleId - Style ID
 * @param {number} limit - Number of results
 * @returns {Array} - Similar styles
 */
export const findSimilarStyles = (styleId, limit = 3) => {
  const style = STYLES.find((s) => s.id === styleId);
  if (!style) return [];

  return STYLES.filter((s) => s.id !== styleId)
    .map((s) => ({
      ...s,
      similarity: calculateStyleSimilarity(style, s),
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);
};

/**
 * Calculate similarity between two styles
 * @param {Object} style1 - First style
 * @param {Object} style2 - Second style
 * @returns {number} - Similarity score
 */
const calculateStyleSimilarity = (style1, style2) => {
  let score = 0;

  // Compare occasions
  const commonOccasions =
    style1.occasions?.filter((o) => style2.occasions?.includes(o)) || [];
  score += commonOccasions.length * 10;

  // Compare keywords
  const commonKeywords =
    style1.keywords?.filter((k) => style2.keywords?.includes(k)) || [];
  score += commonKeywords.length * 5;

  // Compare colors
  if (style1.colors && style2.colors) {
    const commonColors = style1.colors.filter((c) => style2.colors.includes(c));
    score += commonColors.length * 8;
  }

  return Math.min(score, 100);
};

/**
 * Get complete style match analysis
 * @param {Object} userProfile - User style profile
 * @param {Object} outfit - Outfit details
 * @returns {Object} - Complete analysis
 */
export const getStyleMatchAnalysis = (userProfile, outfit) => {
  const styleScore = calculateStyleCompatibility(
    userProfile.styles,
    outfit.styles,
  );
  const bodyMatch = matchBodyType(userProfile.bodyType, outfit);
  const occasionMatch = matchOccasion(userProfile.occasion, outfit);
  const weatherMatch = matchWeather(userProfile.weather, outfit);
  const colorAnalysis = analyzeColorHarmony(outfit.colors);

  const totalScore = Math.round(
    styleScore * 0.3 +
      bodyMatch.score * 0.2 +
      occasionMatch.score * 0.2 +
      weatherMatch.score * 0.15 +
      colorAnalysis.score * 0.15,
  );

  return {
    totalScore,
    components: {
      style: styleScore,
      body: bodyMatch.score,
      occasion: occasionMatch.score,
      weather: weatherMatch.score,
      color: colorAnalysis.score,
    },
    bodyMatch,
    occasionMatch,
    weatherMatch,
    colorAnalysis,
    recommendations: [
      ...(bodyMatch.issues || []),
      ...(occasionMatch.mismatches || []),
      ...(weatherMatch.warnings || []),
    ],
    strengths: getStrengths(styleScore, bodyMatch.score, occasionMatch.score),
  };
};

/**
 * Get style strengths
 * @param {number} styleScore - Style score
 * @param {number} bodyScore - Body score
 * @param {number} occasionScore - Occasion score
 * @returns {Array} - Strengths list
 */
const getStrengths = (styleScore, bodyScore, occasionScore) => {
  const strengths = [];
  if (styleScore > 80) strengths.push("Perfect style match");
  if (bodyScore > 80) strengths.push("Excellent fit for your body type");
  if (occasionScore > 80) strengths.push("Perfect for the occasion");
  return strengths;
};

export default {
  calculateStyleCompatibility,
  matchBodyType,
  matchOccasion,
  matchWeather,
  analyzeColorHarmony,
  findSimilarStyles,
  getStyleMatchAnalysis,
};
