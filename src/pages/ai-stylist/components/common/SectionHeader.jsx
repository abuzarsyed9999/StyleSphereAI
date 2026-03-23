// src/pages/ai-stylist/components/common/SectionHeader.jsx
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  ChevronRight,
  Sparkles,
  ArrowRight,
  Filter,
  Grid,
  List,
  LayoutGrid,
} from "lucide-react";

const SectionHeader = ({
  title,
  subtitle,
  action,
  onAction,
  actionLabel,
  actionIcon: ActionIcon,
  variant = "default", // default, compact, featured
  align = "left", // left, center, right
  showViewToggle = false,
  viewMode = "grid",
  onViewChange,
  showCount = false,
  count = 0,
  className = "",
}) => {
  const { isDark } = useTheme();

  const variants = {
    default: {
      container: "mb-4",
      title: "text-lg sm:text-xl font-semibold",
      subtitle: "text-sm text-gray-500 mt-1",
    },
    compact: {
      container: "mb-2",
      title: "text-base font-medium",
      subtitle: "text-xs text-gray-500",
    },
    featured: {
      container: "mb-6",
      title:
        "text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent",
      subtitle: "text-sm sm:text-base text-gray-500 mt-2",
    },
  };

  const alignments = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${variants[variant].container} ${alignments[align]} ${className}`}
    >
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Title Section */}
        <div className="flex-1 min-w-[200px]">
          {variant === "featured" && (
            <div className="inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full text-xs text-orange-500 mb-2">
              <Sparkles size={12} />
              <span>Featured</span>
            </div>
          )}
          <h2 className={variants[variant].title}>{title}</h2>
          {subtitle && <p className={variants[variant].subtitle}>{subtitle}</p>}
          {showCount && count > 0 && (
            <p className="text-xs text-gray-500 mt-1">{count} items</p>
          )}
        </div>

        {/* Actions Section */}
        <div className="flex items-center gap-2">
          {/* View Toggle */}
          {showViewToggle && (
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => onViewChange?.("grid")}
                className={`p-1.5 rounded transition-all ${
                  viewMode === "grid"
                    ? "bg-white dark:bg-gray-800 shadow"
                    : "hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => onViewChange?.("list")}
                className={`p-1.5 rounded transition-all ${
                  viewMode === "list"
                    ? "bg-white dark:bg-gray-800 shadow"
                    : "hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                <List size={16} />
              </button>
              <button
                onClick={() => onViewChange?.("compact")}
                className={`p-1.5 rounded transition-all ${
                  viewMode === "compact"
                    ? "bg-white dark:bg-gray-800 shadow"
                    : "hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                <LayoutGrid size={16} />
              </button>
            </div>
          )}

          {/* Primary Action */}
          {action ? (
            action
          ) : actionLabel ? (
            <button
              onClick={onAction}
              className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
            >
              {ActionIcon && <ActionIcon size={14} />}
              {actionLabel}
              <ArrowRight size={14} />
            </button>
          ) : null}
        </div>
      </div>

      {/* Divider for featured variant */}
      {variant === "featured" && (
        <div className="mt-4 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
      )}
    </motion.div>
  );
};

export default SectionHeader;
