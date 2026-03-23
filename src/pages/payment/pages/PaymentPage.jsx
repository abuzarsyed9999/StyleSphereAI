// src/pages/payment/pages/PaymentPage.jsx
import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import { usePayment } from "../context/PaymentContext";
import PaymentWrapper from "../components/PaymentWrapper";
import PaymentStatus from "../components/PaymentStatus";
import PaymentLoader from "../components/PaymentLoader";
import PaymentError from "../components/PaymentError";
import RazorpayButton from "../integrations/razorpay/RazorpayButton";
import StripeCardElement from "../integrations/stripe/StripeCardElement";
import PayPalButton from "../integrations/paypal/PayPalButton";
import { getOrderDetails } from "../data/paymentData";

const PaymentPageContent = () => {
  const { isDark } = useTheme();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { initPayment, method, setMethod, status, resetPayment } = usePayment();
  const [orderData, setOrderData] = useState(null);

  // Get method from URL query (?method=razorpay|stripe|paypal) or default to razorpay
  const selectedMethod = searchParams.get("method") || "razorpay";

  useEffect(() => {
    // Fetch order details from checkout context or API
    const fetchOrder = async () => {
      // In a real app, you would get order details from your backend or checkout context
      const order = getOrderDetails(); // mock
      setOrderData(order);
      initPayment({
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
      });
      setMethod(selectedMethod);
    };
    fetchOrder();
  }, []);

  const handleSuccess = (receipt) => {
    navigate("/payment/success", { state: { receipt, order: orderData } });
  };

  const handleError = (error) => {
    console.error("Payment error:", error);
    // stay on page, error displayed by PaymentStatus
  };

  const handleRetry = () => {
    resetPayment();
  };

  if (!orderData) {
    return <PaymentLoader text="Loading payment details..." />;
  }

  const renderPaymentButton = () => {
    switch (method) {
      case "razorpay":
        return (
          <RazorpayButton
            amount={orderData.amount}
            customerDetails={{
              name: orderData.customerName,
              email: orderData.customerEmail,
              phone: orderData.customerPhone,
            }}
            onSuccess={handleSuccess}
            onError={handleError}
          />
        );
      case "stripe":
        return (
          <StripeCardElement
            amount={orderData.amount}
            onSuccess={handleSuccess}
            onError={handleError}
          />
        );
      case "paypal":
        return (
          <PayPalButton
            amount={orderData.amount}
            onSuccess={handleSuccess}
            onError={handleError}
          />
        );
      default:
        return <p className="text-red-500">Invalid payment method</p>;
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <div
        className={`rounded-lg p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
      >
        <h1
          className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Complete Payment
        </h1>
        <p className={`mb-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Order #{orderData.id} – Total: ₹{orderData.amount}
        </p>

        <PaymentStatus />

        {status === "failed" && (
          <PaymentError error={paymentError?.message} onRetry={handleRetry} />
        )}

        {status !== "success" && status !== "failed" && (
          <div className="mt-6">{renderPaymentButton()}</div>
        )}
      </div>
    </div>
  );
};

const PaymentPage = () => (
  <PaymentWrapper>
    <PaymentPageContent />
  </PaymentWrapper>
);

export default PaymentPage;
