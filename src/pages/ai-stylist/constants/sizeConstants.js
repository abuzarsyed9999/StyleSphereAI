// src/pages/ai-stylist/constants/sizeConstants.js
// Size-related constants and conversion data

// ==================== SIZE SYSTEMS ====================
export const SIZE_SYSTEMS = {
  IN: {
    code: "IN",
    name: "Indian",
    description: "Indian standard sizing",
    countries: ["India"],
  },
  US: {
    code: "US",
    name: "American",
    description: "US standard sizing",
    countries: ["USA", "Canada"],
  },
  UK: {
    code: "UK",
    name: "British",
    description: "UK standard sizing",
    countries: ["UK", "Ireland"],
  },
  EU: {
    code: "EU",
    name: "European",
    description: "European standard sizing",
    countries: ["France", "Germany", "Italy", "Spain", "Netherlands"],
  },
  JP: {
    code: "JP",
    name: "Japanese",
    description: "Japanese standard sizing",
    countries: ["Japan"],
  },
  AU: {
    code: "AU",
    name: "Australian",
    description: "Australian standard sizing",
    countries: ["Australia", "New Zealand"],
  },
  KR: {
    code: "KR",
    name: "Korean",
    description: "Korean standard sizing",
    countries: ["South Korea"],
  },
  CN: {
    code: "CN",
    name: "Chinese",
    description: "Chinese standard sizing",
    countries: ["China"],
  },
};

// ==================== SIZE CATEGORIES ====================
export const SIZE_CATEGORIES = {
  shirts: {
    id: "shirts",
    name: "Shirts",
    measurements: ["chest", "shoulder", "sleeve", "length"],
    sizeRange: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    international: ["US", "UK", "EU", "JP"],
  },
  tshirts: {
    id: "tshirts",
    name: "T-Shirts",
    measurements: ["chest", "length"],
    sizeRange: ["XS", "S", "M", "L", "XL", "XXL"],
    international: ["US", "UK", "EU", "JP"],
  },
  jeans: {
    id: "jeans",
    name: "Jeans",
    measurements: ["waist", "hip", "inseam", "thigh"],
    sizeRange: ["28", "29", "30", "31", "32", "33", "34", "36", "38", "40"],
    international: ["US", "UK", "EU", "JP"],
  },
  trousers: {
    id: "trousers",
    name: "Trousers",
    measurements: ["waist", "hip", "inseam"],
    sizeRange: ["28", "30", "32", "34", "36", "38", "40"],
    international: ["US", "UK", "EU", "JP"],
  },
  kurtas: {
    id: "kurtas",
    name: "Kurtas",
    measurements: ["chest", "shoulder", "length"],
    sizeRange: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    international: ["IN"],
  },
  sarees: {
    id: "sarees",
    name: "Sarees",
    measurements: ["length", "blouse"],
    sizeRange: ["Free Size"],
    international: ["IN"],
  },
  lehengas: {
    id: "lehengas",
    name: "Lehengas",
    measurements: ["bust", "waist", "hip", "length"],
    sizeRange: ["XS", "S", "M", "L", "XL", "XXL"],
    international: ["IN"],
  },
  footwear: {
    id: "footwear",
    name: "Footwear",
    measurements: ["footLength", "footWidth"],
    sizeRange: ["5", "6", "7", "8", "9", "10", "11", "12"],
    international: ["US", "UK", "EU", "JP"],
  },
  accessories: {
    id: "accessories",
    name: "Accessories",
    measurements: ["oneSize"],
    sizeRange: ["One Size"],
    international: ["Universal"],
  },
  watches: {
    id: "watches",
    name: "Watches",
    measurements: ["wrist"],
    sizeRange: ["S", "M", "L", "XL"],
    international: ["US", "EU", "JP"],
  },
  jackets: {
    id: "jackets",
    name: "Jackets",
    measurements: ["chest", "shoulder", "sleeve", "length"],
    sizeRange: ["XS", "S", "M", "L", "XL", "XXL"],
    international: ["US", "UK", "EU", "JP"],
  },
  sweaters: {
    id: "sweaters",
    name: "Sweaters",
    measurements: ["chest", "sleeve", "length"],
    sizeRange: ["XS", "S", "M", "L", "XL", "XXL"],
    international: ["US", "UK", "EU", "JP"],
  },
};

