// src/pages/payment/integrations/stripe/StripeProvider.jsx
import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { getStripe } from "./stripeService";

const StripeProvider = ({ children }) => {
  const stripePromise = getStripe();

  return <Elements stripe={stripePromise}>{children}</Elements>;
};

export default StripeProvider;
