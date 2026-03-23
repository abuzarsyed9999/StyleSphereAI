// src/pages/ai-stylist/components/common/BackButton.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import { ArrowLeft, Home, ChevronLeft } from "lucide-react";

const BackButton = ({
  onClick,
  to,
  label = "Back",
  showIcon = true,
  variant = "default", // default, ghost, solid
  size = "md",
  showHome = false,
  onHomeClick,
  className = "",
}) => {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (to) {
      navigate(to);
    } else {
      navigate(-1);
    }
  };

  const handleHome = () => {
    if (onHomeClick) {
      onHomeClick();
    } else {
      navigate("/");
    }
  };

  const variants = {
    default: {
      button: `border ${isDark ? "border-gray-700 hover:bg-gray-700" : "border-gray-200 hover:bg-gray-100"}`,
    },
    ghost: {
      button: "hover:bg-gray-100 dark:hover:bg-gray-700",
    },
    solid: {
      button:
        "bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:from-orange-600 hover:to-pink-600",
    },
  };

  const sizeClasses = {
    sm: {
      button: "px-2 py-1 text-xs",
      icon: 14,
    },
    md: {
      button: "px-3 py-1.5 text-sm",
      icon: 16,
    },
    lg: {
      button: "px-4 py-2 text-base",
      icon: 18,
    },
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <motion.button
        whileHover={{ x: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className={`flex items-center gap-1 rounded-lg transition-all ${sizeClasses[size].button} ${variants[variant].button}`}
      >
        {showIcon && <ChevronLeft size={sizeClasses[size].icon} />}
        {label}
      </motion.button>

      {showHome && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleHome}
          className={`p-1.5 rounded-lg transition-all ${
            isDark ? "hover:bg-gray-700" : "hover:bg-gray-100"
          }`}
          title="Go to Home"
        >
          <Home size={sizeClasses[size].icon} />
        </motion.button>
      )}
    </div>
  );
};

export default BackButton;