// ==================== INTERNATIONAL SIZE CONVERSION ====================
export const INTERNATIONAL_SIZE_CONVERSION = {
  shirts: {
    US_to_IN: {
      XS: "XS",
      S: "S",
      M: "M",
      L: "L",
      XL: "XL",
      XXL: "XXL",
      "3XL": "3XL",
    },
    UK_to_IN: {
      XS: "XS",
      S: "S",
      M: "M",
      L: "L",
      XL: "XL",
      XXL: "XXL",
    },
    EU_to_IN: {
      44: "XS",
      46: "S",
      48: "M",
      50: "L",
      52: "XL",
      54: "XXL",
      56: "3XL",
    },
    JP_to_IN: {
      S: "S",
      M: "M",
      L: "L",
      LL: "XL",
      "3L": "XXL",
    },
  },
  jeans: {
    US_to_IN: {
      28: "28",
      29: "29",
      30: "30",
      31: "31",
      32: "32",
      33: "33",
      34: "34",
      36: "36",
      38: "38",
      40: "40",
    },
    UK_to_IN: {
      28: "28",
      30: "30",
      32: "32",
      34: "34",
      36: "36",
      38: "38",
    },
    EU_to_IN: {
      42: "28",
      44: "30",
      46: "32",
      48: "34",
      50: "36",
      52: "38",
      54: "40",
    },
    JP_to_IN: {
      28: "28",
      30: "30",
      32: "32",
      34: "34",
      36: "36",
      38: "38",
    },
  },
  footwear: {
    US_to_IN: {
      5: "5",
      6: "6",
      7: "7",
      8: "8",
      9: "9",
      10: "10",
      11: "11",
      12: "12",
      13: "13",
    },
    UK_to_IN: {
      3: "5",
      4: "6",
      5: "7",
      6: "8",
      7: "9",
      8: "10",
      9: "11",
      10: "12",
      11: "13",
    },
    EU_to_IN: {
      35: "5",
      36: "6",
      37: "7",
      38: "8",
      39: "9",
      40: "10",
      41: "11",
      42: "12",
      43: "13",
      44: "14",
    },
    JP_to_IN: {
      22: "5",
      23: "6",
      24: "7",
      25: "8",
      26: "9",
      27: "10",
      28: "11",
      29: "12",
    },
  },
  jackets: {
    US_to_IN: {
      XS: "XS",
      S: "S",
      M: "M",
      L: "L",
      XL: "XL",
      XXL: "XXL",
    },
    UK_to_IN: {
      XS: "XS",
      S: "S",
      M: "M",
      L: "L",
      XL: "XL",
      XXL: "XXL",
    },
    EU_to_IN: {
      44: "XS",
      46: "S",
      48: "M",
      50: "L",
      52: "XL",
      54: "XXL",
    },
  },
};

// ==================== BODY MEASUREMENT RANGES ====================
export const BODY_MEASUREMENT_RANGES = {
  chest: {
    min: 70,
    max: 150,
    unit: "cm",
    default: 96,
    womenMin: 65,
    womenMax: 130,
    menMin: 80,
    menMax: 150,
    description: "Measure around the fullest part of your chest",
  },
  bust: {
    min: 65,
    max: 140,
    unit: "cm",
    default: 90,
    womenMin: 65,
    womenMax: 140,
    description: "Measure around the fullest part of your bust",
  },
  waist: {
    min: 55,
    max: 140,
    unit: "cm",
    default: 82,
    womenMin: 55,
    womenMax: 120,
    menMin: 65,
    menMax: 140,
    description: "Measure around your natural waistline",
  },
  hips: {
    min: 70,
    max: 160,
    unit: "cm",
    default: 98,
    womenMin: 70,
    womenMax: 160,
    menMin: 75,
    menMax: 140,
    description: "Measure around the fullest part of your hips",
  },
  shoulder: {
    min: 35,
    max: 60,
    unit: "cm",
    default: 45,
    description: "Measure from shoulder bone to shoulder bone",
  },
  sleeve: {
    min: 50,
    max: 70,
    unit: "cm",
    default: 62,
    description: "Measure from shoulder to wrist",
  },
  inseam: {
    min: 60,
    max: 100,
    unit: "cm",
    default: 78,
    description: "Measure from crotch to ankle",
  },
  neck: {
    min: 30,
    max: 50,
    unit: "cm",
    default: 38,
    description: "Measure around the base of your neck",
  },
  thigh: {
    min: 40,
    max: 80,
    unit: "cm",
    default: 58,
    description: "Measure around the fullest part of your thigh",
  },
  calf: {
    min: 30,
    max: 60,
    unit: "cm",
    default: 38,
    description: "Measure around the fullest part of your calf",
  },
  footLength: {
    min: 20,
    max: 35,
    unit: "cm",
    default: 26,
    description: "Measure from heel to longest toe",
  },
  footWidth: {
    min: 7,
    max: 15,
    unit: "cm",
    default: 10,
    description: "Measure across the widest part of your foot",
  },
  height: {
    min: 120,
    max: 220,
    unit: "cm",
    default: 170,
    description: "Your total height",
  },
  weight: {
    min: 30,
    max: 150,
    unit: "kg",
    default: 70,
    description: "Your weight",
  },
  wrist: {
    min: 12,
    max: 25,
    unit: "cm",
    default: 17,
    description: "Measure around your wrist for watches",
  },
  finger: {
    min: 40,
    max: 70,
    unit: "mm",
    default: 52,
    description: "Measure circumference for rings",
  },
  head: {
    min: 50,
    max: 65,
    unit: "cm",
    default: 57,
    description: "Measure around your head for hats",
  },
};

