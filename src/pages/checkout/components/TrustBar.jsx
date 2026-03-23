// src/pages/checkout/components/TrustBar.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { TRUST_BADGES } from "../data/checkoutData";

const TrustBar = ({ orientation = "horizontal" }) => {
  const { isDark } = useTheme();

  const orientationClass =
    orientation === "horizontal"
      ? "flex flex-row flex-wrap justify-center gap-4 md:gap-6"
      : "flex flex-col gap-3";

  return (
    <div className={`${orientationClass} py-4`}>
      {TRUST_BADGES.map((badge) => (
        <div key={badge.id} className="flex items-center gap-2 text-xs">
          <span className="text-lg">{badge.icon}</span>
          <div>
            <p
              className={`font-medium ${isDark ? "text-gray-200" : "text-gray-700"}`}
            >
              {badge.title}
            </p>
            <p
              className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              {badge.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrustBar;
