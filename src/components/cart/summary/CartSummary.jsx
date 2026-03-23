// src/components/cart/summary/CartSummary.jsx
import React, { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import PromoCodeInput from "../promo/PromoCodeInput";
import PromoCodeBadge from "../promo/PromoCodeBadge";
import PromoCodeError from "../promo/PromoCodeError";
import ShippingThresholdMsg from "../shipping/ShippingThresholdMsg";
import TrustBadges from "../trust/TrustBadges";
import { useCheckout } from "@/hooks/useCheckout"; // optional, if you have checkout context

const CartSummary = () => {
  const {
    items,
    subtotal,
    discount,
    total,
    codSelected,
    applyCoupon,
    coupon,
    removeCoupon,
  } = useCart();
  const [promoLoading, setPromoLoading] = useState(false);
  const [promoError, setPromoError] = useState("");

  // Shipping threshold (example: free shipping over ₹500)
  const FREE_SHIPPING_THRESHOLD = 500;
  const shippingCost = total < FREE_SHIPPING_THRESHOLD ? 40 : 0; // simple flat rate
  const finalTotal = total + shippingCost;

  // Format prices
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Handle promo code application
  const handleApplyPromo = async (code) => {
    setPromoLoading(true);
    setPromoError("");
    try {
      // Simulate API call – replace with actual validation
      if (code.toUpperCase() === "SAVE10") {
        applyCoupon({ code, discountType: "percentage", discountValue: 10 });
      } else if (code.toUpperCase() === "FLAT50") {
        applyCoupon({ code, discountType: "fixed", discountValue: 50 });
      } else {
        throw new Error("Invalid promo code");
      }
    } catch (err) {
      setPromoError(err.message);
    } finally {
      setPromoLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 md:p-6 sticky top-24">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Order Summary
      </h3>

      {/* Items count */}
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-600 dark:text-gray-400">
          Items ({items.reduce((acc, i) => acc + i.quantity, 0)})
        </span>
        <span className="font-medium text-gray-900 dark:text-white">
          {formatPrice(subtotal)}
        </span>
      </div>

      {/* Discount (prepaid) */}
      {!codSelected && discount > 0 && (
        <div className="flex justify-between text-sm text-green-600 dark:text-green-400 mb-2">
          <span>Prepaid Discount (5%)</span>
          <span>-{formatPrice(discount)}</span>
        </div>
      )}

      {/* Shipping */}
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-600 dark:text-gray-400">Shipping</span>
        <span className="font-medium text-gray-900 dark:text-white">
          {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
        </span>
      </div>

      {/* Coupon section */}
      <div className="my-4">
        {coupon ? (
          <PromoCodeBadge code={coupon.code} onRemove={removeCoupon} />
        ) : (
          <>
            <PromoCodeInput
              onApply={handleApplyPromo}
              isLoading={promoLoading}
            />
            <PromoCodeError message={promoError} />
          </>
        )}
      </div>

      {/* Free shipping progress */}
      {total < FREE_SHIPPING_THRESHOLD && (
        <div className="mb-4">
          <ShippingThresholdMsg
            cartTotal={total}
            freeShippingThreshold={FREE_SHIPPING_THRESHOLD}
          />
        </div>
      )}

      {/* Divider */}
      <div className="border-t border-gray-200 dark:border-gray-700 my-4"></div>

      {/* Total */}
      <div className="flex justify-between text-base font-bold mb-4">
        <span className="text-gray-900 dark:text-white">Total</span>
        <span className="text-gray-900 dark:text-white">
          {formatPrice(finalTotal)}
        </span>
      </div>

      {/* Trust badges */}
      <TrustBadges orientation="vertical" showLabels />

      {/* Checkout button (if not in checkout page already) */}
      <button
        onClick={() => (window.location.href = "/checkout")}
        className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors"
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default CartSummary;
