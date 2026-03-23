// src/pages/ai-stylist/services/sizePredictor.js
// Size prediction AI and measurement analysis

import { SIZE_CHARTS } from "../data/sizeCharts";

/**
 * Predict size based on measurements
 * @param {Object} measurements - User measurements
 * @param {string} brand - Brand name
 * @param {string} category - Clothing category
 * @returns {Object} - Size prediction
 */
export const predictSize = (measurements, brand, category) => {
  const brandChart = SIZE_CHARTS[category]?.[brand];

  if (!brandChart) {
    return {
      size: getGenericSize(measurements, category),
      confidence: 60,
      brand: "generic",
      alternatives: getAlternativeSizes(measurements, category),
    };
  }

  const { sizes } = brandChart;
  let predictedSize = null;
  let confidence = 0;
  let matchDetails = {};

  if (category === "shirts" || category === "ethnic") {
    const result = predictShirtSize(measurements, sizes);
    predictedSize = result.size;
    confidence = result.confidence;
    matchDetails = result.details;
  } else if (category === "jeans" || category === "bottoms") {
    const result = predictPantSize(measurements, sizes);
    predictedSize = result.size;
    confidence = result.confidence;
    matchDetails = result.details;
  } else if (category === "footwear") {
    const result = predictShoeSize(measurements, sizes);
    predictedSize = result.size;
    confidence = result.confidence;
    matchDetails = result.details;
  }

  const alternatives = getAlternativeSizes(
    measurements,
    category,
    predictedSize,
    sizes,
  );

  return {
    size: predictedSize,
    confidence,
    brand,
    brandFit: brandChart.fitNotes || "True to size",
    alternatives,
    matchDetails,
    recommendation: getFitRecommendation(confidence, brandChart?.fitNotes),
  };
};

/**
 * Predict shirt size
 * @param {Object} measurements - User measurements
 * @param {Array} sizes - Size chart
 * @returns {Object} - Size prediction
 */
const predictShirtSize = (measurements, sizes) => {
  const chest = measurements.chest || 96;
  let bestMatch = null;
  let minDiff = Infinity;
  let details = {};

  for (const size of sizes) {
    if (size.chest) {
      const diff = Math.abs(size.chest - chest);
      if (diff < minDiff) {
        minDiff = diff;
        bestMatch = size.size;
        details = {
          chestDiff: diff,
          sizeChest: size.chest,
        };
      }
    }
  }

  const confidence = calculateConfidence(minDiff, 5);
  return { size: bestMatch, confidence, details };
};

/**
 * Predict pant size
 * @param {Object} measurements - User measurements
 * @param {Array} sizes - Size chart
 * @returns {Object} - Size prediction
 */
const predictPantSize = (measurements, sizes) => {
  const waist = measurements.waist || 82;
  let bestMatch = null;
  let minDiff = Infinity;
  let details = {};

  for (const size of sizes) {
    if (size.waist) {
      const diff = Math.abs(size.waist - waist);
      if (diff < minDiff) {
        minDiff = diff;
        bestMatch = size.size;
        details = {
          waistDiff: diff,
          sizeWaist: size.waist,
        };
      }
    }
  }

  const confidence = calculateConfidence(minDiff, 3);
  return { size: bestMatch, confidence, details };
};

/**
 * Predict shoe size
 * @param {Object} measurements - User measurements
 * @param {Array} sizes - Size chart
 * @returns {Object} - Size prediction
 */
const predictShoeSize = (measurements, sizes) => {
  const footLength = measurements.foot_length || 26;
  let bestMatch = null;
  let minDiff = Infinity;
  let details = {};

  for (const size of sizes) {
    if (size.length) {
      const diff = Math.abs(size.length - footLength);
      if (diff < minDiff) {
        minDiff = diff;
        bestMatch = size.size;
        details = {
          lengthDiff: diff,
          sizeLength: size.length,
        };
      }
    }
  }

  const confidence = calculateConfidence(minDiff, 1);
  return { size: bestMatch, confidence, details };
};

/**
 * Calculate confidence based on measurement difference
 * @param {number} diff - Measurement difference
 * @param {number} threshold - Acceptable difference
 * @returns {number} - Confidence percentage
 */
const calculateConfidence = (diff, threshold) => {
  if (diff <= threshold) return 95;
  if (diff <= threshold * 2) return 80;
  if (diff <= threshold * 3) return 65;
  return 50;
};

/**
 * Get generic size based on measurements
 * @param {Object} measurements - User measurements
 * @param {string} category - Clothing category
 * @returns {string} - Generic size
 */
