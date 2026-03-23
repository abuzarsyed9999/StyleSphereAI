// src/pages/ai-stylist/utils/outfitCalculations.js
// Price calculations, discounts, savings, and outfit math

/**
 * Calculate total price of an outfit
 * @param {Array} items - Array of items with price and quantity
 * @returns {Object} - Total price calculations
 */
export const calculateOutfitTotal = (items) => {
  if (!items || !items.length) return { subtotal: 0, total: 0, savings: 0 };

  const subtotal = items.reduce((sum, item) => {
    const quantity = item.quantity || 1;
    return sum + item.price * quantity;
  }, 0);

  const originalTotal = items.reduce((sum, item) => {
    const quantity = item.quantity || 1;
    const originalPrice = item.originalPrice || item.price;
    return sum + originalPrice * quantity;
  }, 0);

  const savings = originalTotal - subtotal;
  const discountPercent =
    originalTotal > 0 ? (savings / originalTotal) * 100 : 0;

  return {
    subtotal,
    total: subtotal,
    originalTotal,
    savings,
    discountPercent: Math.round(discountPercent * 100) / 100,
    itemCount: items.length,
    totalQuantity: items.reduce((sum, item) => sum + (item.quantity || 1), 0),
  };
};

/**
 * Apply coupon discount to total
 * @param {number} total - Original total
 * @param {Object} coupon - Coupon details
 * @returns {Object} - Discounted total
 */
export const applyCoupon = (total, coupon) => {
  if (!coupon || !coupon.valid) return { finalTotal: total, discount: 0 };

  let discount = 0;
  if (coupon.type === "percentage") {
    discount = (total * coupon.value) / 100;
    if (coupon.maxDiscount) {
      discount = Math.min(discount, coupon.maxDiscount);
    }
  } else if (coupon.type === "fixed") {
    discount = coupon.value;
  }

  const finalTotal = Math.max(0, total - discount);

  return {
    finalTotal,
    discount,
    couponCode: coupon.code,
    savings: discount,
  };
};

/**
 * Calculate price per wear
 * @param {number} price - Item price
 * @param {number} wears - Number of times worn
 * @returns {Object} - Cost per wear analysis
 */
export const calculateCostPerWear = (price, wears = 1) => {
  const costPerWear = wears > 0 ? price / wears : price;
  const valueScore = calculateValueScore(price, wears);

  return {
    costPerWear: Math.round(costPerWear * 100) / 100,
    totalWears: wears,
    originalPrice: price,
    valueScore,
    recommendation: getValueRecommendation(valueScore),
  };
};

/**
 * Calculate value score (0-100)
 * @param {number} price - Item price
 * @param {number} wears - Number of wears
 * @returns {number} - Value score
 */
const calculateValueScore = (price, wears) => {
  if (wears === 0) return 0;
  const costPerWear = price / wears;
  if (costPerWear <= 50) return 100;
  if (costPerWear <= 100) return 80;
  if (costPerWear <= 200) return 60;
  if (costPerWear <= 500) return 40;
  return 20;
};

/**
 * Get value recommendation based on score
 * @param {number} score - Value score
 * @returns {string} - Recommendation
 */
const getValueRecommendation = (score) => {
  if (score >= 80) return "Excellent value! Great investment piece.";
  if (score >= 60) return "Good value. Worth the price.";
  if (score >= 40) return "Fair value. Consider wearing more often.";
  return "Low value. Might not be worth the investment.";
};

/**
 * Calculate bundle savings
 * @param {Array} items - Items in bundle
 * @param {number} bundlePrice - Bundle price
 * @returns {Object} - Bundle savings analysis
 */
export const calculateBundleSavings = (items, bundlePrice) => {
  const individualTotal = items.reduce((sum, item) => sum + item.price, 0);
  const savings = individualTotal - bundlePrice;
  const savingsPercent = (savings / individualTotal) * 100;

  return {
    individualTotal,
    bundlePrice,
    savings,
    savingsPercent: Math.round(savingsPercent * 100) / 100,
    youPay: bundlePrice,
    youSave: savings,
  };
};

/**
 * Calculate tax and final amount
 * @param {number} subtotal - Subtotal amount
 * @param {number} taxRate - Tax rate percentage
 * @param {number} shipping - Shipping cost
 * @returns {Object} - Tax calculations
 */
