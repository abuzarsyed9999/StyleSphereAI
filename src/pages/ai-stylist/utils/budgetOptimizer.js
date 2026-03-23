// src/pages/ai-stylist/utils/budgetOptimizer.js
// Budget optimization algorithms and calculations

import { BUDGET_RANGES, CATEGORY_BUDGETS } from "../data/budgets";

/**
 * Optimize budget allocation across categories
 * @param {number} totalBudget - Total budget amount
 * @param {Object} priorities - Category priorities
 * @returns {Object} - Optimized budget allocation
 */
export const optimizeBudget = (totalBudget, priorities = {}) => {
  const defaultPriorities = {
    clothing: 40,
    footwear: 15,
    accessories: 10,
    ethnic: 20,
    activewear: 5,
    others: 10,
  };

  const userPriorities = { ...defaultPriorities, ...priorities };
  const total = Object.values(userPriorities).reduce(
    (sum, val) => sum + val,
    0,
  );

  // Normalize to 100%
  const normalized = {};
  Object.keys(userPriorities).forEach((key) => {
    normalized[key] = (userPriorities[key] / total) * 100;
  });

  // Calculate amounts
  const allocation = {};
  Object.keys(normalized).forEach((key) => {
    allocation[key] = Math.round((normalized[key] / 100) * totalBudget);
  });

  // Verify total
  const allocatedTotal = Object.values(allocation).reduce(
    (sum, val) => sum + val,
    0,
  );
  if (allocatedTotal !== totalBudget) {
    const diff = totalBudget - allocatedTotal;
    allocation.others = (allocation.others || 0) + diff;
  }

  return {
    totalBudget,
    allocation,
    percentages: normalized,
    breakdown: Object.keys(allocation).map((key) => ({
      category: key,
      amount: allocation[key],
      percentage: normalized[key],
    })),
  };
};

/**
 * Calculate monthly savings target
 * @param {number} targetAmount - Target savings amount
 * @param {number} months - Number of months
 * @returns {Object} - Monthly savings plan
 */
export const calculateMonthlySavings = (targetAmount, months = 6) => {
  const monthlyTarget = targetAmount / months;

  return {
    targetAmount,
    months,
    monthlyTarget: Math.round(monthlyTarget),
    weeklyTarget: Math.round(monthlyTarget / 4),
    dailyTarget: Math.round(monthlyTarget / 30),
    progress: 0,
    remaining: targetAmount,
  };
};

/**
 * Calculate cost per wear
 * @param {number} price - Item price
 * @param {number} wears - Expected number of wears
 * @returns {Object} - Cost analysis
 */
export const calculateCostPerWear = (price, wears = 30) => {
  const costPerWear = price / wears;

  return {
    price,
    expectedWears: wears,
    costPerWear: Math.round(costPerWear * 100) / 100,
    value: getValueRating(costPerWear),
    recommendation: getValueRecommendation(costPerWear),
  };
};

/**
 * Get value rating based on cost per wear
 * @param {number} costPerWear - Cost per wear
 * @returns {string} - Value rating
 */
const getValueRating = (costPerWear) => {
  if (costPerWear <= 50) return "Excellent";
  if (costPerWear <= 100) return "Good";
  if (costPerWear <= 200) return "Average";
  return "Poor";
};

/**
 * Get value recommendation
 * @param {number} costPerWear - Cost per wear
 * @returns {string} - Recommendation
 */
const getValueRecommendation = (costPerWear) => {
  if (costPerWear <= 50) return "Great value! Wear it often.";
  if (costPerWear <= 100) return "Good value for money.";
  if (costPerWear <= 200) return "Decent value with regular wear.";
  return "Consider if you'll wear it enough.";
};

/**
 * Compare prices across sellers
 * @param {Array} prices - Price options
 * @returns {Object} - Best price analysis
 */
export const findBestPrice = (prices) => {
  if (!prices || !prices.length) return null;

  const sorted = [...prices].sort((a, b) => a.price - b.price);
  const best = sorted[0];
  const average = sorted.reduce((sum, p) => sum + p.price, 0) / sorted.length;

  return {
    bestPrice: best.price,
    bestSeller: best.seller,
    bestLink: best.link,
    savings: sorted[sorted.length - 1].price - best.price,
    savingsPercent: (
      ((sorted[sorted.length - 1].price - best.price) /
        sorted[sorted.length - 1].price) *
      100
    ).toFixed(1),
    averagePrice: Math.round(average),
    allPrices: sorted,
  };
};

