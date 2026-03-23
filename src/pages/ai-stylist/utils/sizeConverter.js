// src/pages/ai-stylist/utils/sizeConverter.js
// Size conversion across brands and international standards

import { SIZE_CHARTS } from "../data/sizeCharts";

// International size systems
export const SIZE_SYSTEMS = {
  IN: "Indian",
  US: "American",
  UK: "British",
  EU: "European",
  JP: "Japanese",
  AU: "Australian",
};

/**
 * Convert size between different systems
 * @param {string|number} size - Size to convert
 * @param {string} fromSystem - Source system (IN, US, UK, EU)
 * @param {string} toSystem - Target system (IN, US, UK, EU)
 * @param {string} category - Clothing category (shirts, jeans, footwear)
 * @returns {string|number} - Converted size
 */
export const convertSizeSystem = (
  size,
  fromSystem,
  toSystem,
  category = "shirts",
) => {
  if (!size || fromSystem === toSystem) return size;

  // Use international conversion charts
  const conversionKey = `${fromSystem}_to_${toSystem}`;
  const conversion = SIZE_CHARTS.international?.[conversionKey]?.[category];

  if (conversion && conversion[size]) {
    return conversion[size];
  }

  // Fallback to approximate conversions
  const conversions = {
    shirts: {
      US_to_EU: { XS: 44, S: 46, M: 48, L: 50, XL: 52, XXL: 54 },
      EU_to_US: { 44: "XS", 46: "S", 48: "M", 50: "L", 52: "XL", 54: "XXL" },
      US_to_UK: { XS: "XS", S: "S", M: "M", L: "L", XL: "XL", XXL: "XXL" },
    },
    jeans: {
      US_to_EU: {
        28: 42,
        29: 43,
        30: 44,
        31: 45,
        32: 46,
        33: 47,
        34: 48,
        36: 50,
        38: 52,
      },
      EU_to_US: {
        42: 28,
        43: 29,
        44: 30,
        45: 31,
        46: 32,
        47: 33,
        48: 34,
        50: 36,
        52: 38,
      },
    },
    footwear: {
      US_to_EU: { 5: 36, 6: 37, 7: 38, 8: 39, 9: 40, 10: 41, 11: 42, 12: 43 },
      EU_to_US: { 36: 5, 37: 6, 38: 7, 39: 8, 40: 9, 41: 10, 42: 11, 43: 12 },
      US_to_UK: { 5: 3, 6: 4, 7: 5, 8: 6, 9: 7, 10: 8, 11: 9, 12: 10 },
      UK_to_US: { 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12 },
    },
  };

  const categoryConv = conversions[category];
  if (categoryConv) {
    const key = `${fromSystem}_to_${toSystem}`;
    if (categoryConv[key] && categoryConv[key][size]) {
      return categoryConv[key][size];
    }
  }

  return size;
};

/**
 * Get size recommendation based on measurements
 * @param {Object} measurements - User measurements
 * @param {string} brand - Brand name
 * @param {string} category - Clothing category
 * @returns {Object} - Size recommendation
 */
export const getSizeFromMeasurements = (measurements, brand, category) => {
  const brandChart = SIZE_CHARTS[category]?.[brand];
  if (!brandChart) return null;

  const { sizes } = brandChart;
  let recommendedSize = null;
  let confidence = 0;

  if (category === "shirts" || category === "ethnic") {
    const chest = measurements.chest;
    if (chest) {
      for (const size of sizes) {
        if (chest <= size.chest) {
          recommendedSize = size.size;
          confidence = 90;
          break;
        }
      }
      if (!recommendedSize) {
        recommendedSize = sizes[sizes.length - 1].size;
        confidence = 70;
      }
    }
  } else if (category === "jeans") {
    const waist = measurements.waist;
    if (waist) {
      for (const size of sizes) {
        if (waist <= size.waist) {
          recommendedSize = size.size;
          confidence = 90;
          break;
        }
      }
      if (!recommendedSize) {
        recommendedSize = sizes[sizes.length - 1].size;
        confidence = 70;
      }
    }
  } else if (category === "footwear") {
    const footLength = measurements.foot_length;
    if (footLength) {
      for (const size of sizes) {
        if (footLength <= size.length) {
          recommendedSize = size.size;
          confidence = 90;
          break;
        }
      }
      if (!recommendedSize) {
        recommendedSize = sizes[sizes.length - 1].size;
        confidence = 70;
      }
    }
  }

  return recommendedSize ? { size: recommendedSize, confidence, brand } : null;
};

