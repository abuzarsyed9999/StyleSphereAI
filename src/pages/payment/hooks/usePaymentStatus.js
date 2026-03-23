// src/pages/payment/hooks/usePaymentStatus.js
import { useEffect, useState } from "react";
import { usePayment } from "../context/PaymentContext";
import { PAYMENT_STATUS } from "../data/paymentData";

export const usePaymentStatus = () => {
  const { status, error, receipt, resetPayment } = usePayment();
  const [message, setMessage] = useState("");

  useEffect(() => {
    switch (status) {
      case "pending":
        setMessage(PAYMENT_STATUS.pending);
        break;
      case "processing":
        setMessage(PAYMENT_STATUS.processing);
        break;
      case "success":
        setMessage(PAYMENT_STATUS.success);
        break;
      case "failed":
        setMessage(PAYMENT_STATUS.failed);
        break;
      case "cancelled":
        setMessage(PAYMENT_STATUS.cancelled);
        break;
      default:
        setMessage("");
    }
  }, [status]);

  return {
    status,
    error,
    receipt,
    message,
    isPending: status === "pending",
    isProcessing: status === "processing",
    isSuccess: status === "success",
    isFailed: status === "failed",
    isCancelled: status === "cancelled",
    resetPayment,
  };
};
