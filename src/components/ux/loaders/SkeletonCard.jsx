// src/components/ux/loaders/SkeletonCard.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const SkeletonCard = ({ count = 1, variant = "product" }) => {
  const { isDark } = useTheme();

  const renderCard = () => {
    switch (variant) {
      case "product":
        return (
          <div
            className={`rounded-lg overflow-hidden ${isDark ? "bg-gray-800" : "bg-gray-100"} animate-pulse`}
          >
            <div className="aspect-square bg-gray-300 dark:bg-gray-700" />
            <div className="p-4 space-y-2">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
              <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
              <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mt-2" />
            </div>
          </div>
        );
      case "text":
        return (
          <div className="space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full" />
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6" />
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-4/6" />
          </div>
        );
      case "order":
        return (
          <div
            className={`p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-100"} animate-pulse`}
          >
            <div className="flex justify-between">
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/3" />
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/4" />
            </div>
            <div className="mt-2 h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i}>{renderCard()}</div>
      ))}
    </>
  );
};

export default SkeletonCard;
