// src/pages/ai-stylist/hooks/useBudget.js
import { useState, useCallback, useEffect, useMemo } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useBudget = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [budget, setBudget] = useState({
    total: 50000,
    spent: 32450,
    remaining: 17550,
    monthly: 50000,
    yearly: 600000,
  });

  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [goals, setGoals] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState("month");

  // Load budget data
  useEffect(() => {
    if (user) {
      loadBudgetData();
    }
  }, [user]);

  const loadBudgetData = () => {
    try {
      const savedBudget = localStorage.getItem(`budget_${user?.id}`);
      if (savedBudget) {
        setBudget(JSON.parse(savedBudget));
      }

      const savedExpenses = localStorage.getItem(`expenses_${user?.id}`);
      if (savedExpenses) {
        setExpenses(JSON.parse(savedExpenses));
      }

      const savedGoals = localStorage.getItem(`budget_goals_${user?.id}`);
      if (savedGoals) {
        setGoals(JSON.parse(savedGoals));
      }

      const savedCategories = localStorage.getItem(
        `budget_categories_${user?.id}`,
      );
      if (savedCategories) {
        setCategories(JSON.parse(savedCategories));
      } else {
        // Default categories
        const defaultCategories = [
          {
            id: "clothing",
            name: "Clothing",
            budget: 15000,
            spent: 12450,
            color: "#3b82f6",
          },
          {
            id: "footwear",
            name: "Footwear",
            budget: 8000,
            spent: 6500,
            color: "#f97316",
          },
          {
            id: "accessories",
            name: "Accessories",
            budget: 5000,
            spent: 3200,
            color: "#8b5cf6",
          },
          {
            id: "ethnic",
            name: "Ethnic Wear",
            budget: 12000,
            spent: 6000,
            color: "#ec4899",
          },
          {
            id: "others",
            name: "Others",
            budget: 10000,
            spent: 4300,
            color: "#64748b",
          },
        ];
        setCategories(defaultCategories);
        localStorage.setItem(
          `budget_categories_${user?.id}`,
          JSON.stringify(defaultCategories),
        );
      }
    } catch (err) {
      console.error("Failed to load budget data:", err);
    }
  };

  // Calculate category spending
  const categorySpending = useMemo(() => {
    return categories.map((cat) => ({
      ...cat,
      spent: expenses
        .filter((e) => e.category === cat.id)
        .reduce((sum, e) => sum + e.amount, 0),
    }));
  }, [categories, expenses]);

  // Calculate progress
  const progress = useMemo(() => {
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    const totalBudget = budget.total;

    return {
      spent: totalSpent,
      remaining: totalBudget - totalSpent,
      percentage: (totalSpent / totalBudget) * 100,
      byCategory: categorySpending.map((cat) => ({
        ...cat,
        percentage: (cat.spent / cat.budget) * 100,
        remaining: cat.budget - cat.spent,
      })),
    };
  }, [budget.total, expenses, categorySpending]);

  // Add expense
  const addExpense = useCallback(
    async (expense) => {
      setLoading(true);
      try {
        const newExpense = {
          id: Date.now(),
          ...expense,
          date: expense.date || new Date().toISOString().split("T")[0],
        };

        const updated = [...expenses, newExpense];
        setExpenses(updated);

        if (user) {
          localStorage.setItem(`expenses_${user.id}`, JSON.stringify(updated));
        }

        // Update budget spent
        const totalSpent = updated.reduce((sum, e) => sum + e.amount, 0);
        const updatedBudget = {
          ...budget,
          spent: totalSpent,
          remaining: budget.total - totalSpent,
        };
        setBudget(updatedBudget);

        if (user) {
          localStorage.setItem(
            `budget_${user.id}`,
            JSON.stringify(updatedBudget),
          );
        }

        return newExpense;
      } catch (err) {
        setError("Failed to add expense");
        console.error(err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [expenses, budget, user],
  );

  // Update budget total
  const updateBudget = useCallback(
    async (newTotal) => {
      setLoading(true);
      try {
        const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
        const updated = {
          ...budget,
          total: newTotal,
          remaining: newTotal - totalSpent,
        };
        setBudget(updated);

        if (user) {
          localStorage.setItem(`budget_${user.id}`, JSON.stringify(updated));
        }

        return updated;
      } catch (err) {
        setError("Failed to update budget");
        console.error(err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [budget, expenses, user],
  );

  // Update category budget
  const updateCategoryBudget = useCallback(
    async (categoryId, newBudget) => {
      setLoading(true);
      try {
        const updated = categories.map((cat) =>
          cat.id === categoryId ? { ...cat, budget: newBudget } : cat,
        );
        setCategories(updated);

        if (user) {
          localStorage.setItem(
            `budget_categories_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return updated;
      } catch (err) {
        setError("Failed to update category");
        console.error(err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [categories, user],
  );

  // Delete expense
  const deleteExpense = useCallback(
    async (expenseId) => {
      setLoading(true);
      try {
        const updated = expenses.filter((e) => e.id !== expenseId);
        setExpenses(updated);

        if (user) {
          localStorage.setItem(`expenses_${user.id}`, JSON.stringify(updated));
        }

        // Update budget spent
        const totalSpent = updated.reduce((sum, e) => sum + e.amount, 0);
        const updatedBudget = {
          ...budget,
          spent: totalSpent,
          remaining: budget.total - totalSpent,
        };
        setBudget(updatedBudget);

        if (user) {
          localStorage.setItem(
            `budget_${user.id}`,
            JSON.stringify(updatedBudget),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to delete expense");
        console.error(err);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [expenses, budget, user],
  );

  // Get expenses by date range
  const getExpensesByDateRange = useCallback(
    (startDate, endDate) => {
      return expenses.filter((e) => {
        const date = new Date(e.date);
        return date >= new Date(startDate) && date <= new Date(endDate);
      });
    },
    [expenses],
  );

  // Get expenses by category
  const getExpensesByCategory = useCallback(
    (categoryId) => {
      return expenses.filter((e) => e.category === categoryId);
    },
    [expenses],
  );

  // Calculate monthly average
  const getMonthlyAverage = useCallback(() => {
    if (expenses.length === 0) return 0;

    const now = new Date();
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(now.getMonth() - 6);

    const recentExpenses = expenses.filter(
      (e) => new Date(e.date) >= sixMonthsAgo,
    );
    const total = recentExpenses.reduce((sum, e) => sum + e.amount, 0);

    return total / 6;
  }, [expenses]);

  // Add savings goal
  const addGoal = useCallback(
    async (goal) => {
      setLoading(true);
      try {
        const newGoal = {
          id: Date.now(),
          ...goal,
          saved: 0,
          createdAt: new Date().toISOString(),
        };

        const updated = [...goals, newGoal];
        setGoals(updated);

        if (user) {
          localStorage.setItem(
            `budget_goals_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return newGoal;
      } catch (err) {
        setError("Failed to add goal");
        console.error(err);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [goals, user],
  );

  // Contribute to goal
  const contributeToGoal = useCallback(
    async (goalId, amount) => {
      setLoading(true);
      try {
        const updated = goals.map((goal) =>
          goal.id === goalId ? { ...goal, saved: goal.saved + amount } : goal,
        );
        setGoals(updated);

        if (user) {
          localStorage.setItem(
            `budget_goals_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to contribute to goal");
        console.error(err);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [goals, user],
  );

  // Get spending insights
  const getInsights = useCallback(() => {
    const insights = [];

    // Check overspending
    progress.byCategory.forEach((cat) => {
      if (cat.percentage > 90) {
        insights.push({
          type: "warning",
          category: cat.name,
          message: `${cat.name}: ${cat.percentage.toFixed(0)}% of budget used`,
        });
      }
    });

    // Check savings opportunities
    const totalOverspend = progress.byCategory
      .filter((cat) => cat.spent > cat.budget)
      .reduce((sum, cat) => sum + (cat.spent - cat.budget), 0);

    if (totalOverspend > 0) {
      insights.push({
        type: "tip",
        message: `You're over budget by ₹${totalOverspend}. Consider alternatives.`,
      });
    }

    // Check goals progress
    goals.forEach((goal) => {
      const progress = (goal.saved / goal.target) * 100;
      if (progress > 75) {
        insights.push({
          type: "success",
          message: `Almost there! ${progress.toFixed(0)}% to ${goal.name}`,
        });
      }
    });

    return insights;
  }, [progress, goals]);

  return {
    loading,
    error,
    budget,
    expenses,
    goals,
    categories: categorySpending,
    progress,
    selectedPeriod,
    setSelectedPeriod,
    addExpense,
    updateBudget,
    updateCategoryBudget,
    deleteExpense,
    addGoal,
    contributeToGoal,
    getExpensesByDateRange,
    getExpensesByCategory,
    getMonthlyAverage,
    getInsights,
  };
};

export default useBudget;
