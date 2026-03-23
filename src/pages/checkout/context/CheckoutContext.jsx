import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
  useCallback,
} from "react";

// ----------------------------------------------------------------------
// Initial State
// ----------------------------------------------------------------------
const STORAGE_KEY = "stylesphere_checkout_v1";

const initialState = {
  // Current step (0‑based index)
  currentStep: 0,

  // Shipping address
  shippingAddress: {
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
  },

  // Selected shipping method object (from SHIPPING_OPTIONS)
  shippingMethod: null,

  // Selected payment method id (e.g., 'cod', 'card')
  paymentMethod: null,

  // Additional checkout data (e.g., coupon, gift options)
  extra: {
    coupon: null,
    giftWrap: false,
  },

  // UI states
  isLoading: false,
  error: null,
};

// ----------------------------------------------------------------------
// Actions
// ----------------------------------------------------------------------
const ACTIONS = {
  SET_STEP: "SET_STEP",
  UPDATE_ADDRESS: "UPDATE_ADDRESS",
  SET_SHIPPING_METHOD: "SET_SHIPPING_METHOD",
  SET_PAYMENT_METHOD: "SET_PAYMENT_METHOD",
  SET_COUPON: "SET_COUPON",
  SET_GIFT_WRAP: "SET_GIFT_WRAP",
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  RESET_CHECKOUT: "RESET_CHECKOUT",
  HYDRATE: "HYDRATE",
};

// ----------------------------------------------------------------------
// Reducer
// ----------------------------------------------------------------------
function checkoutReducer(state, action) {
  switch (action.type) {
    case ACTIONS.HYDRATE:
      return { ...state, ...action.payload };

    case ACTIONS.SET_STEP:
      return { ...state, currentStep: action.payload };

    case ACTIONS.UPDATE_ADDRESS:
      return {
        ...state,
        shippingAddress: { ...state.shippingAddress, ...action.payload },
      };

    case ACTIONS.SET_SHIPPING_METHOD:
      return { ...state, shippingMethod: action.payload };

    case ACTIONS.SET_PAYMENT_METHOD:
      return { ...state, paymentMethod: action.payload };

    case ACTIONS.SET_COUPON:
      return {
        ...state,
        extra: { ...state.extra, coupon: action.payload },
      };

    case ACTIONS.SET_GIFT_WRAP:
      return {
        ...state,
        extra: { ...state.extra, giftWrap: action.payload },
      };

    case ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };

    case ACTIONS.RESET_CHECKOUT:
      return { ...initialState };

    default:
      return state;
  }
}

// ----------------------------------------------------------------------
// Context & Provider
// ----------------------------------------------------------------------
const CheckoutContext = createContext(null);

export const CheckoutProvider = ({ children }) => {
  const [state, dispatch] = useReducer(checkoutReducer, initialState, () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Failed to parse checkout state", e);
        }
      }
    }
    return initialState;
  });

  // Persist to localStorage on state changes
  useEffect(() => {
    if (state !== initialState) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  // Action creators (memoised for performance)
  const setStep = useCallback((step) => {
    dispatch({ type: ACTIONS.SET_STEP, payload: step });
  }, []);

  const updateAddress = useCallback((addressData) => {
    dispatch({ type: ACTIONS.UPDATE_ADDRESS, payload: addressData });
  }, []);

  const setShippingMethod = useCallback((method) => {
    dispatch({ type: ACTIONS.SET_SHIPPING_METHOD, payload: method });
  }, []);

  const setPaymentMethod = useCallback((methodId) => {
    dispatch({ type: ACTIONS.SET_PAYMENT_METHOD, payload: methodId });
  }, []);

  const setCoupon = useCallback((coupon) => {
    dispatch({ type: ACTIONS.SET_COUPON, payload: coupon });
  }, []);

  const setGiftWrap = useCallback((enabled) => {
    dispatch({ type: ACTIONS.SET_GIFT_WRAP, payload: enabled });
  }, []);

  const setLoading = useCallback((isLoading) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: isLoading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: ACTIONS.SET_ERROR, payload: error });
  }, []);

  const resetCheckout = useCallback(() => {
    dispatch({ type: ACTIONS.RESET_CHECKOUT });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Helper: check if address is complete (basic validation)
  const isAddressComplete = useCallback(() => {
    const {
      fullName,
      phone,
      addressLine1,
      city,
      state: addrState,
      pincode,
    } = state.shippingAddress;
    return !!(
      fullName &&
      phone &&
      addressLine1 &&
      city &&
      addrState &&
      pincode
    );
  }, [state.shippingAddress]);

  const value = useMemo(
    () => ({
      ...state,
      setStep,
      updateAddress,
      setShippingMethod,
      setPaymentMethod,
      setCoupon,
      setGiftWrap,
      setLoading,
      setError,
      resetCheckout,
      isAddressComplete,
    }),
    [
      state,
      setStep,
      updateAddress,
      setShippingMethod,
      setPaymentMethod,
      setCoupon,
      setGiftWrap,
      setLoading,
      setError,
      resetCheckout,
      isAddressComplete,
    ],
  );

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
};

// ----------------------------------------------------------------------
// Custom Hook
// ----------------------------------------------------------------------
export const useCheckout = () => {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error("useCheckout must be used within a CheckoutProvider");
  }
  return context;
};
