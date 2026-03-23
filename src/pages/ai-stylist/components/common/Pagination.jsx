// src/pages/ai-stylist/components/common/Pagination.jsx
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal,
} from "lucide-react";

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  siblingCount = 1,
  showFirstLast = true,
  showPrevNext = true,
  size = "md",
  className = "",
}) => {
  const { isDark } = useTheme();

  const sizeClasses = {
    sm: {
      button: "w-7 h-7 text-xs",
      icon: 14,
    },
    md: {
      button: "w-8 h-8 text-sm",
      icon: 16,
    },
    lg: {
      button: "w-10 h-10 text-base",
      icon: 18,
    },
  };

  const range = (start, end) => {
    const length = end - start + 1;
    return Array.from({ length }, (_, i) => start + i);
  };

  const getPageNumbers = () => {
    const totalNumbers = siblingCount * 2 + 3;
    const totalBlocks = totalNumbers + 2;

    if (totalPages <= totalBlocks) {
      return range(1, totalPages);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 1;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      const leftRange = range(1, leftItemCount);
      return [...leftRange, "...", totalPages];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      const rightRange = range(totalPages - rightItemCount + 1, totalPages);
      return [1, "...", ...rightRange];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = range(leftSiblingIndex, rightSiblingIndex);
      return [1, "...", ...middleRange, "...", totalPages];
    }
  };

  const pageNumbers = getPageNumbers();

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (totalPages <= 1) return null;

  return (
    <div className={`flex items-center justify-center gap-1 ${className}`}>
      {/* First Page */}
      {showFirstLast && (
        <button
          onClick={() => handlePageChange(1)}
          disabled={currentPage === 1}
          className={`${sizeClasses[size].button} rounded-lg flex items-center justify-center transition-all ${
            currentPage === 1
              ? "opacity-50 cursor-not-allowed"
              : isDark
                ? "hover:bg-gray-700"
                : "hover:bg-gray-100"
          }`}
        >
          <ChevronsLeft size={sizeClasses[size].icon} />
        </button>
      )}

      {/* Previous Page */}
      {showPrevNext && (
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`${sizeClasses[size].button} rounded-lg flex items-center justify-center transition-all ${
            currentPage === 1
              ? "opacity-50 cursor-not-allowed"
              : isDark
                ? "hover:bg-gray-700"
                : "hover:bg-gray-100"
          }`}
        >
          <ChevronLeft size={sizeClasses[size].icon} />
        </button>
      )}

      {/* Page Numbers */}
      {pageNumbers.map((page, index) => {
        if (page === "...") {
          return (
            <span
              key={`dots-${index}`}
              className={`${sizeClasses[size].button} flex items-center justify-center`}
            >
              <MoreHorizontal
                size={sizeClasses[size].icon}
                className="text-gray-400"
              />
            </span>
          );
        }

        return (
          <motion.button
            key={page}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handlePageChange(page)}
            className={`${sizeClasses[size].button} rounded-lg font-medium transition-all ${
              currentPage === page
                ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white"
                : isDark
                  ? "hover:bg-gray-700"
                  : "hover:bg-gray-100"
            }`}
          >
            {page}
          </motion.button>
        );
      })}

      {/* Next Page */}
      {showPrevNext && (
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`${sizeClasses[size].button} rounded-lg flex items-center justify-center transition-all ${
            currentPage === totalPages
              ? "opacity-50 cursor-not-allowed"
              : isDark
                ? "hover:bg-gray-700"
                : "hover:bg-gray-100"
          }`}
        >
          <ChevronRight size={sizeClasses[size].icon} />
        </button>
      )}

      {/* Last Page */}
      {showFirstLast && (
        <button
          onClick={() => handlePageChange(totalPages)}
          disabled={currentPage === totalPages}
          className={`${sizeClasses[size].button} rounded-lg flex items-center justify-center transition-all ${
            currentPage === totalPages
              ? "opacity-50 cursor-not-allowed"
              : isDark
                ? "hover:bg-gray-700"
                : "hover:bg-gray-100"
          }`}
        >
          <ChevronsRight size={sizeClasses[size].icon} />
        </button>
      )}
    </div>
  );
};

export default Pagination;
