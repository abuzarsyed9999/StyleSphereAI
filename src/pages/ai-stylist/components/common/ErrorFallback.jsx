// src/pages/ai-stylist/components/common/ErrorFallback.jsx
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  AlertTriangle,
  RefreshCw,
  Home,
  ArrowLeft,
  Wifi,
  WifiOff,
  Server,
  AlertCircle,
} from "lucide-react";

const ErrorFallback = ({
  error,
  resetError,
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  variant = "default", // default, network, server, auth
  showDetails = process.env.NODE_ENV === "development",
  onGoHome,
  onGoBack,
  className = "",
}) => {
  const { isDark } = useTheme();

  const variants = {
    default: {
      icon: AlertTriangle,
      color: "text-orange-500",
      bg: "bg-orange-100 dark:bg-orange-900/20",
      title: "Oops! Something went wrong",
    },
    network: {
      icon: WifiOff,
      color: "text-red-500",
      bg: "bg-red-100 dark:bg-red-900/20",
      title: "Network Error",
    },
    server: {
      icon: Server,
      color: "text-purple-500",
      bg: "bg-purple-100 dark:bg-purple-900/20",
      title: "Server Error",
    },
    auth: {
      icon: AlertCircle,
      color: "text-blue-500",
      bg: "bg-blue-100 dark:bg-blue-900/20",
      title: "Authentication Error",
    },
  };

  const currentVariant = variants[variant] || variants.default;
  const Icon = currentVariant.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`min-h-[400px] flex items-center justify-center p-4 ${className}`}
    >
      <div className="max-w-md w-full text-center">
        {/* Error Icon */}
        <div className="relative inline-block mb-6">
          <div
            className={`absolute inset-0 ${currentVariant.bg} rounded-full blur-xl`}
          />
          <div
            className={`relative w-24 h-24 mx-auto ${currentVariant.bg} rounded-full flex items-center justify-center`}
          >
            <Icon size={48} className={currentVariant.color} />
          </div>
        </div>

        {/* Error Title */}
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-sm text-gray-500 mb-6">{message}</p>

        {/* Error Details (Development Only) */}
        {showDetails && error && (
          <div
            className={`mb-6 p-3 rounded-lg text-left overflow-auto max-h-32 ${
              isDark ? "bg-gray-700" : "bg-gray-100"
            }`}
          >
            <p className="text-xs font-mono">
              {error.message || error.toString()}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={resetError}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Try Again
          </button>

          {onGoBack && (
            <button
              onClick={onGoBack}
              className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              Go Back
            </button>
          )}

          {onGoHome && (
            <button
              onClick={onGoHome}
              className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
            >
              <Home size={16} />
              Go Home
            </button>
          )}
        </div>

        {/* Help Text */}
        <p className="mt-6 text-xs text-gray-500">
          If the problem persists, please contact support
        </p>
      </div>
    </motion.div>
  );
};

export default ErrorFallback;
