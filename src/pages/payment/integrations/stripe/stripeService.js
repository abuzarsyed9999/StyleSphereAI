// src/pages/payment/integrations/stripe/stripeService.js
import { loadStripe } from "@stripe/stripe-js";
import { STRIPE_PUBLISHABLE_KEY } from "../../data/paymentData";

let stripePromise = null;

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
  }
  return stripePromise;
};

/**
 * Create a payment intent on your backend.
 * Replace with actual API call.
 */
export const createPaymentIntent = async (
  amount,
  currency = "INR",
  metadata = {},
) => {
  const response = await fetch("/api/create-payment-intent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, currency, metadata }),
  });
  if (!response.ok) throw new Error("Failed to create payment intent");
  return response.json(); // expects { clientSecret, paymentIntentId }
};

/**
 * Confirm card payment with Stripe Elements.
 */
export const confirmCardPayment = async (clientSecret, paymentMethodId) => {
  const stripe = await getStripe();
  const { error, paymentIntent } = await stripe.confirmCardPayment(
    clientSecret,
    {
      payment_method: paymentMethodId,
    },
  );
  if (error) throw new Error(error.message);
  return paymentIntent;
};
