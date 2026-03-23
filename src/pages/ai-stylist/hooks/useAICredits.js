// src/pages/ai-stylist/hooks/useAICredits.js
import { useState, useCallback, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useAICredits = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [credits, setCredits] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [subscription, setSubscription] = useState(null);

  // Credit packages
  const packages = [
    {
      id: "starter",
      name: "Starter Pack",
      credits: 100,
      price: 99,
      popular: false,
    },
    {
      id: "popular",
      name: "Popular Pack",
      credits: 30,
      price: 249,
      popular: true,
    },
    {
      id: "premium",
      name: "Premium Pack",
      credits: 100,
      price: 699,
      popular: false,
    },
    { id: "pro", name: "Pro Pack", credits: 250, price: 1499, popular: false },
  ];

  // Subscription plans
  const plans = [
    {
      id: "basic",
      name: "Basic",
      creditsPerMonth: 50,
      price: 199,
      features: ["50 credits/month", "Basic try-on", "Standard support"],
    },
    {
      id: "premium",
      name: "Premium",
      creditsPerMonth: 200,
      price: 599,
      features: [
        "200 credits/month",
        "HD try-on",
        "Priority support",
        "Save outfits",
      ],
    },
    {
      id: "pro",
      name: "Professional",
      creditsPerMonth: 500,
      price: 1299,
      features: [
        "500 credits/month",
        "4K try-on",
        "24/7 support",
        "API access",
        "Team features",
      ],
    },
  ];

  // Load credits and transactions
  useEffect(() => {
    if (user) {
      loadCredits();
      loadTransactions();
      loadSubscription();
    }
  }, [user]);

  const loadCredits = () => {
    try {
      const saved = localStorage.getItem(`ai_credits_${user?.id}`);
      if (saved) {
        setCredits(parseInt(saved));
      } else {
        // Default free credits for new users
        setCredits(10);
        localStorage.setItem(`ai_credits_${user?.id}`, "10");
      }
    } catch (err) {
      console.error("Failed to load credits:", err);
    }
  };

  const loadTransactions = () => {
    try {
      const saved = localStorage.getItem(`credit_transactions_${user?.id}`);
      if (saved) {
        setTransactions(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load transactions:", err);
    }
  };

  const loadSubscription = () => {
    try {
      const saved = localStorage.getItem(`ai_subscription_${user?.id}`);
      if (saved) {
        setSubscription(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load subscription:", err);
    }
  };

  // Use credits
  const useCredits = useCallback(
    async (amount = 1, reason = "") => {
      setLoading(true);
      try {
        if (credits < amount) {
          setError("Insufficient credits");
          return false;
        }

        const newCredits = credits - amount;
        setCredits(newCredits);

        const transaction = {
          id: Date.now(),
          type: "debit",
          amount,
          reason,
          balance: newCredits,
          timestamp: new Date().toISOString(),
        };

        const updatedTransactions = [transaction, ...transactions].slice(0, 50);
        setTransactions(updatedTransactions);

        if (user) {
          localStorage.setItem(`ai_credits_${user.id}`, newCredits.toString());
          localStorage.setItem(
            `credit_transactions_${user.id}`,
            JSON.stringify(updatedTransactions),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to use credits");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [credits, transactions, user],
  );

  // Add credits (after purchase)
  const addCredits = useCallback(
    async (amount, package_, paymentDetails) => {
      setLoading(true);
      try {
        const newCredits = credits + amount;
        setCredits(newCredits);

        const transaction = {
          id: Date.now(),
          type: "credit",
          amount,
          package: package_?.name,
          paymentId: paymentDetails?.id,
          balance: newCredits,
          timestamp: new Date().toISOString(),
        };

        const updatedTransactions = [transaction, ...transactions].slice(0, 50);
        setTransactions(updatedTransactions);

        if (user) {
          localStorage.setItem(`ai_credits_${user.id}`, newCredits.toString());
          localStorage.setItem(
            `credit_transactions_${user.id}`,
            JSON.stringify(updatedTransactions),
          );
        }

        return transaction;
      } catch (err) {
        setError("Failed to add credits");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [credits, transactions, user],
  );

  // Purchase credits
  const purchaseCredits = useCallback(
    async (package_) => {
      setLoading(true);
      try {
        // Simulate payment processing
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Mock payment details
        const payment = {
          id: "pay_" + Date.now(),
          amount: package_.price,
          status: "success",
          timestamp: new Date().toISOString(),
        };

        const result = await addCredits(package_.credits, package_, payment);
        return result;
      } catch (err) {
        setError("Failed to purchase credits");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [addCredits],
  );

  // Subscribe to plan
  const subscribe = useCallback(
    async (planId) => {
      setLoading(true);
      try {
        const plan = plans.find((p) => p.id === planId);
        if (!plan) throw new Error("Plan not found");

        // Simulate subscription processing
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const subscription = {
          id: Date.now(),
          planId,
          planName: plan.name,
          creditsPerMonth: plan.creditsPerMonth,
          price: plan.price,
          startDate: new Date().toISOString(),
          nextBilling: new Date(
            Date.now() + 30 * 24 * 60 * 60 * 1000,
          ).toISOString(),
          status: "active",
        };

        setSubscription(subscription);

        // Add initial credits
        await addCredits(
          plan.creditsPerMonth,
          { name: `${plan.name} Subscription` },
          { id: "sub_" + Date.now() },
        );

        if (user) {
          localStorage.setItem(
            `ai_subscription_${user.id}`,
            JSON.stringify(subscription),
          );
        }

        return subscription;
      } catch (err) {
        setError("Failed to subscribe");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [addCredits, plans, user],
  );

  // Cancel subscription
  const cancelSubscription = useCallback(async () => {
    setLoading(true);
    try {
      if (!subscription) throw new Error("No active subscription");

      const updated = {
        ...subscription,
        status: "cancelled",
        cancelledAt: new Date().toISOString(),
      };
      setSubscription(updated);

      if (user) {
        localStorage.setItem(
          `ai_subscription_${user.id}`,
          JSON.stringify(updated),
        );
      }

      return true;
    } catch (err) {
      setError("Failed to cancel subscription");
      return false;
    } finally {
      setLoading(false);
    }
  }, [subscription, user]);

  // Get credit balance
  const getBalance = useCallback(() => {
    return credits;
  }, [credits]);

  // Check if has enough credits
  const hasEnoughCredits = useCallback(
    (amount = 1) => {
      return credits >= amount;
    },
    [credits],
  );

  // Get transaction history
  const getTransactionHistory = useCallback(() => {
    return transactions;
  }, [transactions]);

  // Get credit usage stats
  const getUsageStats = useCallback(() => {
    const now = new Date();
    const thisMonth = transactions.filter((t) => {
      const date = new Date(t.timestamp);
      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    });

    const creditsUsed = thisMonth
      .filter((t) => t.type === "debit")
      .reduce((sum, t) => sum + t.amount, 0);

    const creditsAdded = thisMonth
      .filter((t) => t.type === "credit")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      current: credits,
      usedThisMonth: creditsUsed,
      addedThisMonth: creditsAdded,
      remainingThisMonth: (subscription?.creditsPerMonth || 0) - creditsUsed,
      transactionsCount: transactions.length,
    };
  }, [credits, transactions, subscription]);

  return {
    loading,
    error,
    credits,
    transactions,
    subscription,
    packages,
    plans,
    useCredits,
    addCredits,
    purchaseCredits,
    subscribe,
    cancelSubscription,
    getBalance,
    hasEnoughCredits,
    getTransactionHistory,
    getUsageStats,
  };
};

export default useAICredits;
