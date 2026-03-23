import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const CardPreview = ({ cardNumber, cardHolder, expiry, cvv }) => {
  const { isDark } = useTheme();

  // Format card number with spaces every 4 digits
  const formatCardNumber = (num) => {
    const cleaned = num.replace(/\s/g, "");
    const groups = cleaned.match(/.{1,4}/g);
    return groups ? groups.join(" ") : num;
  };

  // Get card brand based on first digits
  const getCardBrand = (num) => {
    const first = num.replace(/\s/g, "").substring(0, 2);
    if (
      first === "51" ||
      first === "52" ||
      first === "53" ||
      first === "54" ||
      first === "55"
    )
      return "Mastercard";
    if (first === "34" || first === "37") return "American Express";
    if (first === "4") return "Visa";
    if (first === "60" || first === "65") return "Discover";
    if (first === "35") return "JCB";
    return "Card";
  };

  const brand = getCardBrand(cardNumber);
  const displayNumber = cardNumber
    ? formatCardNumber(cardNumber)
    : "**** **** **** ****";
  const displayName = cardHolder || "YOUR NAME";
  const displayExpiry = expiry || "MM/YY";
  const displayCvv = cvv || "***";

  return (
    <div
      className={`
        relative w-full max-w-sm rounded-xl p-5 overflow-hidden
        bg-gradient-to-br from-gray-800 to-gray-900 text-white
        shadow-xl transition-all
      `}
    >
      {/* Chip and brand */}
      <div className="flex justify-between items-start mb-8">
        <div className="w-10 h-8 bg-yellow-300 rounded-md" />
        <span className="text-sm font-semibold tracking-wider">{brand}</span>
      </div>

      {/* Card number */}
      <div className="mb-6">
        <p className="text-lg tracking-wider font-mono">{displayNumber}</p>
      </div>

      {/* Cardholder and expiry */}
      <div className="flex justify-between items-center text-sm">
        <div>
          <p className="text-xs uppercase opacity-70">Cardholder</p>
          <p className="font-medium">{displayName}</p>
        </div>
        <div>
          <p className="text-xs uppercase opacity-70">Expires</p>
          <p className="font-medium">{displayExpiry}</p>
        </div>
        <div>
          <p className="text-xs uppercase opacity-70">CVV</p>
          <p className="font-medium">{displayCvv}</p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/10" />
      <div className="absolute -left-8 -top-8 w-24 h-24 rounded-full bg-white/5" />
    </div>
  );
};

export default CardPreview;
