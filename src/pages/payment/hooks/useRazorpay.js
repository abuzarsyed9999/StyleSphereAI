// src/pages/payment/hooks/useRazorpay.js
import { useState } from "react";
import { RAZORPAY_KEY } from "../data/paymentData";
import { usePayment } from "../context/PaymentContext";

export const useRazorpay = () => {
  const { startPayment, paymentSuccess, paymentFailure, paymentCancelled } =
    usePayment();
  const [isLoading, setIsLoading] = useState(false);

  const openRazorpay = (orderData) => {
    return new Promise((resolve, reject) => {
      const options = {
        key: RAZORPAY_KEY,
        amount: orderData.amount, // amount in paise
        currency: orderData.currency || "INR",
        name: "StyleSphere AI",
        description: orderData.description || "Order Payment",
        image: "/logo.png",
        order_id: orderData.id,
        handler: (response) => {
          // Payment successful
          paymentSuccess(response);
          resolve(response);
        },
        prefill: {
          name: orderData.customerName || "",
          email: orderData.customerEmail || "",
          contact: orderData.customerPhone || "",
        },
        notes: {
          order_id: orderData.id,
        },
        theme: {
          color: "#16a34a",
        },
        modal: {
          ondismiss: () => {
            paymentCancelled();
            reject(new Error("Payment cancelled by user"));
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    });
  };

  const processPayment = async (orderData) => {
    setIsLoading(true);
    startPayment();
    try {
      // In production, first create an order on your backend to get the order_id
      // const order = await fetch('/api/create-razorpay-order', {...}).then(r => r.json());
      // Then open Razorpay with that order ID.

      // Mock: simulate an order creation
      const mockOrder = {
        id: `order_${Date.now()}`,
        amount: orderData.amount * 100,
      };
      await openRazorpay({ ...orderData, ...mockOrder });
      return { success: true };
    } catch (err) {
      paymentFailure(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  return { processPayment, isLoading };
};
