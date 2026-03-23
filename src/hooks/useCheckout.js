// features/checkout/hooks/useCheckout.js
import { useCallback, useMemo } from "react";
import { useCheckoutContext } from "../contexts/CheckoutContext";

/**
 * Define the order of checkout steps.
 * This array drives navigation and progress display.
 */
const STEPS = ["bag", "address", "shipping", "payment", "review"];

/**
 * Validation rules for each step.
 * Return true if the step is complete and can be moved forward.
 */
const stepValidators = {
  bag: (cartItems) => cartItems && cartItems.length > 0,
  address: (address) => {
    const { fullName, phone, addressLine1, city, state, pincode } = address;
    return fullName && phone && addressLine1 && city && state && pincode;
  },
  shipping: (shippingMethod) => shippingMethod !== null,
  payment: (paymentMethod) => paymentMethod !== null,
  review: () => true, // Always valid – user can review and submit
};

/**
 * Custom hook that provides checkout step navigation and validation.
 * It consumes CheckoutContext and abstracts the step logic.
 */
export const useCheckout = () => {
  const {
    currentStep,
    shippingAddress,
    shippingMethod,
    paymentMethod,
    coupon,
    setStep,
    updateAddress,
    setShippingMethod,
    setPaymentMethod,
    applyCoupon,
    removeCoupon,
    isLoading,
    error,
    setError,
    clearError,
  } = useCheckoutContext();

  // For bag step, we need cart items – will be passed in from component.
  // This hook does not have direct access to cart, so we'll accept cartItems as an argument
  // in the navigation methods. Alternatively, we could get cart from another context, but
  // to keep this hook decoupled, we'll require the caller to provide cartItems when needed.

  /**
   * Check if a given step is valid based on current state.
   * @param {string} stepName - The step to validate.
   * @param {Array} cartItems - Optional cart items (needed for bag step).
   * @returns {boolean}
   */
  const isStepValid = useCallback(
    (stepName, cartItems = null) => {
      const validator = stepValidators[stepName];
      if (!validator) return false;

      switch (stepName) {
        case "bag":
          return validator(cartItems);
        case "address":
          return validator(shippingAddress);
        case "shipping":
          return validator(shippingMethod);
        case "payment":
          return validator(paymentMethod);
        case "review":
          return true;
        default:
          return false;
      }
    },
    [shippingAddress, shippingMethod, paymentMethod],
  );

  /**
   * Move to the next step if the current step is valid.
   * @param {Array} cartItems - Required for bag step validation.
   */
  const nextStep = useCallback(
    (cartItems = null) => {
      if (!isStepValid(currentStep, cartItems)) {
        setError(`Please complete the ${currentStep} step before proceeding.`);
        return false;
      }
      const currentIndex = STEPS.indexOf(currentStep);
      if (currentIndex < STEPS.length - 1) {
        setStep(STEPS[currentIndex + 1]);
        clearError();
        return true;
      }
      return false;
    },
    [currentStep, isStepValid, setStep, setError, clearError],
  );

  /**
   * Move to the previous step.
   */
  const prevStep = useCallback(() => {
    const currentIndex = STEPS.indexOf(currentStep);
    if (currentIndex > 0) {
      setStep(STEPS[currentIndex - 1]);
      clearError();
      return true;
    }
    return false;
  }, [currentStep, setStep, clearError]);

  /**
   * Jump directly to any step (useful for editing from review).
   * @param {string} stepName
   */
  const goToStep = useCallback(
    (stepName) => {
      if (STEPS.includes(stepName)) {
        setStep(stepName);
        clearError();
        return true;
      }
      return false;
    },
    [setStep, clearError],
  );

  /**
   * Current step index (0‑based) for progress bar.
   */
  const currentStepIndex = useMemo(
    () => STEPS.indexOf(currentStep),
    [currentStep],
  );

  /**
   * Whether the current step is the last one.
   */
  const isLastStep = useMemo(() => currentStep === "review", [currentStep]);

  /**
   * Whether the current step is the first one.
   */
  const isFirstStep = useMemo(() => currentStep === "bag", [currentStep]);

  return {
    // State
    currentStep,
    currentStepIndex,
    steps: STEPS,
    shippingAddress,
    shippingMethod,
    paymentMethod,
    coupon,
    isLoading,
    error,
    isLastStep,
    isFirstStep,

    // Navigation
    nextStep,
    prevStep,
    goToStep,

    // Step validation (for UI hints)
    isStepValid,

    // Actions that modify data
    updateAddress,
    setShippingMethod,
    setPaymentMethod,
    applyCoupon,
    removeCoupon,

    // Utility
    clearError,
  };
};
