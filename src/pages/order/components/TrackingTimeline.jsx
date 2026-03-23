// src/pages/order/components/TrackingTimeline.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { formatDate } from "../data/orderData";

const TrackingTimeline = ({ events, currentStatus }) => {
  const { isDark } = useTheme();

  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className={`absolute left-5 top-0 bottom-0 w-0.5 ${isDark ? "bg-gray-700" : "bg-gray-200"}`}
      />

      <div className="space-y-6">
        {events.map((event, idx) => {
          const isLast = idx === events.length - 1;
          const isActive = event.status === currentStatus;

          return (
            <div key={idx} className="relative flex gap-4">
              <div className="relative z-10 flex-shrink-0">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isActive
                      ? "bg-green-600 text-white"
                      : isDark
                        ? "bg-gray-700 text-gray-400"
                        : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {isActive ? (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    idx + 1
                  )}
                </div>
              </div>
              <div className="flex-1 pb-4">
                <p
                  className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  {event.status}
                </p>
                <p
                  className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
                >
                  {formatDate(event.date)} · {event.location}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrackingTimeline;
