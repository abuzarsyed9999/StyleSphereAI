// src/pages/payment/integrations/paypal/paypalService.js
import { PAYPAL_CLIENT_ID } from "../../data/paymentData";

/**
 * Load PayPal script dynamically.
 */
export const loadPayPalScript = () => {
  return new Promise((resolve, reject) => {
    if (window.paypal) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=INR`;
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Failed to load PayPal script"));
    document.body.appendChild(script);
  });
};

/**
 * Create an order on your backend.
 * Replace with actual API call.
 */
export const createPayPalOrder = async (
  amount,
  currency = "INR",
  metadata = {},
) => {
  const response = await fetch("/api/create-paypal-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, currency, metadata }),
  });
  if (!response.ok) throw new Error("Failed to create PayPal order");
  return response.json(); // expects { id: 'PAYPAL-ORDER-ID', ... }
};

/**
 * Capture payment after approval.
 */
export const capturePayPalOrder = async (orderId) => {
  const response = await fetch(`/api/capture-paypal-order/${orderId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) throw new Error("Failed to capture PayPal order");
  return response.json();
};