// ==================== BRAND SIZE CHARTS ====================
export const POPULAR_BRANDS = [
  "H&M",
  "Zara",
  "Levi's",
  "Arrow",
  "Louis Philippe",
  "Van Heusen",
  "Manyavar",
  "Biba",
  "FabIndia",
  "Nike",
  "Adidas",
  "Puma",
  "Bata",
  "Woodland",
  "Titan",
  "Fastrack",
  "Raymond",
  "Peter England",
  "US Polo",
  "Wrangler",
  "Spykar",
  "Pepe Jeans",
  "Flying Machine",
  "Numero Uno",
  "John Players",
  "Allen Solly",
  "Park Avenue",
  "ColorPlus",
  "Indigo Nation",
  "Oxemberg",
];

// ==================== BRAND_FIT_GUIDE ====================
export const BRAND_FIT_GUIDE = {
  "H&M": {
    fit: "True to size",
    notes: "European cut, slightly slim",
    sizeUp: ["Regular", "Relaxed"],
    sizeDown: [],
  },
  Zara: {
    fit: "Runs small",
    notes: "Slim fit, size up for regular",
    sizeUp: ["All"],
    sizeDown: [],
  },
  "Levi's": {
    fit: "True to size",
    notes: "American cut, various fits available",
    sizeUp: [],
    sizeDown: [],
  },
  Arrow: {
    fit: "True to size",
    notes: "Indian sizing, regular fit",
    sizeUp: [],
    sizeDown: [],
  },
  "Louis Philippe": {
    fit: "True to size",
    notes: "Premium fit, slightly tailored",
    sizeUp: [],
    sizeDown: [],
  },
  "Van Heusen": {
    fit: "True to size",
    notes: "Regular fit, good for office wear",
    sizeUp: [],
    sizeDown: [],
  },
  Manyavar: {
    fit: "Relaxed",
    notes: "Ethnic wear, comfortable fit",
    sizeUp: [],
    sizeDown: ["Slim", "Regular"],
  },
  Biba: {
    fit: "True to size",
    notes: "Indian sizing, true to size",
    sizeUp: [],
    sizeDown: [],
  },
  FabIndia: {
    fit: "Relaxed",
    notes: "Comfortable, organic cotton",
    sizeUp: [],
    sizeDown: ["Slim"],
  },
  Nike: {
    fit: "Slightly small",
    notes: "Athletic fit, size up 0.5",
    sizeUp: ["All"],
    sizeDown: [],
  },
  Adidas: {
    fit: "True to size",
    notes: "Standard athletic fit",
    sizeUp: [],
    sizeDown: [],
  },
  Puma: {
    fit: "True to size",
    notes: "Standard fit",
    sizeUp: [],
    sizeDown: [],
  },
  Bata: {
    fit: "True to size",
    notes: "Indian footwear sizing",
    sizeUp: [],
    sizeDown: [],
  },
  Woodland: {
    fit: "True to size",
    notes: "Durable, outdoor footwear",
    sizeUp: [],
    sizeDown: [],
  },
};

