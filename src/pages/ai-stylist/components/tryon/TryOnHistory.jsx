// src/pages/ai-stylist/components/tryon/TryOnHistory.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Clock,
  Heart,
  Share2,
  Download,
  Trash2,
  Eye,
  Calendar,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Check,
  X,
} from "lucide-react";

const TryOnHistory = ({
  history = [],
  onSelect,
  onDelete,
  onSave,
  onShare,
  onDownload,
  onClear,
  showActions = true,
  maxItems = 20,
}) => {
  const { isDark } = useTheme();
  const [selectedItems, setSelectedItems] = useState([]);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const itemsPerPage = 8;
  const totalPages = Math.ceil(history.length / itemsPerPage);
  const paginatedHistory = history.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelection = (id) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectionMode = () => {
    setIsSelectionMode(!isSelectionMode);
    setSelectedItems([]);
  };

  const handleDeleteSelected = () => {
    selectedItems.forEach(id => onDelete?.(id));
    setSelectedItems([]);
    setIsSelectionMode(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  if (history.length === 0) {
    return (
      <div className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg p-8 text-center`}>
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
          <Clock size={24} className="text-white" />
        </div>
        <h3 className="text-lg font-semibold mb-2">No Try-On History</h3>
        <p className="text-sm text-gray-500 mb-4">Start trying on clothes to see your history here</p>
        <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all">
          Start Trying On
        </button>
      </div>
    );
  }

  return (
    <div className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-orange-500" />
            <h3 className="text-sm font-semibold">Try-On History</h3>
            <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full">
              {history.length} items
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isSelectionMode ? (
              <>
                <button
                  onClick={toggleSelectionMode}
                  className="text-xs text-gray-500 hover:text-orange-500"
                >
                  Cancel
                </button>
                {selectedItems.length > 0 && (
                  <button
                    onClick={handleDeleteSelected}
                    className="text-xs text-red-500 hover:text-red-600"
                  >
                    Delete ({selectedItems.length})
                  </button>
                )}
              </>
            ) : (
              <button
                onClick={toggleSelectionMode}
                className="text-xs text-gray-500 hover:text-orange-500"
              >
                Select
              </button>
            )}
          </div>
        </div>
      </div>

      {/* History Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {paginatedHistory.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative group"
            >
              {/* Thumbnail */}
              <div
                onClick={() => !isSelectionMode && onSelect?.(item)}
                className={`aspect-square rounded-lg overflow-hidden cursor-pointer ${
                  isSelectionMode ? 'cursor-default' : ''
                }`}
              >
                <img
                  src={item.resultImage || item.image}
                  alt={item.itemName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Selection Overlay */}
                {isSelectionMode && (
                  <div
                    onClick={() => toggleSelection(item.id)}
                    className="absolute inset-0 bg-black/50 flex items-center justify-center"
                  >
                    <div
                      className={`w-6 h-6 rounded-full border-2 transition-all ${
                        selectedItems.includes(item.id)
                          ? 'bg-orange-500 border-orange-500'
                          : 'border-white'
                      }`}
                    >
                      {selectedItems.includes(item.id) && (
                        <Check size={14} className="text-white m-auto" />
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Item Info */}
              <div className="mt-2">
                <p className="text-xs font-medium truncate">{item.itemName}</p>
                <div className="flex items-center justify-between text-[10px] text-gray-500">
                  <span>{item.brand}</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={8} />
                    {formatDate(item.date)}
                  </span>
                </div>
              </div>

              {/* Hover Actions */}
              {!isSelectionMode && (
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button
                    onClick={() => onSave?.(item.id)}
                    className="p-1 bg-white dark:bg-gray-800 rounded-full hover:bg-orange-500 hover:text-white transition-all"
                    title="Save"
                  >
                    <Heart size={12} />
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(item.id)}
                    className="p-1 bg-white dark:bg-gray-800 rounded-full hover:bg-red-500 hover:text-white transition-all"
                    title="Delete"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-4">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-1 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="text-xs">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setShowDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className={`max-w-sm w-full rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} p-6`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                  <Trash2 size={24} className="text-red-500" />
                </div>
                <h4 className="text-lg font-bold mb-2">Delete Item?</h4>
                <p className="text-sm text-gray-500 mb-4">
                  This action cannot be undone. This item will be permanently removed from your history.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onDelete?.(showDeleteConfirm);
                      setShowDeleteConfirm(null);
                    }}
                    className="flex-1 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-all"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(null)}
                    className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clear All Button */}
      {history.length >= maxItems && (
        <div className="p-4 pt-0">
          <button
            onClick={onClear}
            className="w-full py-2 text-xs text-red-500 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
          >
            Clear All History
          </button>
        </div>
      )}
    </div>
  );
};

export default TryOnHistory;