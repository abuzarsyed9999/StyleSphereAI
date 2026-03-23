// src/pages/account/tabs/LoyaltyTab.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { useAccount } from "../context/AccountContext";
import { formatPrice } from "../data/accountData";

const LoyaltyTab = () => {
  const { isDark } = useTheme();
  const { user, loyaltyTiers } = useAccount();

  const currentTier =
    loyaltyTiers.find((t) => user?.loyaltyPoints >= t.pointsRequired) ||
    loyaltyTiers[0];
  const nextTier = loyaltyTiers[loyaltyTiers.indexOf(currentTier) + 1];
  const pointsToNext = nextTier
    ? nextTier.pointsRequired - user?.loyaltyPoints
    : 0;

  return (
    <div
      className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
    >
      <h2
        className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        Loyalty Program
      </h2>

      {/* Current tier card */}
      <div
        className={`p-4 rounded-lg mb-6 ${isDark ? "bg-gray-700" : "bg-green-50"}`}
      >
        <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Your Tier
        </p>
        <p
          className={`text-2xl font-bold ${isDark ? "text-white" : "text-green-800"}`}
        >
          {currentTier?.name}
        </p>
        <p
          className={`text-sm mt-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}
        >
          {user?.loyaltyPoints} points earned
        </p>
      </div>

      {/* Progress to next tier */}
      {nextTier && (
        <div className="mb-6">
          <p
            className={`text-sm mb-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            {pointsToNext} points needed to reach {nextTier.name}
          </p>
          <div className="h-2 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
            <div
              className="h-full bg-green-600 rounded-full"
              style={{
                width: `${(user?.loyaltyPoints / nextTier.pointsRequired) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Tier benefits */}
      <div className="space-y-4">
        <h3
          className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Your Benefits
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {currentTier?.benefits.map((benefit, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-2 text-sm ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              <span className="text-green-600">✓</span>
              {benefit}
            </div>
          ))}
        </div>
      </div>

      {/* Next tier benefits preview */}
      {nextTier && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <h3
            className={`font-semibold mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}
          >
            Unlock at {nextTier.name}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {nextTier.benefits.map((benefit, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-2 text-sm opacity-60 ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                <span className="text-green-600">✓</span>
                {benefit}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoyaltyTab;
