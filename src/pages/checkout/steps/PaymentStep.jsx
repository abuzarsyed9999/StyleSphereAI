import React, { useState, useEffect } from "react";
import { useCart } from "../../../context/CartContext";
import { useCheckout } from "../context/CheckoutContext";
import { useTheme } from "../../../context/ThemeContext";
import PaymentMethodTabs from "../components/PaymentMethodTabs";
import CardForm from "../components/CardForm";
import UPIForm from "../components/UPIForm";
import WalletList from "../components/WalletList";
import CODOption from "../components/CODOption";

const PaymentStep = ({ onNext, onBack }) => {
  const { isDark } = useTheme();
  const { total: cartTotal, codSelected, toggleCOD } = useCart();
  const {
    paymentMethod: savedMethod,
    setPaymentMethod,
    setError,
  } = useCheckout();

  const [activeMethod, setActiveMethod] = useState(
    savedMethod || (codSelected ? "cod" : "card"),
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  // When the selected payment method changes, update the context (and optionally store extra data)
  const handleMethodSelect = (methodId) => {
    setActiveMethod(methodId);
    setPaymentMethod(methodId);
    // If switching away from COD, update cart context to prepaid
    if (methodId !== "cod" && codSelected) {
      toggleCOD(false);
    }
    if (methodId === "cod" && !codSelected) {
      toggleCOD(true);
    }
    setPaymentError("");
  };

  // Handlers for each payment method's submission
  const handleCardSubmit = async (cardData) => {
    setIsProcessing(true);
    // Simulate API call to process card payment
    setTimeout(() => {
      setIsProcessing(false);
      // In a real app, you'd send to backend and get a token
      // For now, we just assume success
      onNext();
    }, 1500);
  };

  const handleUPISubmit = async (upiId) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onNext();
    }, 1500);
  };

  const handleWalletSelect = async (wallet) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onNext();
    }, 1500);
  };

  const handleCODSelect = () => {
    // For COD, no extra data needed; just proceed
    onNext();
  };

  // Check if the current method is ready to proceed
  const isReadyToProceed = () => {
    if (activeMethod === "cod") return true;
    // For other methods, we rely on the form's internal validation and submission.
    // We'll just let the form's button call onNext after success.
    // So we don't need a separate "Continue" button.
    return false; // will be handled by each form's own button
  };

  return (
    <div>
      <h2
        className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        Payment Method
      </h2>

      <PaymentMethodTabs
        activeMethod={activeMethod}
        onSelect={handleMethodSelect}
      />

      <div className="mt-6">
        {activeMethod === "card" && (
          <CardForm onSubmit={handleCardSubmit} isLoading={isProcessing} />
        )}
        {activeMethod === "upi" && (
          <UPIForm onSubmit={handleUPISubmit} isLoading={isProcessing} />
        )}
        {activeMethod === "wallet" && (
          <WalletList onSelect={handleWalletSelect} isLoading={isProcessing} />
        )}
        {activeMethod === "netbanking" && (
          <div
            className={`p-4 text-center ${isDark ? "text-gray-300" : "text-gray-600"}`}
          >
            Net banking options coming soon.
          </div>
        )}
        {activeMethod === "cod" && (
          <CODOption isSelected={true} onSelect={handleCODSelect} fee={0} />
        )}
      </div>

      {paymentError && (
        <p className="text-red-500 text-sm mt-4">{paymentError}</p>
      )}

      <div className="flex gap-4 mt-6">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          Back
        </button>
        {/* For methods that have their own submit button, we don't need a separate next button */}
        {activeMethod !== "card" &&
          activeMethod !== "upi" &&
          activeMethod !== "wallet" && (
            <button
              onClick={() => {
                if (activeMethod === "cod") handleCODSelect();
                else if (activeMethod === "netbanking")
                  setPaymentError("Net banking not yet supported");
                else onNext(); // fallback
              }}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Continue to Review
            </button>
          )}
      </div>
    </div>
  );
};

export default PaymentStep;
