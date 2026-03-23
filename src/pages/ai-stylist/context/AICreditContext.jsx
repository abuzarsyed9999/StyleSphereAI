// src/pages/ai-stylist/context/AICreditContext.jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import { useAuth } from "../../../context/AuthContext";

// Action types
const ACTION_TYPES = {
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  SET_CREDITS: "SET_CREDITS",
  UPDATE_CREDITS: "UPDATE_CREDITS",
  SET_TRANSACTIONS: "SET_TRANSACTIONS",
  ADD_TRANSACTION: "ADD_TRANSACTION",
  SET_SUBSCRIPTION: "SET_SUBSCRIPTION",
  UPDATE_SUBSCRIPTION: "UPDATE_SUBSCRIPTION",
  CANCEL_SUBSCRIPTION: "CANCEL_SUBSCRIPTION",
  CLEAR_STATE: "CLEAR_STATE",
};

// Initial state
const initialState = {
  credits: 0,
  transactions: [],
  subscription: null,
  packages: [
    {
      id: "starter",
      name: "Starter Pack",
      credits: 10,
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
  ],
  plans: [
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
  ],
  loading: false,
  error: null,
};

// Reducer
const creditReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACTION_TYPES.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case ACTION_TYPES.SET_CREDITS:
      return { ...state, credits: action.payload };

    case ACTION_TYPES.UPDATE_CREDITS:
      return { ...state, credits: state.credits + action.payload };

    case ACTION_TYPES.SET_TRANSACTIONS:
      return { ...state, transactions: action.payload };

    case ACTION_TYPES.ADD_TRANSACTION:
      return {
        ...state,
        transactions: [action.payload, ...state.transactions].slice(0, 50),
      };

    case ACTION_TYPES.SET_SUBSCRIPTION:
      return { ...state, subscription: action.payload };

    case ACTION_TYPES.UPDATE_SUBSCRIPTION:
      return {
        ...state,
        subscription: { ...state.subscription, ...action.payload },
      };

    case ACTION_TYPES.CANCEL_SUBSCRIPTION:
      return {
        ...state,
        subscription: state.subscription
          ? { ...state.subscription, status: "cancelled" }
          : null,
      };

    case ACTION_TYPES.CLEAR_STATE:
      return initialState;

    default:
      return state;
  }
};

// Create context
const AICreditContext = createContext();

