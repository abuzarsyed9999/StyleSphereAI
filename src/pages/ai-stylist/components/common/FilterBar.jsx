// src/pages/ai-stylist/components/common/FilterBar.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Filter,
  X,
  ChevronDown,
  ChevronUp,
  Sliders,
  Check,
  Search,
  RotateCcw,
} from "lucide-react";

const FilterBar = ({
  filters = [],
  activeFilters = {},
  onFilterChange,
  onClearAll,
  onApply,
  showSearch = true,
  searchPlaceholder = "Search...",
  searchValue = "",
  onSearchChange,
  showCount = true,
  totalResults = 0,
  className = "",
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState({});
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const toggleSection = (sectionId) => {
    setExpanded((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  const handleFilterSelect = (sectionId, optionId) => {
    const current = activeFilters[sectionId] || [];
    const newValue = current.includes(optionId)
      ? current.filter((id) => id !== optionId)
      : [...current, optionId];

    onFilterChange?.(sectionId, newValue);
  };

  const handleRadioSelect = (sectionId, optionId) => {
    onFilterChange?.(sectionId, [optionId]);
  };

  const getActiveCount = () => {
    return Object.values(activeFilters).reduce(
      (acc, val) => acc + (Array.isArray(val) ? val.length : 0),
      0,
    );
  };

  const activeCount = getActiveCount();

  return (
    <>
      {/* Desktop Filter Bar */}
      <div
        className={`hidden md:block rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg ${className}`}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-orange-500" />
              <h3 className="text-sm font-medium">Filters</h3>
              {activeCount > 0 && (
                <span className="text-xs px-1.5 py-0.5 bg-orange-500 text-white rounded-full">
                  {activeCount}
                </span>
              )}
            </div>
            {activeCount > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-gray-500 hover:text-orange-500 flex items-center gap-1"
              >
                <RotateCcw size={12} />
                Clear all
              </button>
            )}
          </div>

          {/* Search */}
          {showSearch && (
            <div className="relative mt-3">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none bg-transparent"
              />
            </div>
          )}
        </div>

        {/* Filter Sections */}
        <div className="p-2 max-h-96 overflow-y-auto">
          {filters.map((section) => {
            const Icon = section.icon;
            const isExpanded = expanded[section.id] !== false;

            return (
              <div
                key={section.id}
                className="border-b border-gray-100 dark:border-gray-700 last:border-0"
              >
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full p-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-all"
                >
                  <div className="flex items-center gap-2">
                    {Icon && <Icon size={14} className="text-gray-500" />}
                    <span className="text-xs font-medium">{section.label}</span>
                    {activeFilters[section.id]?.length > 0 && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-orange-100 dark:bg-orange-900/20 text-orange-600 rounded-full">
                        {activeFilters[section.id].length}
                      </span>
                    )}
                  </div>
                  {isExpanded ? (
                    <ChevronUp size={14} />
                  ) : (
                    <ChevronDown size={14} />
                  )}
                </button>

                {/* Section Options */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-3 px-3 space-y-2">
                        {section.options.map((option) => {
                          const isSelected = activeFilters[
                            section.id
                          ]?.includes(option.id);

                          if (section.type === "radio") {
                            return (
                              <button
                                key={option.id}
                                onClick={() =>
                                  handleRadioSelect(section.id, option.id)
                                }
                                className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all"
                              >
                                <div className="flex items-center gap-2">
                                  {option.icon && <option.icon size={14} />}
                                  <span className="text-xs">
                                    {option.label}
                                  </span>
                                </div>
                                {option.count && (
                                  <span className="text-[10px] text-gray-500">
                                    ({option.count})
                                  </span>
                                )}
                                {isSelected && (
                                  <div className="w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center">
                                    <Check size={10} className="text-white" />
                                  </div>
                                )}
                              </button>
                            );
                          }

                          return (
                            <button
                              key={option.id}
                              onClick={() =>
                                handleFilterSelect(section.id, option.id)
                              }
                              className={`w-full p-2 rounded-lg border transition-all ${
                                isSelected
                                  ? "border-orange-500 bg-orange-500/10"
                                  : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  {option.color ? (
                                    <div
                                      className="w-3 h-3 rounded-full"
                                      style={{ backgroundColor: option.color }}
                                    />
                                  ) : option.icon ? (
                                    <option.icon size={14} />
                                  ) : null}
                                  <span className="text-xs">
                                    {option.label}
                                  </span>
                                </div>
                                {option.count && (
                                  <span className="text-[10px] text-gray-500">
                                    {option.count}
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Footer with Apply Button */}
        {onApply && (
          <div className="p-3 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={onApply}
              className="w-full py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
            >
              Apply Filters
              {showCount && totalResults > 0 && ` (${totalResults} results)`}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Filter Button */}
      <div className="md:hidden">
        <button
          onClick={() => setShowMobileFilters(true)}
          className="fixed bottom-20 right-4 z-40 w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg flex items-center justify-center"
        >
          <Filter size={20} />
          {activeCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[8px] rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </button>

        {/* Mobile Filters Modal */}
        <AnimatePresence>
          {showMobileFilters && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50"
              onClick={() => setShowMobileFilters(false)}
            >
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                className="absolute bottom-0 left-0 right-0 max-h-[80vh] rounded-t-2xl bg-white dark:bg-gray-800 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Filters</h3>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>

                <div className="p-4 overflow-y-auto max-h-[calc(80vh-120px)]">
                  {/* Mobile filter content - simplified version */}
                  <p className="text-sm text-gray-500">Mobile filter view</p>
                </div>

                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="w-full py-2 bg-orange-500 text-white rounded-lg text-sm font-medium"
                  >
                    Apply Filters
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default FilterBar;
