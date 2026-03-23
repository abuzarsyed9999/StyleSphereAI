// src/pages/order/components/TrackingMap.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const TrackingMap = ({ origin, destination, currentLocation }) => {
  const { isDark } = useTheme();

  // Placeholder – in real implementation, integrate Leaflet or Google Maps
  return (
    <div
      className={`rounded-lg overflow-hidden border ${isDark ? "border-gray-700" : "border-gray-200"} bg-gray-100 dark:bg-gray-800`}
      style={{ height: 240 }}
    >
      <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
        <div className="text-center">
          <svg
            className="w-12 h-12 mx-auto mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
            />
          </svg>
          <p className="text-sm">Map view (integration)</p>
          {origin && currentLocation && (
            <p className="text-xs mt-2">
              From: {origin} → To: {currentLocation}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackingMap;