// Provider component
export const AICreditProvider = ({ children }) => {
  const [state, dispatch] = useReducer(creditReducer, initialState);
  const { user } = useAuth();

  // Helper function to save to localStorage
  const saveToLocalStorage = useCallback(
    (key, data) => {
      if (user) {
        localStorage.setItem(`${key}_${user.id}`, JSON.stringify(data));
      }
    },
    [user],
  );

  // Load user data - DEFINED FIRST
  const loadUserData = useCallback(() => {
    if (!user) return;

    try {
      // Load credits
      const credits = localStorage.getItem(`ai_credits_${user.id}`);
      if (credits) {
        dispatch({
          type: ACTION_TYPES.SET_CREDITS,
          payload: parseInt(credits),
        });
      } else {
        // Default free credits for new users
        dispatch({ type: ACTION_TYPES.SET_CREDITS, payload: 10 });
        localStorage.setItem(`ai_credits_${user.id}`, "10");
      }

      // Load transactions
      const transactions = localStorage.getItem(
        `credit_transactions_${user.id}`,
      );
      if (transactions) {
        dispatch({
          type: ACTION_TYPES.SET_TRANSACTIONS,
          payload: JSON.parse(transactions),
        });
      }

      // Load subscription
      const subscription = localStorage.getItem(`ai_subscription_${user.id}`);
      if (subscription) {
        dispatch({
          type: ACTION_TYPES.SET_SUBSCRIPTION,
          payload: JSON.parse(subscription),
        });
      }
    } catch (error) {
      dispatch({
        type: ACTION_TYPES.SET_ERROR,
        payload: "Failed to load credit data",
      });
    }
  }, [user, dispatch]);

  // Load data when user changes - USED AFTER DEFINITION
  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      dispatch({ type: ACTION_TYPES.CLEAR_STATE });
    }
  }, [user, loadUserData]);

  // Use credits
  const useCredits = useCallback(
    (amount = 1, reason = "") => {
      if (state.credits < amount) {
        dispatch({
          type: ACTION_TYPES.SET_ERROR,
          payload: "Insufficient credits",
        });
        return false;
      }

      const newCredits = state.credits - amount;
      dispatch({ type: ACTION_TYPES.SET_CREDITS, payload: newCredits });

      const transaction = {
        id: Date.now(),
        type: "debit",
        amount,
        reason,
        balance: newCredits,
        timestamp: new Date().toISOString(),
      };

      const updatedTransactions = [transaction, ...state.transactions].slice(
        0,
        50,
      );
      dispatch({ type: ACTION_TYPES.ADD_TRANSACTION, payload: transaction });
      saveToLocalStorage("credit_transactions", updatedTransactions);
      saveToLocalStorage("ai_credits", newCredits);

      return true;
    },
    [state.credits, state.transactions, saveToLocalStorage],
  );

  // Add credits (after purchase)
  const addCredits = useCallback(
    (amount, package_, paymentDetails) => {
      const newCredits = state.credits + amount;
      dispatch({ type: ACTION_TYPES.SET_CREDITS, payload: newCredits });

      const transaction = {
        id: Date.now(),
        type: "credit",
        amount,
        package: package_?.name,
        paymentId: paymentDetails?.id,
        balance: newCredits,
        timestamp: new Date().toISOString(),
      };

      const updatedTransactions = [transaction, ...state.transactions].slice(
        0,
        50,
      );
      dispatch({ type: ACTION_TYPES.ADD_TRANSACTION, payload: transaction });
      saveToLocalStorage("credit_transactions", updatedTransactions);
      saveToLocalStorage("ai_credits", newCredits);

      return transaction;
    },
    [state.credits, state.transactions, saveToLocalStorage],
  );

  // Purchase credits
  const purchaseCredits = useCallback(
    async (package_) => {
      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });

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

        const transaction = addCredits(package_.credits, package_, payment);
        dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
        return transaction;
      } catch (error) {
        dispatch({
          type: ACTION_TYPES.SET_ERROR,
          payload: "Failed to purchase credits",
        });
        dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
        return null;
      }
    },
    [addCredits],
  );

  // Subscribe to plan
  const subscribe = useCallback(
    async (planId) => {
      dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });

      try {
        const plan = state.plans.find((p) => p.id === planId);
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

        dispatch({
          type: ACTION_TYPES.SET_SUBSCRIPTION,
          payload: subscription,
        });
        saveToLocalStorage("ai_subscription", subscription);

        // Add initial credits
        addCredits(
          plan.creditsPerMonth,
          { name: `${plan.name} Subscription` },
          { id: "sub_" + Date.now() },
        );

        dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
        return subscription;
      } catch (error) {
        dispatch({
          type: ACTION_TYPES.SET_ERROR,
          payload: "Failed to subscribe",
        });
        dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
        return null;
      }
    },
    [state.plans, addCredits, saveToLocalStorage],
  );

  // Cancel subscription
  const cancelSubscription = useCallback(() => {
    dispatch({ type: ACTION_TYPES.CANCEL_SUBSCRIPTION });

    if (state.subscription) {
      const updated = {
        ...state.subscription,
        status: "cancelled",
        cancelledAt: new Date().toISOString(),
      };
      saveToLocalStorage("ai_subscription", updated);
    }
  }, [state.subscription, saveToLocalStorage]);

  // Check if has enough credits
  const hasEnoughCredits = useCallback(
    (amount = 1) => {
      return state.credits >= amount;
    },
    [state.credits],
  );

  // Get credit balance
  const getBalance = useCallback(() => {
    return state.credits;
  }, [state.credits]);

  // Get usage stats
  const getUsageStats = useCallback(() => {
    const now = new Date();
    const thisMonth = state.transactions.filter((t) => {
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
      current: state.credits,
      usedThisMonth: creditsUsed,
      addedThisMonth: creditsAdded,
      remainingThisMonth:
        (state.subscription?.creditsPerMonth || 0) - creditsUsed,
      transactionsCount: state.transactions.length,
    };
  }, [state.credits, state.transactions, state.subscription]);

  const value = {
    ...state,
    useCredits,
    addCredits,
    purchaseCredits,
    subscribe,
    cancelSubscription,
    hasEnoughCredits,
    getBalance,
    getUsageStats,
  };

  return (
    <AICreditContext.Provider value={value}>
      {children}
    </AICreditContext.Provider>
  );
};

// Custom hook to use the context
export const useAICredits = () => {
  const context = useContext(AICreditContext);
  if (!context) {
    throw new Error("useAICredits must be used within an AICreditProvider");
  }
  return context;
};
