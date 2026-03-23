import React from "react";
import { useCart } from "../../../context/CartContext";
import { useTheme } from "../../../context/ThemeContext";
import CartItem from "../../../components/cart/CartItem";

const BagReviewStep = ({ onNext }) => {
  const { items } = useCart();
  const { isDark } = useTheme();

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className={`text-lg ${isDark ? "text-gray-300" : "text-gray-600"}`}>
          Your cart is empty.
        </p>
        <a
          href="/shop"
          className="mt-4 inline-block text-green-600 hover:text-green-700"
        >
          Continue Shopping
        </a>
      </div>
    );
  }

  return (
    <div>
      <h2
        className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        Review Your Items
      </h2>
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <CartItem key={`${item.id}-${item.size}`} item={item} />
        ))}
      </div>
      <button
        onClick={onNext}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
      >
        Proceed to Address
      </button>
    </div>
  );
};

export default BagReviewStep;
