// src/pages/payment/integrations/stripe/StripeCardElement.jsx
import React from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useTheme } from "../../../../context/ThemeContext";
import { usePayment } from "../../context/PaymentContext";
import { createPaymentIntent, confirmCardPayment } from "./stripeService";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      color: "#424770",
      "::placeholder": { color: "#aab7c4" },
    },
    invalid: { color: "#9e2146" },
  },
};

const StripeCardElement = ({ amount, onSuccess, onError }) => {
  const { isDark } = useTheme();
  const stripe = useStripe();
  const elements = useElements();
  const { startPayment, paymentSuccess, paymentFailure } = usePayment();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsLoading(true);
    startPayment();

    try {
      // 1. Create payment intent on backend
      const { clientSecret } = await createPaymentIntent(amount, "INR", {});

      // 2. Confirm card payment
      const paymentIntent = await confirmCardPayment(
        clientSecret,
        elements.getElement(CardElement),
      );

      // 3. Success
      paymentSuccess(paymentIntent);
      if (onSuccess) onSuccess(paymentIntent);
    } catch (err) {
      paymentFailure(err.message);
      if (onError) onError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`p-4 rounded-lg border ${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"}`}
      >
        <CardElement options={CARD_ELEMENT_OPTIONS} />
      </div>
      <button
        type="submit"
        disabled={!stripe || isLoading}
        className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
      >
        {isLoading ? "Processing..." : `Pay ₹${amount}`}
      </button>
    </form>
  );
};

export default StripeCardElement;
