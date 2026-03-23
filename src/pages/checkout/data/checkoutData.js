/**
 * Checkout Data – Static content for shipping, payment, trust badges, etc.
 */

// Shipping options (India-centric)
export const SHIPPING_OPTIONS = [
  {
    id: "standard",
    name: "Standard Delivery",
    description: "Get it in 3–5 business days",
    price: 40,
    duration: "3-5 days",
    freeThreshold: 500, // Free shipping if order total >= this
    icon: "🚚",
  },
  {
    id: "express",
    name: "Express Delivery",
    description: "Get it in 1–2 business days",
    price: 80,
    duration: "1-2 days",
    freeThreshold: null,
    icon: "⚡",
  },
  {
    id: "next-day",
    name: "Next Day Delivery",
    description: "Order before 2pm, deliver tomorrow",
    price: 120,
    duration: "Next day",
    freeThreshold: null,
    icon: "🌙",
  },
];

// Payment methods
export const PAYMENT_METHODS = [
  {
    id: "cod",
    name: "Cash on Delivery",
    icon: "💵",
    description: "Pay with cash when your order arrives",
    enabled: true,
  },
  {
    id: "card",
    name: "Credit / Debit Card",
    icon: "💳",
    description: "Visa, Mastercard, RuPay, Amex",
    enabled: true,
  },
  {
    id: "upi",
    name: "UPI",
    icon: "📱",
    description: "Google Pay, PhonePe, Paytm, BHIM",
    enabled: true,
  },
  {
    id: "netbanking",
    name: "Net Banking",
    icon: "🏦",
    description: "All major banks",
    enabled: true,
  },
  {
    id: "wallet",
    name: "Mobile Wallets",
    icon: "👛",
    description: "Paytm, Amazon Pay, Mobikwik",
    enabled: true,
  },
];

// Trust badges (displayed on checkout page)
export const TRUST_BADGES = [
  {
    id: "secure",
    icon: "🔒",
    title: "Secure Payment",
    description: "256-bit SSL encryption",
  },
  {
    id: "returns",
    icon: "🔄",
    title: "30-Day Returns",
    description: "Easy returns & exchanges",
  },
  {
    id: "support",
    icon: "💬",
    title: "24/7 Support",
    description: "Chat or call us anytime",
  },
  {
    id: "cod",
    icon: "💵",
    title: "Cash on Delivery",
    description: "Pay at your doorstep",
  },
];

// Address form fields (for validation and labels)
export const ADDRESS_FIELDS = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    required: true,
    autoComplete: "name",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "10-digit mobile number",
    required: true,
    autoComplete: "tel",
    pattern: "^[6-9]\\d{9}$",
  },
  {
    name: "addressLine1",
    label: "Address Line 1",
    type: "text",
    placeholder: "House number, building, street",
    required: true,
    autoComplete: "address-line1",
  },
  {
    name: "addressLine2",
    label: "Address Line 2 (Optional)",
    type: "text",
    placeholder: "Apartment, suite, unit",
    required: false,
    autoComplete: "address-line2",
  },
  {
    name: "city",
    label: "City",
    type: "text",
    placeholder: "Enter city",
    required: true,
    autoComplete: "address-level2",
  },
  {
    name: "state",
    label: "State",
    type: "text",
    placeholder: "Enter state",
    required: true,
    autoComplete: "address-level1",
  },
  {
    name: "pincode",
    label: "Pincode",
    type: "text",
    placeholder: "6-digit pincode",
    required: true,
    autoComplete: "postal-code",
    pattern: "^\\d{6}$",
  },
];

// Default address (can be used for testing or pre-fill)
export const DEFAULT_ADDRESS = {
  fullName: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
};

// Helper to format address for display
export const formatAddress = (address) => {
  if (!address) return "";
  const { fullName, phone, addressLine1, addressLine2, city, state, pincode } =
    address;
  const parts = [
    fullName,
    phone && `📞 ${phone}`,
    addressLine1,
    addressLine2,
    `${city}${city && state ? ", " : ""}${state}${pincode ? " - " + pincode : ""}`,
  ].filter(Boolean);
  return parts.join("\n");
};