export const calculateTaxAndTotal = (subtotal, taxRate = 18, shipping = 0) => {
  const taxAmount = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmount + shipping;

  return {
    subtotal,
    taxRate,
    taxAmount,
    shipping,
    total,
    breakdown: {
      subtotal: `₹${subtotal.toFixed(2)}`,
      tax: `₹${taxAmount.toFixed(2)} (${taxRate}%)`,
      shipping: shipping > 0 ? `₹${shipping.toFixed(2)}` : "Free",
      total: `₹${total.toFixed(2)}`,
    },
  };
};

/**
 * Calculate EMI options
 * @param {number} amount - Total amount
 * @param {Array} tenures - EMI tenures in months
 * @returns {Array} - EMI options
 */
export const calculateEMI = (amount, tenures = [3, 6, 9, 12]) => {
  const interestRate = 15; // 15% annual interest
  const monthlyRate = interestRate / 12 / 100;

  return tenures.map((months) => {
    const emi =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    return {
      months,
      emi: Math.round(emi),
      totalPayment: Math.round(emi * months),
      interest: Math.round(emi * months - amount),
      interestRate,
    };
  });
};

/**
 * Compare prices across different sellers
 * @param {Array} sellers - Seller price data
 * @returns {Object} - Price comparison
 */
export const comparePrices = (sellers) => {
  if (!sellers || !sellers.length) return null;

  const sorted = [...sellers].sort((a, b) => a.price - b.price);
  const lowest = sorted[0];
  const highest = sorted[sorted.length - 1];
  const average = sorted.reduce((sum, s) => sum + s.price, 0) / sorted.length;

  return {
    lowest,
    highest,
    average: Math.round(average),
    savings: highest.price - lowest.price,
    savingsPercent: (
      ((highest.price - lowest.price) / highest.price) *
      100
    ).toFixed(1),
    sellers: sorted,
  };
};

/**
 * Calculate outfit versatility score
 * @param {Array} items - Items in outfit
 * @returns {number} - Versatility score (0-100)
 */
export const calculateVersatilityScore = (items) => {
  if (!items || !items.length) return 0;

  let score = 0;
  const categories = new Set();
  const colors = new Set();
  const occasions = new Set();

  items.forEach((item) => {
    if (item.category) categories.add(item.category);
    if (item.color) colors.add(item.color);
    if (item.occasions) item.occasions.forEach((occ) => occasions.add(occ));
  });

  // Score based on mix-and-match potential
  score += Math.min(categories.size * 20, 40); // Up to 40 points for category variety
  score += Math.min(colors.size * 10, 30); // Up to 30 points for color variety
  score += Math.min(occasions.size * 10, 30); // Up to 30 points for occasion variety

  return Math.min(score, 100);
};

/**
 * Calculate sustainability score
 * @param {Array} items - Items in outfit
 * @returns {Object} - Sustainability analysis
 */
export const calculateSustainabilityScore = (items) => {
  if (!items || !items.length) {
    return { score: 0, ecoFriendly: 0, ethical: 0, sustainable: 0 };
  }

  let ecoFriendly = 0;
  let ethical = 0;
  let sustainable = 0;

  items.forEach((item) => {
    if (item.ecoFriendly) ecoFriendly++;
    if (item.ethical) ethical++;
    if (item.sustainable) sustainable++;
  });

  const total = items.length;
  const score = ((ecoFriendly + ethical + sustainable) / (total * 3)) * 100;

  return {
    score: Math.round(score),
    ecoFriendly: Math.round((ecoFriendly / total) * 100),
    ethical: Math.round((ethical / total) * 100),
    sustainable: Math.round((sustainable / total) * 100),
    details: {
      ecoFriendlyCount: ecoFriendly,
      ethicalCount: ethical,
      sustainableCount: sustainable,
      totalItems: total,
    },
  };
};

export default {
  calculateOutfitTotal,
  applyCoupon,
  calculateCostPerWear,
  calculateBundleSavings,
  calculateTaxAndTotal,
  calculateEMI,
  comparePrices,
  calculateVersatilityScore,
  calculateSustainabilityScore,
};
