// src/pages/payment/components/PaymentWrapper.jsx
import React from "react";
import { PaymentProvider } from "../context/PaymentContext";
import StripeProvider from "../integrations/stripe/StripeProvider";

/**
 * Wraps the payment page with necessary providers:
 * - PaymentContext (state)
 * - StripeProvider (for Stripe Elements)
 */
const PaymentWrapper = ({ children }) => {
  return (
    <PaymentProvider>
      <StripeProvider>{children}</StripeProvider>
    </PaymentProvider>
  );
};

export default PaymentWrapper;
