// src/pages/payment/integrations/razorpay/RazorpayButton.jsx
import React, { useState } from "react";
import { usePayment } from "../../context/PaymentContext";
import {
  loadRazorpayScript,
  createRazorpayOrder,
  openRazorpayCheckout,
} from "./razorpayService";
import { RAZORPAY_KEY } from "../../data/paymentData";

const RazorpayButton = ({ amount, customerDetails, onSuccess, onError }) => {
  const { startPayment, paymentSuccess, paymentFailure, paymentCancelled } =
    usePayment();
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    startPayment();

    try {
      // Load script if not already loaded
      await loadRazorpayScript();

      // Create order on backend
      const order = await createRazorpayOrder(
        amount,
        "INR",
        `order_${Date.now()}`,
      );

      // Prepare options
      const options = {
        key: RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency,
        name: "StyleSphere AI",
        description: "Order Payment",
        image: "/logo.png",
        order_id: order.id,
        handler: (response) => {
          paymentSuccess(response);
          if (onSuccess) onSuccess(response);
        },
        prefill: {
          name: customerDetails?.name || "",
          email: customerDetails?.email || "",
          contact: customerDetails?.phone || "",
        },
        notes: {
          order_id: order.id,
        },
        theme: { color: "#16a34a" },
        modal: {
          ondismiss: () => {
            paymentCancelled();
            if (onError) onError(new Error("Payment cancelled by user"));
          },
        },
      };

      await openRazorpayCheckout(options);
    } catch (err) {
      paymentFailure(err.message);
      if (onError) onError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={isLoading}
      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
    >
      {isLoading ? "Processing..." : `Pay ₹${amount}`}
    </button>
  );
};

export default RazorpayButton;
