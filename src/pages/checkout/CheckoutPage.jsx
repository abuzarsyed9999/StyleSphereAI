// src/pages/checkout/CheckoutPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useCheckout } from "./context/CheckoutContext";
import { useToast } from "../../context/ToastContext";
import CheckoutProgress from "./components/CheckoutProgress";
import CheckoutLayout from "./components/CheckoutLayout";
import OrderSummary from "./components/OrderSummary";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

// Steps components
import BagReviewStep from "./steps/BagReviewStep";
import AddressStep from "./steps/AddressStep";
import ShippingStep from "./steps/ShippingStep";
import PaymentStep from "./steps/PaymentStep";
import ReviewStep from "./steps/ReviewStep";

const steps = [
  { id: "bag", label: "Bag", component: BagReviewStep },
  { id: "address", label: "Address", component: AddressStep },
  { id: "shipping", label: "Shipping", component: ShippingStep },
  { id: "payment", label: "Payment", component: PaymentStep },
  { id: "review", label: "Review", component: ReviewStep },
];

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const { setStep: setContextStep, resetCheckout } = useCheckout();
  const { addToast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);

  const goToNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setContextStep(currentStep + 1);
    }
  };

  const goToPrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setContextStep(currentStep - 1);
    }
  };

  const handlePlaceOrder = async () => {
    try {
      // Simulate order submission
      addToast("Order placed successfully!", "success");
      clearCart();
      resetCheckout();
      navigate("/order-confirmation");
    } catch (error) {
      addToast("Something went wrong. Please try again.", "error");
    }
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <CheckoutLayout
          progress={<CheckoutProgress currentStep={currentStep} />}
          summary={<OrderSummary />}
        >
          <CurrentStepComponent
            onNext={goToNext}
            onBack={goToPrev}
            onPlaceOrder={handlePlaceOrder}
          />
        </CheckoutLayout>
      </div>
      <Footer />
    </>
  );
};

export default CheckoutPage;
