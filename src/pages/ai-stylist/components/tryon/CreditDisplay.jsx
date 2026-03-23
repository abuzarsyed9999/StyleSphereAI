// src/pages/ai-stylist/components/tryon/CreditDisplay.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Zap,
  Sparkles,
  Crown,
  Award,
  TrendingUp,
  Gift,
  Clock,
  Check,
  X,
  CreditCard,
  ShoppingBag,
  Star,
  Gem,
  Zap as ZapIcon,
} from "lucide-react";

const CreditDisplay = ({
  credits = 10,
  totalCredits = 20,
  onBuyCredits,
  onUseCredit,
  showUpsell = true,
  size = "md",
  variant = "default", // default, compact, premium
}) => {
  const { isDark } = useTheme();
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const creditPercentage = (credits / totalCredits) * 100;

  const plans = [
    {
      id: "starter",
      name: "Starter Pack",
      credits: 10,
      price: 99,
      originalPrice: 199,
      popular: false,
      features: ["10 try-on credits", "Basic filters", "24h validity"],
    },
    {
      id: "popular",
      name: "Popular Pack",
      credits: 30,
      price: 249,
      originalPrice: 499,
      popular: true,
      features: [
        "30 try-on credits",
        "All filters",
        "AI recommendations",
        "7 days validity",
      ],
    },
    {
      id: "premium",
      name: "Premium Pack",
      credits: 100,
      price: 699,
      originalPrice: 1499,
      popular: false,
      features: [
        "100 try-on credits",
        "Priority processing",
        "HD downloads",
        "30 days validity",
        "Save outfits",
      ],
    },
  ];

  const sizeClasses = {
    sm: {
      container: "p-3",
      icon: 16,
      text: "text-xs",
      number: "text-lg",
    },
    md: {
      container: "p-4",
      icon: 18,
      text: "text-sm",
      number: "text-xl",
    },
    lg: {
      container: "p-5",
      icon: 20,
      text: "text-base",
      number: "text-2xl",
    },
  };

  if (variant === "compact") {
    return (
      <div
        className={`flex items-center gap-2 ${sizeClasses[size].container} rounded-lg ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow`}
      >
        <div className="relative">
          <Zap size={sizeClasses[size].icon} className="text-orange-500" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        </div>
        <div className="flex-1">
          <p className={`${sizeClasses[size].text} font-medium`}>
            {credits} credits left
          </p>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mt-1">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${creditPercentage}%` }}
              className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
            />
          </div>
        </div>
        <button
          onClick={onBuyCredits}
          className="px-2 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-[10px] rounded hover:from-orange-600 hover:to-pink-600 transition-all"
        >
          Buy
        </button>
      </div>
    );
  }

  if (variant === "premium") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-xl p-4`}
      >
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
              <Crown size={18} className="text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Premium Member</p>
              <p className="text-lg font-bold">{credits} credits</p>
            </div>
          </div>

          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500">Usage this month</span>
              <span className="font-medium">
                {credits}/{totalCredits}
              </span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${creditPercentage}%` }}
                className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onBuyCredits}
              className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
            >
              Buy More
            </button>
            <button className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
              History
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500 rounded-full blur-md opacity-50" />
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                <Zap size={18} className="text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold">Try-On Credits</h3>
              <p className="text-xs text-gray-500">
                Use credits for virtual try-on
              </p>
            </div>
          </div>
        </div>

        {/* Credit Display */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Available Credits</span>
            <span className="text-2xl font-bold text-orange-500">
              {credits}
            </span>
          </div>

          <div className="space-y-1 mb-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500">Used this month</span>
              <span className="font-medium">
                {totalCredits - credits}/{totalCredits}
              </span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${creditPercentage}%` }}
                className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
              />
            </div>
          </div>

          {/* Features */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-xs">
              <Check size={12} className="text-green-500" />
              <span>1 credit per try-on</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Check size={12} className="text-green-500" />
              <span>Credits never expire</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Check size={12} className="text-green-500" />
              <span>Save your favorite looks</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={onUseCredit}
              disabled={credits === 0}
              className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-xs font-medium hover:bg-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Use 1 Credit
            </button>
            <button
              onClick={() => setShowBuyModal(true)}
              className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
            >
              Buy Credits
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-gray-50 dark:bg-gray-700 text-center">
          <p className="text-[10px] text-gray-500">
            Get more credits for unlimited try-ons
          </p>
        </div>
      </div>

      {/* Buy Credits Modal */}
      <AnimatePresence>
        {showBuyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setShowBuyModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className={`max-w-2xl w-full rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} p-6`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Buy Credits</h3>
                <button
                  onClick={() => setShowBuyModal(false)}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              <p className="text-sm text-gray-500 mb-6">
                Choose a plan that works for you. All credits never expire.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {plans.map((plan) => (
                  <motion.div
                    key={plan.id}
                    whileHover={{ y: -4 }}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedPlan === plan.id
                        ? "border-orange-500"
                        : "border-gray-200 dark:border-gray-700 hover:border-orange-300"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-[10px] rounded-full">
                        Most Popular
                      </div>
                    )}

                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                        {plan.id === "starter" && (
                          <ZapIcon size={18} className="text-white" />
                        )}
                        {plan.id === "popular" && (
                          <TrendingUp size={18} className="text-white" />
                        )}
                        {plan.id === "premium" && (
                          <Crown size={18} className="text-white" />
                        )}
                      </div>

                      <h4 className="text-lg font-bold mb-1">{plan.name}</h4>
                      <p className="text-2xl font-bold text-orange-500 mb-2">
                        ₹{plan.price}
                        <span className="text-xs text-gray-400 line-through ml-1">
                          ₹{plan.originalPrice}
                        </span>
                      </p>
                      <p className="text-sm mb-3">{plan.credits} credits</p>

                      <div className="space-y-1 text-left">
                        {plan.features.map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-1 text-xs"
                          >
                            <Check size={10} className="text-green-500" />
                            <span className="text-gray-600 dark:text-gray-400">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onBuyCredits?.(selectedPlan);
                    setShowBuyModal(false);
                  }}
                  disabled={!selectedPlan}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50"
                >
                  Continue to Payment
                </button>
                <button
                  onClick={() => setShowBuyModal(false)}
                  className="px-6 py-3 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CreditDisplay;