/**
 * Get all sizes for a brand
 * @param {string} brand - Brand name
 * @param {string} category - Clothing category
 * @returns {Array} - Available sizes
 */
export const getBrandSizes = (brand, category) => {
  const brandChart = SIZE_CHARTS[category]?.[brand];
  return brandChart?.sizes || [];
};

/**
 * Compare sizes between two brands
 * @param {string} size - Size in first brand
 * @param {string} brand1 - First brand
 * @param {string} brand2 - Second brand
 * @param {string} category - Clothing category
 * @returns {Object} - Size comparison
 */
export const compareBrandSizes = (size, brand1, brand2, category) => {
  const chart1 = SIZE_CHARTS[category]?.[brand1];
  const chart2 = SIZE_CHARTS[category]?.[brand2];

  if (!chart1 || !chart2) return null;

  const size1 = chart1.sizes.find((s) => s.size === size);
  if (!size1) return null;

  // Find equivalent size in brand2 based on measurements
  let equivalentSize = null;
  let difference = Infinity;

  if (category === "shirts") {
    const chest = size1.chest;
    for (const s of chart2.sizes) {
      const diff = Math.abs(s.chest - chest);
      if (diff < difference) {
        difference = diff;
        equivalentSize = s.size;
      }
    }
  } else if (category === "jeans") {
    const waist = size1.waist;
    for (const s of chart2.sizes) {
      const diff = Math.abs(s.waist - waist);
      if (diff < difference) {
        difference = diff;
        equivalentSize = s.size;
      }
    }
  } else if (category === "footwear") {
    const length = size1.length;
    for (const s of chart2.sizes) {
      const diff = Math.abs(s.length - length);
      if (diff < difference) {
        difference = diff;
        equivalentSize = s.size;
      }
    }
  }

  const fitAdvice = getFitAdvice(brand1, brand2, difference);

  return {
    fromBrand: brand1,
    fromSize: size,
    toBrand: brand2,
    toSize: equivalentSize,
    difference,
    fitAdvice,
    confidence: difference < 2 ? 90 : difference < 4 ? 70 : 50,
  };
};

/**
 * Get fit advice between brands
 * @param {string} brand1 - First brand
 * @param {string} brand2 - Second brand
 * @param {number} difference - Measurement difference
 * @returns {string} - Fit advice
 */
const getFitAdvice = (brand1, brand2, difference) => {
  if (difference < 1) return `True to size - same as ${brand1}`;
  if (difference < 2) return `Very similar - size same as ${brand1}`;
  if (difference < 3) return `Slightly different - consider trying both`;
  return `Significant difference - best to try on first`;
};

/**
 * Get size chart for display
 * @param {string} brand - Brand name
 * @param {string} category - Clothing category
 * @returns {Object} - Formatted size chart
 */
export const getSizeChartForDisplay = (brand, category) => {
  const chart = SIZE_CHARTS[category]?.[brand];
  if (!chart) return null;

  return {
    brand: chart.name,
    region: chart.region,
    sizes: chart.sizes.map((s) => ({
      ...s,
      display: Object.entries(s)
        .filter(([key]) => key !== "size")
        .map(([key, value]) => `${key}: ${value}cm`)
        .join(", "),
    })),
    fitNotes: chart.fitNotes,
    tips: chart.tips,
  };
};

/**
 * Get international size conversion
 * @param {string|number} size - Size to convert
 * @param {string} toSystem - Target system
 * @param {string} category - Clothing category
 * @returns {Object} - All conversions
 */
export const getAllConversions = (
  size,
  toSystem = "all",
  category = "shirts",
) => {
  const conversions = {};

  if (toSystem === "all" || toSystem === "US") {
    conversions.US = convertSizeSystem(size, "IN", "US", category);
  }
  if (toSystem === "all" || toSystem === "UK") {
    conversions.UK = convertSizeSystem(size, "IN", "UK", category);
  }
  if (toSystem === "all" || toSystem === "EU") {
    conversions.EU = convertSizeSystem(size, "IN", "EU", category);
  }
  if (toSystem === "all" || toSystem === "JP") {
    conversions.JP = convertSizeSystem(size, "IN", "JP", category);
  }

  return conversions;
};

export default {
  convertSizeSystem,
  getSizeFromMeasurements,
  getBrandSizes,
  compareBrandSizes,
  getSizeChartForDisplay,
  getAllConversions,
  SIZE_SYSTEMS,
};
