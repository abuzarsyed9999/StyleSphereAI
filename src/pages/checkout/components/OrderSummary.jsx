// src/pages/checkout/components/OrderSummary.jsx
import React, { useMemo } from "react";
import { useCart } from "../../../context/CartContext";
import { useCheckout } from "../context/CheckoutContext";
import { useTheme } from "../../../context/ThemeContext";
import TrustBar from "./TrustBar";

const OrderSummary = () => {
  const { isDark } = useTheme();
  const {
    items,
    subtotal,
    discount,
    total: cartTotal,
    codSelected,
    coupon,
  } = useCart();
  const { shippingMethod } = useCheckout();

  const shippingCost = shippingMethod?.price || 0;

  // Calculate coupon discount if any (simplified – assumes coupon stored in cart)
  const couponDiscount = useMemo(() => {
    if (!coupon) return 0;
    if (coupon.discountType === "percentage") {
      return (
        (cartTotal - discount + shippingCost) * (coupon.discountValue / 100)
      );
    }
    return coupon.discountValue || 0;
  }, [coupon, cartTotal, discount, shippingCost]);

  const finalTotal = cartTotal - discount + shippingCost - couponDiscount;

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price);

  return (
    <div
      className={`rounded-lg p-4 md:p-6 sticky top-24 ${isDark ? "bg-gray-800" : "bg-gray-50"}`}
    >
      <h3
        className={`text-lg font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        Order Summary
      </h3>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className={isDark ? "text-gray-300" : "text-gray-600"}>
            Items ({items.reduce((acc, i) => acc + i.quantity, 0)})
          </span>
          <span
            className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {formatPrice(subtotal)}
          </span>
        </div>

        {!codSelected && discount > 0 && (
          <div className="flex justify-between text-green-600 dark:text-green-400">
            <span>Prepaid Discount (5%)</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span className={isDark ? "text-gray-300" : "text-gray-600"}>
            Shipping
          </span>
          <span
            className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {shippingMethod ? formatPrice(shippingCost) : "—"}
          </span>
        </div>

        {coupon && couponDiscount > 0 && (
          <div className="flex justify-between text-green-600 dark:text-green-400">
            <span>Coupon ({coupon.code})</span>
            <span>-{formatPrice(couponDiscount)}</span>
          </div>
        )}

        <div
          className={`border-t my-2 ${isDark ? "border-gray-700" : "border-gray-200"}`}
        />

        <div className="flex justify-between text-base font-bold pt-2">
          <span className={isDark ? "text-white" : "text-gray-900"}>Total</span>
          <span className={isDark ? "text-white" : "text-gray-900"}>
            {formatPrice(finalTotal)}
          </span>
        </div>

        {!shippingMethod && (
          <p
            className={`text-xs text-center mt-2 ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            Shipping cost will be added after selecting a delivery method.
          </p>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <TrustBar orientation="horizontal" />
      </div>
    </div>
  );
};

export default OrderSummary;