// ==================== FIT PREFERENCES ====================
export const FIT_PREFERENCES = [
  {
    id: "slim",
    name: "Slim Fit",
    description: "Close-fitting, tailored look",
    addToMeasurement: -2, // cm
    icon: "📏",
    suitableFor: ["Modern", "Trendy", "Athletic"],
  },
  {
    id: "regular",
    name: "Regular Fit",
    description: "Standard fit, comfortable",
    addToMeasurement: 0,
    icon: "👔",
    suitableFor: ["Classic", "Office", "Everyday"],
  },
  {
    id: "relaxed",
    name: "Relaxed Fit",
    description: "Loose, comfortable fit",
    addToMeasurement: 4,
    icon: "👕",
    suitableFor: ["Casual", "Comfort", "Weekend"],
  },
  {
    id: "oversized",
    name: "Oversized",
    description: "Intentionally loose, trendy",
    addToMeasurement: 8,
    icon: "👚",
    suitableFor: ["Streetwear", "Trendy", "Fashion"],
  },
];

// ==================== SIZE RECOMMENDATION LEVELS ====================
export const CONFIDENCE_LEVELS = {
  HIGH: {
    min: 90,
    label: "High Confidence",
    color: "#10b981",
    description: "Very likely to fit perfectly",
    icon: "✅",
  },
  GOOD: {
    min: 75,
    label: "Good Confidence",
    color: "#3b82f6",
    description: "Should fit well",
    icon: "👍",
  },
  MEDIUM: {
    min: 60,
    label: "Medium Confidence",
    color: "#f59e0b",
    description: "May fit, consider alternatives",
    icon: "⚠️",
  },
  LOW: {
    min: 0,
    label: "Low Confidence",
    color: "#ef4444",
    description: "Best to try on in store",
    icon: "❌",
  },
};

// ==================== MEASUREMENT_UNITS ====================
export const MEASUREMENT_UNITS = {
  cm: {
    code: "cm",
    name: "Centimeters",
    symbol: "cm",
    toInches: (cm) => (cm / 2.54).toFixed(1),
    toFeet: (cm) => (cm / 30.48).toFixed(2),
  },
  inches: {
    code: "in",
    name: "Inches",
    symbol: '"',
    toCm: (inches) => (inches * 2.54).toFixed(1),
    toFeet: (inches) => (inches / 12).toFixed(2),
  },
  feet: {
    code: "ft",
    name: "Feet",
    symbol: "'",
    toCm: (feet) => (feet * 30.48).toFixed(1),
    toInches: (feet) => (feet * 12).toFixed(1),
  },
};

// ==================== SIZE_CONVERSION_FORMULAS ====================
export const SIZE_CONVERSION_FORMULAS = {
  // Convert chest measurement to size
  chestToSize: (chest, gender = "male") => {
    if (gender === "male") {
      if (chest < 88) return "XS";
      if (chest < 92) return "S";
      if (chest < 96) return "M";
      if (chest < 100) return "L";
      if (chest < 104) return "XL";
      if (chest < 108) return "XXL";
      return "3XL";
    } else {
      if (chest < 80) return "XS";
      if (chest < 84) return "S";
      if (chest < 88) return "M";
      if (chest < 92) return "L";
      if (chest < 96) return "XL";
      return "XXL";
    }
  },

  // Convert waist measurement to jean size
  waistToJeanSize: (waist) => {
    if (waist < 71) return "28";
    if (waist < 74) return "29";
    if (waist < 76) return "30";
    if (waist < 79) return "31";
    if (waist < 81) return "32";
    if (waist < 84) return "33";
    if (waist < 86) return "34";
    if (waist < 91) return "36";
    if (waist < 96) return "38";
    return "40";
  },

  // Convert foot length to shoe size
  footLengthToShoeSize: (length) => {
    if (length < 23) return "4";
    if (length < 23.5) return "5";
    if (length < 24.5) return "6";
    if (length < 25) return "7";
    if (length < 25.5) return "8";
    if (length < 26) return "9";
    if (length < 26.5) return "10";
    if (length < 27) return "11";
    return "12";
  },
};

// ==================== COMMON_SIZE_ISSUES ====================
export const COMMON_SIZE_ISSUES = [
  {
    issue: "Shoulders too tight",
    cause: "Shoulder measurement too small",
    solution: "Size up or look for raglan sleeves",
  },
  {
    issue: "Sleeves too long",
    cause: "Sleeve length excessive",
    solution: "Size down or look for adjustable cuffs",
  },
  {
    issue: "Waist too tight",
    cause: "Waist measurement too small",
    solution: "Size up or look for stretch fabric",
  },
  {
    issue: "Hips too tight",
    cause: "Hip measurement too small",
    solution: "Size up or look for A-line cuts",
  },
  {
    issue: "Length too short",
    cause: "Torso longer than standard",
    solution: "Look for tall sizes",
  },
  {
    issue: "Arms too tight",
    cause: "Bicep measurement too large",
    solution: "Size up or look for relaxed fit",
  },
];

