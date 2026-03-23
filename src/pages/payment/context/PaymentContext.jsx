// src/pages/payment/context/PaymentContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from "react";
import { PAYMENT_METHODS, PAYMENT_STATUS } from "../data/paymentData";

const PaymentContext = createContext(null);

const initialState = {
  orderId: null,
  amount: 0,
  currency: "INR",
  method: null,
  status: "pending", // pending, processing, success, failed, cancelled
  error: null,
  receipt: null,
};

function paymentReducer(state, action) {
  switch (action.type) {
    case "INIT_PAYMENT":
      return { ...state, ...action.payload, status: "pending" };
    case "SET_METHOD":
      return { ...state, method: action.payload };
    case "START_PAYMENT":
      return { ...state, status: "processing", error: null };
    case "PAYMENT_SUCCESS":
      return { ...state, status: "success", receipt: action.payload };
    case "PAYMENT_FAILURE":
      return { ...state, status: "failed", error: action.payload };
    case "PAYMENT_CANCELLED":
      return { ...state, status: "cancelled" };
    case "RESET_PAYMENT":
      return initialState;
    default:
      return state;
  }
}

export const PaymentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(paymentReducer, initialState);

  const initPayment = (orderData) => {
    dispatch({ type: "INIT_PAYMENT", payload: orderData });
  };

  const setMethod = (methodId) => {
    dispatch({ type: "SET_METHOD", payload: methodId });
  };

  const startPayment = () => {
    dispatch({ type: "START_PAYMENT" });
  };

  const paymentSuccess = (receipt) => {
    dispatch({ type: "PAYMENT_SUCCESS", payload: receipt });
  };

  const paymentFailure = (error) => {
    dispatch({ type: "PAYMENT_FAILURE", payload: error });
  };

  const paymentCancelled = () => {
    dispatch({ type: "PAYMENT_CANCELLED" });
  };

  const resetPayment = () => {
    dispatch({ type: "RESET_PAYMENT" });
  };

  const value = {
    ...state,
    initPayment,
    setMethod,
    startPayment,
    paymentSuccess,
    paymentFailure,
    paymentCancelled,
    resetPayment,
  };

  return (
    <PaymentContext.Provider value={value}>{children}</PaymentContext.Provider>
  );
};

export const usePayment = () => {
  const context = useContext(PaymentContext);
  if (!context)
    throw new Error("usePayment must be used within PaymentProvider");
  return context;
};
