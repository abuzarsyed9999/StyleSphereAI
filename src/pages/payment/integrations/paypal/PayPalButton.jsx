// src/pages/payment/integrations/paypal/PayPalButton.jsx
import React, { useEffect, useState } from "react";
import { usePayment } from "../../context/PaymentContext";
import {
  loadPayPalScript,
  createPayPalOrder,
  capturePayPalOrder,
} from "./paypalService";

const PayPalButton = ({ amount, currency = "INR", onSuccess, onError }) => {
  const { startPayment, paymentSuccess, paymentFailure, paymentCancelled } =
    usePayment();
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    loadPayPalScript()
      .then(() => setIsLoading(false))
      .catch((err) => {
        setIsLoading(false);
        paymentFailure(err.message);
        if (onError) onError(err);
      });
  }, []);

  const handlePayment = () => {
    if (isLoading || isProcessing) return;

    window.paypal
      .Buttons({
        createOrder: async () => {
          try {
            const order = await createPayPalOrder(amount, currency);
            return order.id;
          } catch (err) {
            paymentFailure(err.message);
            if (onError) onError(err);
            throw err;
          }
        },
        onApprove: async (data) => {
          setIsProcessing(true);
          startPayment();
          try {
            const capture = await capturePayPalOrder(data.orderID);
            paymentSuccess(capture);
            if (onSuccess) onSuccess(capture);
          } catch (err) {
            paymentFailure(err.message);
            if (onError) onError(err);
          } finally {
            setIsProcessing(false);
          }
        },
        onCancel: () => {
          paymentCancelled();
          if (onError) onError(new Error("Payment cancelled by user"));
        },
        onError: (err) => {
          paymentFailure(err.message);
          if (onError) onError(err);
        },
      })
      .render("#paypal-button-container");
  };

  useEffect(() => {
    if (!isLoading && window.paypal) {
      handlePayment();
    }
  }, [isLoading]);

  return (
    <div className="w-full">
      {isLoading && (
        <div className="flex justify-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600" />
        </div>
      )}
      <div id="paypal-button-container" className={isLoading ? "hidden" : ""} />
    </div>
  );
};

export default PayPalButton;