// ==================== SIZE_ADVICE_TEMPLATES ====================
export const SIZE_ADVICE_TEMPLATES = {
  perfect: "Perfect fit! This size should work well for you.",
  betweenSizes: "You are between sizes. Consider your fit preference.",
  sizeUp: "You might want to size up for a more comfortable fit.",
  sizeDown: "You might want to size down for a slimmer fit.",
  tryBoth: "We recommend trying both sizes to see which you prefer.",
  brandRunsSmall: "This brand runs small. Consider sizing up.",
  brandRunsLarge: "This brand runs large. Consider sizing down.",
  stretchFabric: "Stretchy fabric - you can stick with your usual size.",
  limitedData: "Limited size data available. Check the size chart carefully.",
};

// ==================== HELPER FUNCTIONS ====================
export const getSizeCategory = (categoryId) => {
  return SIZE_CATEGORIES[categoryId] || null;
};

export const getConversion = (category, fromSystem, toSystem, size) => {
  const conversions = INTERNATIONAL_SIZE_CONVERSION[category];
  if (!conversions) return size;

  const key = `${fromSystem}_to_${toSystem}`;
  const conversion = conversions[key];
  return conversion?.[size] || size;
};

export const getBrandFit = (brand) => {
  return (
    BRAND_FIT_GUIDE[brand] || {
      fit: "Unknown",
      notes: "No fit data available",
      sizeUp: [],
      sizeDown: [],
    }
  );
};

export const getConfidenceLevel = (score) => {
  if (score >= CONFIDENCE_LEVELS.HIGH.min) return CONFIDENCE_LEVELS.HIGH;
  if (score >= CONFIDENCE_LEVELS.GOOD.min) return CONFIDENCE_LEVELS.GOOD;
  if (score >= CONFIDENCE_LEVELS.MEDIUM.min) return CONFIDENCE_LEVELS.MEDIUM;
  return CONFIDENCE_LEVELS.LOW;
};

export const convertMeasurement = (value, fromUnit, toUnit) => {
  if (!MEASUREMENT_UNITS[fromUnit] || !MEASUREMENT_UNITS[toUnit]) return value;

  if (fromUnit === "cm" && toUnit === "inches") {
    return MEASUREMENT_UNITS.cm.toInches(value);
  }
  if (fromUnit === "inches" && toUnit === "cm") {
    return MEASUREMENT_UNITS.inches.toCm(value);
  }
  if (fromUnit === "cm" && toUnit === "feet") {
    return MEASUREMENT_UNITS.cm.toFeet(value);
  }
  if (fromUnit === "inches" && toUnit === "feet") {
    return MEASUREMENT_UNITS.inches.toFeet(value);
  }
  return value;
};

export const getSizeAdvice = (measurements, product, predictedSize) => {
  const brand = product.brand;
  const brandFit = getBrandFit(brand);

  if (brandFit.fit === "Runs small") {
    return SIZE_ADVICE_TEMPLATES.brandRunsSmall;
  }
  if (brandFit.fit === "Runs large") {
    return SIZE_ADVICE_TEMPLATES.brandRunsLarge;
  }

  return SIZE_ADVICE_TEMPLATES.perfect;
};

export const validateMeasurements = (measurements) => {
  const errors = {};

  Object.entries(measurements).forEach(([key, value]) => {
    const range = BODY_MEASUREMENT_RANGES[key];
    if (range) {
      if (value < range.min) {
        errors[key] = `${key} is below minimum (${range.min}${range.unit})`;
      }
      if (value > range.max) {
        errors[key] = `${key} is above maximum (${range.max}${range.unit})`;
      }
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export default {
  SIZE_SYSTEMS,
  SIZE_CATEGORIES,
  INTERNATIONAL_SIZE_CONVERSION,
  BODY_MEASUREMENT_RANGES,
  POPULAR_BRANDS,
  BRAND_FIT_GUIDE,
  FIT_PREFERENCES,
  CONFIDENCE_LEVELS,
  MEASUREMENT_UNITS,
  SIZE_CONVERSION_FORMULAS,
  COMMON_SIZE_ISSUES,
  SIZE_ADVICE_TEMPLATES,
  getSizeCategory,
  getConversion,
  getBrandFit,
  getConfidenceLevel,
  convertMeasurement,
  getSizeAdvice,
  validateMeasurements,
};
