// src/components/ux/loaders/PageLoader.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const PageLoader = () => {
  const { isDark } = useTheme();

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-gray-900 z-50">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-t-transparent border-green-600" />
        <p
          className={`mt-4 text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}
        >
          Loading...
        </p>
      </div>
    </div>
  );
};

export default PageLoader;
