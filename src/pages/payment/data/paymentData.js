// src/pages/payment/data/paymentData.js

export const PAYMENT_METHODS = {
  stripe: {
    id: "stripe",
    name: "Credit/Debit Card",
    icon: "💳",
    description: "Visa, Mastercard, RuPay, Amex",
    enabled: true,
  },
  razorpay: {
    id: "razorpay",
    name: "Razorpay",
    icon: "🏦",
    description: "Cards, UPI, NetBanking, Wallets",
    enabled: true,
  },
  paypal: {
    id: "paypal",
    name: "PayPal",
    icon: "🅿️",
    description: "PayPal balance or linked cards",
    enabled: true,
  },
};

// Razorpay key – ideally from environment variables
export const RAZORPAY_KEY =
  import.meta.env.VITE_RAZORPAY_KEY || "rzp_test_xxxxx";

// Stripe publishable key
export const STRIPE_PUBLISHABLE_KEY =
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "pk_test_xxxxx";

// PayPal client ID
export const PAYPAL_CLIENT_ID =
  import.meta.env.VITE_PAYPAL_CLIENT_ID || "test_client_id";

// Payment status messages
export const PAYMENT_STATUS = {
  pending: "Payment pending",
  processing: "Processing payment...",
  success: "Payment successful!",
  failed: "Payment failed",
  cancelled: "Payment cancelled",
};

// Mock order data (in production, fetch from your backend)
export const getOrderDetails = () => {
  return {
    id: `ORD_${Date.now()}`,
    amount: 1000, // in rupees (or smallest currency unit)
    currency: "INR",
    description: "StyleSphere Order",
    receipt_email: "customer@example.com",
  };
};
