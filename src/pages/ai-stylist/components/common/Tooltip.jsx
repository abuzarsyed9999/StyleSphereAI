// src/pages/ai-stylist/components/common/Tooltip.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import { Info } from "lucide-react";

const Tooltip = ({
  content,
  children,
  position = "top", // top, bottom, left, right
  delay = 200,
  showArrow = true,
  maxWidth = "200px",
  className = "",
}) => {
  const { isDark } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);

  const handleMouseEnter = () => {
    const id = setTimeout(() => setIsVisible(true), delay);
    setTimeoutId(id);
  };

  const handleMouseLeave = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    setIsVisible(false);
  };

  const positions = {
    top: {
      container: "bottom-full left-1/2 -translate-x-1/2 mb-2",
      arrow: "top-full left-1/2 -translate-x-1/2 border-t-gray-900",
    },
    bottom: {
      container: "top-full left-1/2 -translate-x-1/2 mt-2",
      arrow: "bottom-full left-1/2 -translate-x-1/2 border-b-gray-900",
    },
    left: {
      container: "right-full top-1/2 -translate-y-1/2 mr-2",
      arrow: "left-full top-1/2 -translate-y-1/2 border-l-gray-900",
    },
    right: {
      container: "left-full top-1/2 -translate-y-1/2 ml-2",
      arrow: "right-full top-1/2 -translate-y-1/2 border-r-gray-900",
    },
  };

  const getArrowStyles = () => {
    const base = "absolute w-0 h-0 border-4 border-transparent";
    const positionStyles = positions[position].arrow;
    return `${base} ${positionStyles}`;
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.1 }}
            className={`absolute z-50 ${positions[position].container} ${className}`}
            style={{ maxWidth }}
          >
            {/* Tooltip Content */}
            <div
              className={`relative rounded-lg px-2 py-1 text-xs ${
                isDark ? "bg-gray-900 text-white" : "bg-gray-900 text-white"
              }`}
            >
              {content}

              {/* Arrow */}
              {showArrow && (
                <div
                  className={getArrowStyles()}
                  style={{
                    borderTopColor: isDark ? "#111827" : "#111827",
                    borderBottomColor: isDark ? "#111827" : "#111827",
                    borderLeftColor: isDark ? "#111827" : "#111827",
                    borderRightColor: isDark ? "#111827" : "#111827",
                  }}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Helper component for Info tooltip
export const InfoTooltip = ({ content, size = 14, className = "" }) => {
  return (
    <Tooltip content={content}>
      <Info
        size={size}
        className={`text-gray-400 cursor-help hover:text-gray-500 ${className}`}
      />
    </Tooltip>
  );
};

export default Tooltip;
