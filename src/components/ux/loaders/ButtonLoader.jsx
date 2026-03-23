// src/components/ux/loaders/ButtonLoader.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const ButtonLoader = ({ size = "md", fullWidth = false }) => {
  const { isDark } = useTheme();

  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  return (
    <div className={`flex justify-center ${fullWidth ? "w-full" : ""}`}>
      <div
        className={`${sizeClasses[size]} border-2 border-t-transparent rounded-full animate-spin ${
          isDark ? "border-gray-400" : "border-gray-600"
        }`}
      />
    </div>
  );
};

export default ButtonLoader;
