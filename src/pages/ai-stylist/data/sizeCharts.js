// src/pages/ai-stylist/data/sizeCharts.js
// Brand size charts for Indian and international brands

export const SIZE_CHARTS = {
  shirts: {
    "H&M": {
      name: "H&M",
      region: "International",
      sizes: [
        { size: "XS", chest: 86, waist: 74, hip: 90, shoulder: 42, sleeve: 60 },
        { size: "S", chest: 90, waist: 78, hip: 94, shoulder: 43, sleeve: 61 },
        { size: "M", chest: 94, waist: 82, hip: 98, shoulder: 44, sleeve: 62 },
        { size: "L", chest: 98, waist: 86, hip: 102, shoulder: 45, sleeve: 63 },
        {
          size: "XL",
          chest: 102,
          waist: 90,
          hip: 106,
          shoulder: 46,
          sleeve: 64,
        },
        {
          size: "XXL",
          chest: 106,
          waist: 94,
          hip: 110,
          shoulder: 47,
          sleeve: 65,
        },
      ],
      fitNotes: "True to size, European cut",
      tips: "Size up for relaxed fit",
    },
    Zara: {
      name: "Zara",
      region: "International",
      sizes: [
        { size: "XS", chest: 84, waist: 72, hip: 88, shoulder: 41, sleeve: 59 },
        { size: "S", chest: 88, waist: 76, hip: 92, shoulder: 42, sleeve: 60 },
        { size: "M", chest: 92, waist: 80, hip: 96, shoulder: 43, sleeve: 61 },
        { size: "L", chest: 96, waist: 84, hip: 100, shoulder: 44, sleeve: 62 },
        {
          size: "XL",
          chest: 100,
          waist: 88,
          hip: 104,
          shoulder: 45,
          sleeve: 63,
        },
      ],
      fitNotes: "Slim fit, runs slightly small",
      tips: "Size up for regular fit",
    },
    "Levi's": {
      name: "Levi's",
      region: "International",
      sizes: [
        { size: "XS", chest: 88, waist: 76, hip: 92, shoulder: 43, sleeve: 61 },
        { size: "S", chest: 92, waist: 80, hip: 96, shoulder: 44, sleeve: 62 },
        { size: "M", chest: 96, waist: 84, hip: 100, shoulder: 45, sleeve: 63 },
        {
          size: "L",
          chest: 100,
          waist: 88,
          hip: 104,
          shoulder: 46,
          sleeve: 64,
        },
        {
          size: "XL",
          chest: 104,
          waist: 92,
          hip: 108,
          shoulder: 47,
          sleeve: 65,
        },
        {
          size: "XXL",
          chest: 108,
          waist: 96,
          hip: 112,
          shoulder: 48,
          sleeve: 66,
        },
      ],
      fitNotes: "True to size, American cut",
      tips: "Standard fit",
    },
    Arrow: {
      name: "Arrow",
      region: "India",
      sizes: [
        { size: "S", chest: 94, waist: 82, shoulder: 44, length: 74 },
        { size: "M", chest: 98, waist: 86, shoulder: 45, length: 76 },
        { size: "L", chest: 102, waist: 90, shoulder: 46, length: 78 },
        { size: "XL", chest: 106, waist: 94, shoulder: 47, length: 80 },
        { size: "XXL", chest: 110, waist: 98, shoulder: 48, length: 82 },
        { size: "3XL", chest: 114, waist: 102, shoulder: 49, length: 84 },
      ],
      fitNotes: "Regular fit, Indian sizing",
      tips: "True to Indian size",
    },
    "Louis Philippe": {
      name: "Louis Philippe",
      region: "India",
      sizes: [
        { size: "S", chest: 96, waist: 84, shoulder: 45, length: 75 },
        { size: "M", chest: 100, waist: 88, shoulder: 46, length: 77 },
        { size: "L", chest: 104, waist: 92, shoulder: 47, length: 79 },
        { size: "XL", chest: 108, waist: 96, shoulder: 48, length: 81 },
        { size: "XXL", chest: 112, waist: 100, shoulder: 49, length: 83 },
      ],
      fitNotes: "Slim to regular fit",
      tips: "Premium fit",
    },
    "Van Heusen": {
      name: "Van Heusen",
      region: "India",
      sizes: [
        { size: "S", chest: 94, waist: 82, shoulder: 44, length: 74 },
        { size: "M", chest: 98, waist: 86, shoulder: 45, length: 76 },
        { size: "L", chest: 102, waist: 90, shoulder: 46, length: 78 },
        { size: "XL", chest: 106, waist: 94, shoulder: 47, length: 80 },
        { size: "XXL", chest: 110, waist: 98, shoulder: 48, length: 82 },
      ],
      fitNotes: "Regular fit",
      tips: "Good for office wear",
    },
    Manyavar: {
      name: "Manyavar",
      region: "India",
      sizes: [
        { size: "S", chest: 92, waist: 84, shoulder: 44, length: 42 },
        { size: "M", chest: 96, waist: 88, shoulder: 45, length: 43 },
        { size: "L", chest: 100, waist: 92, shoulder: 46, length: 44 },
        { size: "XL", chest: 104, waist: 96, shoulder: 47, length: 45 },
        { size: "XXL", chest: 108, waist: 100, shoulder: 48, length: 46 },
        { size: "3XL", chest: 112, waist: 104, shoulder: 49, length: 47 },
      ],
      fitNotes: "Ethnic wear, relaxed fit",
      tips: "True to size for kurtas",
    },
  },
  jeans: {
    "Levi's": {
      name: "Levi's",
      region: "International",
      sizes: [
        { size: "28", waist: 71, hip: 86, thigh: 54, inseam: 76 },
        { size: "29", waist: 74, hip: 89, thigh: 55, inseam: 76 },
        { size: "30", waist: 76, hip: 91, thigh: 56, inseam: 78 },
        { size: "31", waist: 79, hip: 94, thigh: 57, inseam: 78 },
        { size: "32", waist: 81, hip: 96, thigh: 58, inseam: 80 },
        { size: "33", waist: 84, hip: 99, thigh: 59, inseam: 80 },
        { size: "34", waist: 86, hip: 101, thigh: 60, inseam: 82 },
        { size: "36", waist: 91, hip: 106, thigh: 62, inseam: 84 },
        { size: "38", waist: 96, hip: 111, thigh: 64, inseam: 84 },
      ],
      fitNotes: "True to size, various fits",
      tips: "Choose based on fit preference",
    },
    "H&M": {
      name: "H&M",
      region: "International",
      sizes: [
        { size: "28", waist: 71, hip: 86, inseam: 76 },
        { size: "29", waist: 74, hip: 89, inseam: 76 },
        { size: "30", waist: 76, hip: 91, inseam: 78 },
        { size: "31", waist: 79, hip: 94, inseam: 78 },
        { size: "32", waist: 81, hip: 96, inseam: 80 },
        { size: "33", waist: 84, hip: 99, inseam: 80 },
        { size: "34", waist: 86, hip: 101, inseam: 82 },
        { size: "36", waist: 91, hip: 106, inseam: 84 },
      ],
      fitNotes: "Slimmer fit",
      tips: "Size up for comfort",
    },
    Zara: {
      name: "Zara",
      region: "International",
      sizes: [
        { size: "28", waist: 72, hip: 87, inseam: 77 },
        { size: "29", waist: 75, hip: 90, inseam: 77 },
        { size: "30", waist: 77, hip: 92, inseam: 79 },
        { size: "31", waist: 80, hip: 95, inseam: 79 },
        { size: "32", waist: 82, hip: 97, inseam: 81 },
        { size: "33", waist: 85, hip: 100, inseam: 81 },
        { size: "34", waist: 87, hip: 102, inseam: 83 },
      ],
      fitNotes: "Slim fit",
      tips: "Size up for regular",
    },
    Spykar: {
      name: "Spykar",
      region: "India",
      sizes: [
        { size: "28", waist: 71, hip: 86, inseam: 76 },
        { size: "30", waist: 76, hip: 91, inseam: 78 },
        { size: "32", waist: 81, hip: 96, inseam: 80 },
        { size: "34", waist: 86, hip: 101, inseam: 82 },
        { size: "36", waist: 91, hip: 106, inseam: 84 },
        { size: "38", waist: 96, hip: 111, inseam: 84 },
      ],
      fitNotes: "Indian sizing",
      tips: "True to size",
    },
  },
  footwear: {
    Bata: {
      name: "Bata",
      region: "India",
      sizes: [
        { size: "5", length: 23.5, width: 9.0 },
        { size: "6", length: 24.5, width: 9.2 },
        { size: "7", length: 25.5, width: 9.4 },
        { size: "8", length: 26.5, width: 9.6 },
        { size: "9", length: 27.5, width: 9.8 },
        { size: "10", length: 28.5, width: 10.0 },
        { size: "11", length: 29.5, width: 10.2 },
      ],
      fitNotes: "True to size",
      tips: "Standard Indian sizing",
    },
    "Red Tape": {
      name: "Red Tape",
      region: "India",
      sizes: [
        { size: "6", length: 24.5, width: 9.2 },
        { size: "7", length: 25.5, width: 9.4 },
        { size: "8", length: 26.5, width: 9.6 },
        { size: "9", length: 27.5, width: 9.8 },
        { size: "10", length: 28.5, width: 10.0 },
        { size: "11", length: 29.5, width: 10.2 },
      ],
      fitNotes: "Comfort fit",
      tips: "True to size",
    },
    Woodland: {
      name: "Woodland",
      region: "India",
      sizes: [
        { size: "6", length: 24.5, width: 9.5 },
        { size: "7", length: 25.5, width: 9.7 },
        { size: "8", length: 26.5, width: 9.9 },
        { size: "9", length: 27.5, width: 10.1 },
        { size: "10", length: 28.5, width: 10.3 },
        { size: "11", length: 29.5, width: 10.5 },
      ],
      fitNotes: "Durable, true to size",
      tips: "Good for outdoor",
    },
    Nike: {
      name: "Nike",
      region: "International",
      sizes: [
        { size: "6", us: 6.5, uk: 6, eu: 39, cm: 24.5 },
        { size: "7", us: 7.5, uk: 7, eu: 40.5, cm: 25.5 },
        { size: "8", us: 8.5, uk: 8, eu: 42, cm: 26.5 },
        { size: "9", us: 9.5, uk: 9, eu: 43.5, cm: 27.5 },
        { size: "10", us: 10.5, uk: 10, eu: 45, cm: 28.5 },
        { size: "11", us: 11.5, uk: 11, eu: 46.5, cm: 29.5 },
      ],
      fitNotes: "Slightly small",
      tips: "Size up 0.5",
    },
    Adidas: {
      name: "Adidas",
      region: "International",
      sizes: [
        { size: "6", us: 6.5, uk: 6, eu: 39.3, cm: 24.5 },
        { size: "7", us: 7.5, uk: 7, eu: 40.6, cm: 25.5 },
        { size: "8", us: 8.5, uk: 8, eu: 42, cm: 26.5 },
        { size: "9", us: 9.5, uk: 9, eu: 43.3, cm: 27.5 },
        { size: "10", us: 10.5, uk: 10, eu: 44.6, cm: 28.5 },
        { size: "11", us: 11.5, uk: 11, eu: 46, cm: 29.5 },
      ],
      fitNotes: "True to size",
      tips: "Standard fit",
    },
    Puma: {
      name: "Puma",
      region: "International",
      sizes: [
        { size: "6", us: 6.5, uk: 6, eu: 39, cm: 24.5 },
        { size: "7", us: 7.5, uk: 7, eu: 40.5, cm: 25.5 },
        { size: "8", us: 8.5, uk: 8, eu: 42, cm: 26.5 },
        { size: "9", us: 9.5, uk: 9, eu: 43.5, cm: 27.5 },
        { size: "10", us: 10.5, uk: 10, eu: 44.5, cm: 28.5 },
      ],
      fitNotes: "True to size",
      tips: "Standard fit",
    },
  },
  ethnic: {
    Manyavar: {
      name: "Manyavar",
      region: "India",
      sizes: [
        { size: "S", chest: 92, waist: 84, length: 42, shoulder: 44 },
        { size: "M", chest: 96, waist: 88, length: 43, shoulder: 45 },
        { size: "L", chest: 100, waist: 92, length: 44, shoulder: 46 },
        { size: "XL", chest: 104, waist: 96, length: 45, shoulder: 47 },
        { size: "XXL", chest: 108, waist: 100, length: 46, shoulder: 48 },
        { size: "3XL", chest: 112, waist: 104, length: 47, shoulder: 49 },
      ],
      fitNotes: "Regular fit for kurtas",
      tips: "True to size",
    },
    Biba: {
      name: "Biba",
      region: "India",
      sizes: [
        { size: "XS", bust: 82, waist: 68, hip: 92, length: 42 },
        { size: "S", bust: 86, waist: 72, hip: 96, length: 43 },
        { size: "M", bust: 90, waist: 76, hip: 100, length: 44 },
        { size: "L", bust: 94, waist: 80, hip: 104, length: 45 },
        { size: "XL", bust: 98, waist: 84, hip: 108, length: 46 },
        { size: "XXL", bust: 102, waist: 88, hip: 112, length: 47 },
      ],
      fitNotes: "True to Indian size",
      tips: "Good for kurtis, suits",
    },
    FabIndia: {
      name: "FabIndia",
      region: "India",
      sizes: [
        { size: "XS", chest: 84, waist: 72, length: 41 },
        { size: "S", chest: 88, waist: 76, length: 42 },
        { size: "M", chest: 92, waist: 80, length: 43 },
        { size: "L", chest: 96, waist: 84, length: 44 },
        { size: "XL", chest: 100, waist: 88, length: 45 },
        { size: "XXL", chest: 104, waist: 92, length: 46 },
      ],
      fitNotes: "Relaxed, comfortable",
      tips: "Organic cotton, breathable",
    },
    "Global Desi": {
      name: "Global Desi",
      region: "India",
      sizes: [
        { size: "XS", bust: 82, waist: 68, hip: 92, length: 41 },
        { size: "S", bust: 86, waist: 72, hip: 96, length: 42 },
        { size: "M", bust: 90, waist: 76, hip: 100, length: 43 },
        { size: "L", bust: 94, waist: 80, hip: 104, length: 44 },
        { size: "XL", bust: 98, waist: 84, hip: 108, length: 45 },
      ],
      fitNotes: "Bohemian style",
      tips: "Relaxed fit",
    },
    "W for Woman": {
      name: "W for Woman",
      region: "India",
      sizes: [
        { size: "XS", bust: 82, waist: 68, hip: 92, length: 41 },
        { size: "S", bust: 86, waist: 72, hip: 96, length: 42 },
        { size: "M", bust: 90, waist: 76, hip: 100, length: 43 },
        { size: "L", bust: 94, waist: 80, hip: 104, length: 44 },
        { size: "XL", bust: 98, waist: 84, hip: 108, length: 45 },
      ],
      fitNotes: "Modern ethnic",
      tips: "Contemporary fits",
    },
  },
  international: {
    US_to_IN: {
      name: "US to India Conversion",
      shirts: {
        XS: "S",
        S: "M",
        M: "L",
        L: "XL",
        XL: "XXL",
        XXL: "3XL",
      },
      jeans: {
        28: "28",
        29: "29",
        30: "30",
        31: "31",
        32: "32",
        33: "33",
        34: "34",
        36: "36",
        38: "38",
      },
      footwear: {
        6: "6",
        7: "7",
        8: "8",
        9: "9",
        10: "10",
        11: "11",
      },
    },
    UK_to_IN: {
      name: "UK to India Conversion",
      shirts: {
        XS: "S",
        S: "M",
        M: "L",
        L: "XL",
        XL: "XXL",
      },
      jeans: {
        28: "28",
        30: "30",
        32: "32",
        34: "34",
        36: "36",
      },
      footwear: {
        5: "7",
        6: "8",
        7: "9",
        8: "10",
        9: "11",
      },
    },
    EU_to_IN: {
      name: "EU to India Conversion",
      shirts: {
        44: "S",
        46: "M",
        48: "L",
        50: "XL",
        52: "XXL",
      },
      jeans: {
        44: "28",
        46: "30",
        48: "32",
        50: "34",
        52: "36",
      },
      footwear: {
        39: "7",
        40: "8",
        41: "9",
        42: "10",
        43: "11",
      },
    },
  },
};

// Helper functions
export const getSizeChart = (brand, category) => {
  return SIZE_CHARTS[category]?.[brand] || null;
};

export const getBrandsByCategory = (category) => {
  return SIZE_CHARTS[category] ? Object.keys(SIZE_CHARTS[category]) : [];
};

export const convertSize = (size, fromBrand, toBrand, category) => {
  // This would need more complex logic
  return size;
};

export const getInternationalConversion = (
  size,
  fromSystem,
  toSystem,
  category,
) => {
  const conversionKey = `${fromSystem}_to_${toSystem}`;
  const conversion = SIZE_CHARTS.international[conversionKey];
  if (!conversion) return size;

  const categoryConversion = conversion[category];
  return categoryConversion?.[size] || size;
};

export default SIZE_CHARTS;