const getGenericSize = (measurements, category) => {
  if (category === "shirts" || category === "ethnic") {
    const chest = measurements.chest || 96;
    if (chest < 88) return "XS";
    if (chest < 92) return "S";
    if (chest < 96) return "M";
    if (chest < 100) return "L";
    if (chest < 104) return "XL";
    return "XXL";
  } else if (category === "jeans" || category === "bottoms") {
    const waist = measurements.waist || 82;
    if (waist < 71) return "28";
    if (waist < 76) return "30";
    if (waist < 81) return "32";
    if (waist < 86) return "34";
    if (waist < 91) return "36";
    return "38";
  } else if (category === "footwear") {
    const footLength = measurements.foot_length || 26;
    if (footLength < 24) return "6";
    if (footLength < 25) return "7";
    if (footLength < 26) return "8";
    if (footLength < 27) return "9";
    if (footLength < 28) return "10";
    return "11";
  }
  return "M";
};

/**
 * Get alternative sizes
 * @param {Object} measurements - User measurements
 * @param {string} category - Clothing category
 * @param {string} predictedSize - Predicted size
 * @param {Array} sizeChart - Size chart
 * @returns {Array} - Alternative sizes
 */
const getAlternativeSizes = (
  measurements,
  category,
  predictedSize,
  sizeChart = [],
) => {
  if (sizeChart.length) {
    return sizeChart
      .map((s) => s.size)
      .filter((s) => s !== predictedSize)
      .slice(0, 2);
  }

  // Generic alternatives
  if (category === "shirts") {
    return ["M", "L"];
  } else if (category === "jeans") {
    return ["32", "34"];
  } else if (category === "footwear") {
    return ["8", "9"];
  }
  return ["S", "L"];
};

/**
 * Get fit recommendation
 * @param {number} confidence - Confidence score
 * @param {string} brandFit - Brand fit notes
 * @returns {string} - Recommendation
 */
const getFitRecommendation = (confidence, brandFit) => {
  if (confidence >= 90) {
    return `Highly confident fit. ${brandFit || ""}`;
  } else if (confidence >= 75) {
    return `Good fit. Consider trying both this and adjacent size.`;
  } else {
    return `Estimated size. We recommend trying on if possible.`;
  }
};

/**
 * Get size chart for display
 * @param {string} brand - Brand name
 * @param {string} category - Clothing category
 * @returns {Object} - Size chart
 */
export const getSizeChart = (brand, category) => {
  return SIZE_CHARTS[category]?.[brand] || null;
};

/**
 * Compare sizes across brands
 * @param {string} size - Size in first brand
 * @param {string} fromBrand - First brand
 * @param {string} toBrand - Second brand
 * @param {string} category - Clothing category
 * @returns {Object} - Size comparison
 */
export const compareBrandSizes = (size, fromBrand, toBrand, category) => {
  const fromChart = SIZE_CHARTS[category]?.[fromBrand];
  const toChart = SIZE_CHARTS[category]?.[toBrand];

  if (!fromChart || !toChart) {
    return {
      fromSize: size,
      toSize: size,
      confidence: 50,
      advice: "Approximate conversion",
    };
  }

  const fromSizeData = fromChart.sizes.find((s) => s.size === size);
  if (!fromSizeData) return { fromSize: size, toSize: size, confidence: 50 };

  let toSize = null;
  let minDiff = Infinity;

  if (category === "shirts") {
    const chest = fromSizeData.chest;
    for (const s of toChart.sizes) {
      const diff = Math.abs(s.chest - chest);
      if (diff < minDiff) {
        minDiff = diff;
        toSize = s.size;
      }
    }
  } else if (category === "jeans") {
    const waist = fromSizeData.waist;
    for (const s of toChart.sizes) {
      const diff = Math.abs(s.waist - waist);
      if (diff < minDiff) {
        minDiff = diff;
        toSize = s.size;
      }
    }
  } else if (category === "footwear") {
    const length = fromSizeData.length;
    for (const s of toChart.sizes) {
      const diff = Math.abs(s.length - length);
      if (diff < minDiff) {
        minDiff = diff;
        toSize = s.size;
      }
    }
  }

  const confidence = calculateConfidence(minDiff, 2);

  return {
    fromBrand,
    fromSize: size,
    toBrand,
    toSize,
    confidence,
    advice: getConversionAdvice(confidence),
  };
};

/**
 * Get conversion advice based on confidence
 * @param {number} confidence - Confidence score
 * @returns {string} - Advice
 */
const getConversionAdvice = (confidence) => {
  if (confidence >= 90) return "Perfect match";
  if (confidence >= 75) return "Very similar fit";
  if (confidence >= 60) return "Should fit, but may vary";
  return "Approximate size, try if possible";
};

export default {
  predictSize,
  getSizeChart,
  compareBrandSizes,
};
