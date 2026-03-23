// src/pages/payment/integrations/razorpay/razorpayService.js
import { RAZORPAY_KEY } from "../../data/paymentData";

/**
 * Load Razorpay script dynamically.
 */
export const loadRazorpayScript = () => {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Failed to load Razorpay script"));
    document.body.appendChild(script);
  });
};

/**
 * Create an order on your backend.
 * Replace with actual API call.
 */
export const createRazorpayOrder = async (
  amount,
  currency = "INR",
  receipt = null,
) => {
  const response = await fetch("/api/create-razorpay-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, currency, receipt }),
  });
  if (!response.ok) throw new Error("Failed to create Razorpay order");
  return response.json(); // expects { id: 'order_...', amount, currency }
};

/**
 * Open Razorpay checkout.
 */
export const openRazorpayCheckout = (options) => {
  return new Promise((resolve, reject) => {
    const razorpay = new window.Razorpay(options);
    razorpay.on("payment.failed", (response) => {
      reject(new Error(response.error.description));
    });
    razorpay.on("payment.success", (response) => {
      resolve(response);
    });
    razorpay.open();
  });
};