/**
 * Calculate EMI options
 * @param {number} amount - Purchase amount
 * @param {number} months - Tenure in months
 * @param {number} interestRate - Annual interest rate
 * @returns {Object} - EMI calculation
 */
export const calculateEMI = (amount, months = 6, interestRate = 15) => {
  const monthlyRate = interestRate / 12 / 100;
  const emi =
    (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - amount;

  return {
    amount,
    months,
    interestRate,
    emi: Math.round(emi),
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalInterest),
    monthlyBreakdown: Array.from({ length: months }, (_, i) => ({
      month: i + 1,
      payment: Math.round(emi),
      remaining: Math.round(totalPayment - emi * (i + 1)),
    })),
  };
};

/**
 * Calculate discount savings
 * @param {number} originalPrice - Original price
 * @param {number} discountPercent - Discount percentage
 * @returns {Object} - Discount analysis
 */
export const calculateDiscount = (originalPrice, discountPercent) => {
  const discountAmount = (originalPrice * discountPercent) / 100;
  const finalPrice = originalPrice - discountAmount;

  return {
    originalPrice,
    discountPercent,
    discountAmount: Math.round(discountAmount),
    finalPrice: Math.round(finalPrice),
    savings: Math.round(discountAmount),
    youPay: Math.round(finalPrice),
  };
};

/**
 * Get budget range for category
 * @param {string} category - Category name
 * @param {string} level - Budget level
 * @returns {Object} - Budget range
 */
export const getCategoryBudget = (category, level = "moderate") => {
  return (
    CATEGORY_BUDGETS[category]?.[level] || {
      min: 1000,
      max: 5000,
      avg: 3000,
    }
  );
};

/**
 * Calculate affordability score
 * @param {number} price - Item price
 * @param {number} monthlyIncome - Monthly income
 * @param {number} monthlySavings - Monthly savings
 * @returns {Object} - Affordability analysis
 */
export const calculateAffordability = (
  price,
  monthlyIncome,
  monthlySavings,
) => {
  const incomeRatio = (price / monthlyIncome) * 100;
  const savingsRatio = (price / monthlySavings) * 100;

  let rating = "Good";
  if (savingsRatio > 100) rating = "Poor";
  else if (savingsRatio > 50) rating = "Fair";
  else if (savingsRatio > 25) rating = "Good";
  else rating = "Excellent";

  return {
    price,
    monthlyIncome,
    monthlySavings,
    incomeRatio: incomeRatio.toFixed(1) + "%",
    savingsRatio: savingsRatio.toFixed(1) + "%",
    rating,
    recommendation: getAffordabilityRecommendation(savingsRatio),
    monthsToSave: Math.ceil(price / monthlySavings),
  };
};

/**
 * Get affordability recommendation
 * @param {number} savingsRatio - Ratio of price to savings
 * @returns {string} - Recommendation
 */
const getAffordabilityRecommendation = (savingsRatio) => {
  if (savingsRatio <= 25) return "Easily affordable";
  if (savingsRatio <= 50) return "Comfortably affordable";
  if (savingsRatio <= 75) return "Consider saving a bit more";
  if (savingsRatio <= 100) return "Save for another month";
  return "Might be beyond budget";
};

/**
 * Create shopping list with budget
 * @param {Array} items - Desired items
 * @param {number} totalBudget - Total budget
 * @returns {Object} - Prioritized shopping list
 */
export const createShoppingList = (items, totalBudget) => {
  const prioritized = [...items]
    .sort((a, b) => (b.priority || 0) - (a.priority || 0))
    .map((item) => ({
      ...item,
      estimatedPrice: item.price || getCategoryBudget(item.category).avg,
    }));

  let remaining = totalBudget;
  const affordable = [];
  const wishlist = [];

  for (const item of prioritized) {
    if (item.estimatedPrice <= remaining) {
      affordable.push(item);
      remaining -= item.estimatedPrice;
    } else {
      wishlist.push(item);
    }
  }

  return {
    totalBudget,
    spent: totalBudget - remaining,
    remaining,
    affordable,
    wishlist,
    canAfford: affordable.length,
    needToSave: wishlist.length,
  };
};

export default {
  optimizeBudget,
  calculateMonthlySavings,
  calculateCostPerWear,
  findBestPrice,
  calculateEMI,
  calculateDiscount,
  getCategoryBudget,
  calculateAffordability,
  createShoppingList,
};
