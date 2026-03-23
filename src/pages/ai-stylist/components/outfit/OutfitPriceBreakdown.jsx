// src/pages/ai-stylist/components/outfit/OutfitPriceBreakdown.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  IndianRupee,
  ShoppingBag,
  Tag,
  Percent,
  Award,
  TrendingDown,
  Shield,
  Truck,
  Gift,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const OutfitPriceBreakdown = ({
  items = [],
  totalPrice,
  originalTotal,
  savings,
  discount,
  tax = 0,
  shipping = 0,
  shippingDiscount = 0,
  couponCode,
  couponDiscount = 0,
  showDetails = true,
  onApplyCoupon,
  onCheckout,
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const calculatedTotal =
    totalPrice ||
    items.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const calculatedOriginal =
    originalTotal ||
    items.reduce(
      (sum, item) =>
        sum + (item.originalPrice || item.price) * (item.quantity || 1),
      0,
    );
  const calculatedSavings = savings || calculatedOriginal - calculatedTotal;
  const calculatedDiscount =
    discount ||
    (calculatedOriginal
      ? Math.round((calculatedSavings / calculatedOriginal) * 100)
      : 0);

  const finalTotal =
    calculatedTotal + tax + shipping - shippingDiscount - couponDiscount;
  const totalSavings = calculatedSavings + shippingDiscount + couponDiscount;

  const handleApplyCoupon = () => {
    onApplyCoupon?.(couponInput);
    setCouponApplied(true);
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <IndianRupee size={16} className="text-orange-500" />
            Price Breakdown
          </h3>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {/* Items List */}
      {expanded && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          className="overflow-hidden"
        >
          <div className="p-4 space-y-3">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div>
                    <p className="text-xs font-medium">{item.name}</p>
                    <p className="text-[10px] text-gray-500">
                      Qty: {item.quantity || 1}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium">
                    ₹{item.price * (item.quantity || 1)}
                  </p>
                  {item.originalPrice && (
                    <p className="text-[10px] text-gray-400 line-through">
                      ₹{item.originalPrice * (item.quantity || 1)}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Price Details */}
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Total MRP</span>
          <span className="font-medium">
            ₹{calculatedOriginal.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 flex items-center gap-1">
            <Tag size={12} className="text-green-500" />
            Discount
          </span>
          <span className="font-medium text-green-500">
            - ₹{calculatedSavings.toLocaleString("en-IN")}
          </span>
        </div>

        {tax > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center gap-1">
              <Shield size={12} className="text-blue-500" />
              Tax
            </span>
            <span className="font-medium">₹{tax.toLocaleString("en-IN")}</span>
          </div>
        )}

        {shipping > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center gap-1">
              <Truck size={12} className="text-purple-500" />
              Shipping
            </span>
            <span className="font-medium">
              ₹{shipping.toLocaleString("en-IN")}
            </span>
          </div>
        )}

        {shippingDiscount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center gap-1">
              <Truck size={12} className="text-green-500" />
              Shipping Discount
            </span>
            <span className="font-medium text-green-500">
              - ₹{shippingDiscount.toLocaleString("en-IN")}
            </span>
          </div>
        )}

        {couponDiscount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center gap-1">
              <Gift size={12} className="text-orange-500" />
              Coupon Discount
            </span>
            <span className="font-medium text-green-500">
              - ₹{couponDiscount.toLocaleString("en-IN")}
            </span>
          </div>
        )}

        {/* Coupon Input */}
        {onApplyCoupon && !couponApplied && (
          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 px-3 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
              />
              <button
                onClick={handleApplyCoupon}
                className="px-4 py-2 bg-orange-500 text-white text-xs rounded-lg hover:bg-orange-600 transition-all"
              >
                Apply
              </button>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="my-3 pt-3 border-t border-gray-200 dark:border-gray-700 border-dashed" />

        {/* Final Total */}
        <div className="flex items-center justify-between">
          <span className="text-base font-semibold">Total</span>
          <div className="text-right">
            <span className="text-xl font-bold text-orange-500">
              ₹{finalTotal.toLocaleString("en-IN")}
            </span>
            {totalSavings > 0 && (
              <p className="text-xs text-green-500 flex items-center gap-1">
                <TrendingDown size={12} />
                You save ₹{totalSavings.toLocaleString("en-IN")}
              </p>
            )}
          </div>
        </div>

        {/* Savings Badge */}
        {totalSavings > 0 && (
          <div className="mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-xs text-green-600 dark:text-green-400 text-center">
              🎉 You saved ₹{totalSavings.toLocaleString("en-IN")} (
              {calculatedDiscount}% off)
            </p>
          </div>
        )}
      </div>

      {/* Checkout Button */}
      {onCheckout && (
        <div className="p-4 pt-0">
          <button
            onClick={onCheckout}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
          >
            <ShoppingBag size={18} />
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default OutfitPriceBreakdown;
