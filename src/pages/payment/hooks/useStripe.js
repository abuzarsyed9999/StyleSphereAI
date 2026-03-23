// src/pages/payment/hooks/useStripe.js
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { STRIPE_PUBLISHABLE_KEY } from "../data/paymentData";
import { usePayment } from "../context/PaymentContext";

let stripePromise;

const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
  }
  return stripePromise;
};

export const useStripe = () => {
  const { startPayment, paymentSuccess, paymentFailure } = usePayment();
  const [isLoading, setIsLoading] = useState(false);

  const processPayment = async (orderData, paymentMethodId) => {
    setIsLoading(true);
    startPayment();

    try {
      const stripe = await getStripe();
      // In production, create a payment intent on your backend
      // const { clientSecret } = await fetch('/api/create-payment-intent', {...}).then(r => r.json());

      // Mock for demo:
      const clientSecret = "pi_mock_secret_123";

      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: paymentMethodId,
        },
      );

      if (error) {
        throw new Error(error.message);
      }

      if (paymentIntent.status === "succeeded") {
        paymentSuccess(paymentIntent);
        return { success: true };
      }
    } catch (err) {
      paymentFailure(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  return { processPayment, isLoading };
};
