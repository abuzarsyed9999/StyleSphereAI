// src/pages/ai-stylist/components/common/LoadingSkeleton.jsx
import React from "react";
import { useTheme } from "../../../../context/ThemeContext";

const LoadingSkeleton = ({
  type = "card", // card, list, profile, grid, text
  count = 1,
  columns = 3,
  className = "",
}) => {
  const { isDark } = useTheme();

  const baseClass = `animate-pulse ${isDark ? "bg-gray-700" : "bg-gray-200"}`;

  const skeletons = {
    card: (
      <div className={`p-3 rounded-xl ${baseClass}`}>
        <div className="aspect-square rounded-lg mb-2 bg-gray-300 dark:bg-gray-600" />
        <div className="h-3 w-2/3 rounded mb-1 bg-gray-300 dark:bg-gray-600" />
        <div className="h-3 w-1/2 rounded bg-gray-300 dark:bg-gray-600" />
        <div className="mt-2 flex gap-1">
          <div className="h-6 w-16 rounded bg-gray-300 dark:bg-gray-600" />
          <div className="h-6 w-16 rounded bg-gray-300 dark:bg-gray-600" />
        </div>
      </div>
    ),

    list: (
      <div className="flex gap-3 p-3 rounded-lg">
        <div className={`w-16 h-16 rounded ${baseClass}`} />
        <div className="flex-1 space-y-2">
          <div className={`h-4 w-3/4 rounded ${baseClass}`} />
          <div className={`h-3 w-1/2 rounded ${baseClass}`} />
          <div className="flex gap-2">
            <div className={`h-6 w-16 rounded ${baseClass}`} />
            <div className={`h-6 w-16 rounded ${baseClass}`} />
          </div>
        </div>
      </div>
    ),

    profile: (
      <div className="flex flex-col items-center p-4">
        <div className={`w-24 h-24 rounded-full mb-3 ${baseClass}`} />
        <div className={`h-4 w-32 rounded mb-2 ${baseClass}`} />
        <div className={`h-3 w-24 rounded mb-3 ${baseClass}`} />
        <div className="flex gap-2">
          <div className={`h-8 w-20 rounded ${baseClass}`} />
          <div className={`h-8 w-20 rounded ${baseClass}`} />
        </div>
      </div>
    ),

    text: (
      <div className="space-y-2">
        <div className={`h-4 w-full rounded ${baseClass}`} />
        <div className={`h-4 w-5/6 rounded ${baseClass}`} />
        <div className={`h-4 w-4/6 rounded ${baseClass}`} />
      </div>
    ),

    grid: (
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${columns} gap-3`}
      >
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={`p-3 rounded-xl ${baseClass}`}>
            <div className="aspect-square rounded-lg mb-2 bg-gray-300 dark:bg-gray-600" />
            <div className="h-3 w-2/3 rounded mb-1 bg-gray-300 dark:bg-gray-600" />
            <div className="h-3 w-1/2 rounded bg-gray-300 dark:bg-gray-600" />
          </div>
        ))}
      </div>
    ),
  };

  const renderSkeleton = () => {
    if (type === "grid") {
      return skeletons.grid;
    }

    return (
      <>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={
              type === "list"
                ? "border-b border-gray-200 dark:border-gray-700 last:border-0"
                : ""
            }
          >
            {skeletons[type] || skeletons.card}
          </div>
        ))}
      </>
    );
  };

  return (
    <div className={className} role="status" aria-label="Loading content">
      {renderSkeleton()}
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSkeleton;
