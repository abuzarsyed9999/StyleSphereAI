// src/pages/ai-stylist/components/tryon/TryOnResult.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  Share2,
  Download,
  ShoppingBag,
  Sparkles,
  Check,
  X,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Star,
  Award,
  TrendingUp,
  MessageCircle,
} from "lucide-react";

const TryOnResult = ({
  originalImage,
  resultImage,
  items = [],
  onSave,
  onShare,
  onDownload,
  onAddToCart,
  onRetry,
  onNewTry,
  isLiked = false,
  onLike,
  showActions = true,
}) => {
  const { isDark } = useTheme();
  const [view, setView] = useState("result"); // original, result, split
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-xl overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-orange-500" />
            <h3 className="text-sm font-semibold">Try-On Result</h3>
          </div>
          <div className="flex items-center gap-2">
            {/* View Toggle */}
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setView("original")}
                className={`px-2 py-1 text-xs rounded transition-all ${
                  view === "original"
                    ? "bg-white dark:bg-gray-800 shadow"
                    : "hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                Original
              </button>
              <button
                onClick={() => setView("result")}
                className={`px-2 py-1 text-xs rounded transition-all ${
                  view === "result"
                    ? "bg-white dark:bg-gray-800 shadow"
                    : "hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                Result
              </button>
              <button
                onClick={() => setView("split")}
                className={`px-2 py-1 text-xs rounded transition-all ${
                  view === "split"
                    ? "bg-white dark:bg-gray-800 shadow"
                    : "hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                Split
              </button>
            </div>

            {/* Fullscreen Toggle */}
            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Image Display */}
      <div className="relative bg-gray-100 dark:bg-gray-900 overflow-hidden">
        <div
          className="relative aspect-square"
          style={{
            transform: `scale(${zoom}) rotate(${rotation}deg)`,
            transition: "transform 0.3s ease",
          }}
        >
          {view === "original" && (
            <img
              src={originalImage}
              alt="Original"
              className="w-full h-full object-contain"
            />
          )}

          {view === "result" && (
            <img
              src={resultImage}
              alt="Try-on result"
              className="w-full h-full object-contain"
            />
          )}

          {view === "split" && (
            <div className="flex h-full">
              <div className="w-1/2 overflow-hidden">
                <img
                  src={originalImage}
                  alt="Original"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-1/2 overflow-hidden border-l-2 border-white">
                <img
                  src={resultImage}
                  alt="Result"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>

        {/* Zoom Controls */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <button
            onClick={() => setZoom((prev) => Math.max(prev - 0.1, 0.5))}
            className="p-2 bg-white/80 dark:bg-gray-800/80 rounded-lg hover:bg-white dark:hover:bg-gray-700 backdrop-blur-sm transition-all"
          >
            <ZoomOut size={16} />
          </button>
          <span className="px-2 py-1 bg-white/80 dark:bg-gray-800/80 rounded-lg text-xs backdrop-blur-sm">
            {(zoom * 100).toFixed(0)}%
          </span>
          <button
            onClick={() => setZoom((prev) => Math.min(prev + 0.1, 2))}
            className="p-2 bg-white/80 dark:bg-gray-800/80 rounded-lg hover:bg-white dark:hover:bg-gray-700 backdrop-blur-sm transition-all"
          >
            <ZoomIn size={16} />
          </button>
          <button
            onClick={() => setRotation((prev) => (prev + 90) % 360)}
            className="p-2 bg-white/80 dark:bg-gray-800/80 rounded-lg hover:bg-white dark:hover:bg-gray-700 backdrop-blur-sm transition-all"
          >
            <RotateCw size={16} />
          </button>
        </div>

        {/* AI Confidence Badge */}
        <div className="absolute top-4 left-4 px-2 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs rounded-lg flex items-center gap-1">
          <Sparkles size={12} />
          <span>AI Generated</span>
        </div>
      </div>

      {/* Items Used */}
      {items.length > 0 && (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <p className="text-xs font-medium mb-2">Items in this look:</p>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {items.map((item) => (
              <div key={item.id} className="flex-shrink-0 w-20 text-center">
                <div className="w-20 h-20 rounded-lg overflow-hidden mb-1">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[8px] truncate">{item.name}</p>
                <p className="text-[8px] font-bold text-orange-500">
                  ₹{item.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      {showActions && (
        <div className="p-4 space-y-3">
          {/* Primary Actions */}
          <div className="flex gap-2">
            <button
              onClick={onAddToCart}
              className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag size={16} />
              Add to Cart
            </button>
            <button
              onClick={onLike}
              className={`px-4 py-2 rounded-lg border transition-all ${
                isLiked
                  ? "bg-red-500 border-red-500 text-white"
                  : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              <Heart size={16} className={isLiked ? "fill-white" : ""} />
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="flex gap-2">
            <button
              onClick={onShare}
              className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-2"
            >
              <Share2 size={14} />
              Share
            </button>
            <button
              onClick={onDownload}
              className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-2"
            >
              <Download size={14} />
              Download
            </button>
          </div>

          {/* Try Again Options */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={onRetry}
              className="flex-1 py-2 text-xs text-gray-500 hover:text-orange-500 transition-all flex items-center justify-center gap-1"
            >
              <RotateCw size={12} />
              Try Different Items
            </button>
            <button
              onClick={onNewTry}
              className="flex-1 py-2 text-xs text-gray-500 hover:text-orange-500 transition-all flex items-center justify-center gap-1"
            >
              <X size={12} />
              New Try-On
            </button>
          </div>
        </div>
      )}

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className={`max-w-sm w-full rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} p-6`}
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="text-lg font-bold mb-4">Share Result</h4>

              <div className="space-y-3">
                <button
                  onClick={handleCopyLink}
                  className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-left flex items-center gap-3 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                    <Share2 size={16} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Copy Link</p>
                    <p className="text-xs text-gray-500">
                      Share this result with friends
                    </p>
                  </div>
                  {copied && <Check size={16} className="text-green-500" />}
                </button>

                <button className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-left flex items-center gap-3 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                  <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center">
                    <MessageCircle size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Share on WhatsApp</p>
                    <p className="text-xs text-gray-500">
                      Send to friends and family
                    </p>
                  </div>
                </button>

                <button className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-left flex items-center gap-3 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                  <div className="w-8 h-8 rounded-full bg-[#1DA1F2] flex items-center justify-center">
                    <Twitter size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Share on Twitter</p>
                    <p className="text-xs text-gray-500">
                      Post to your timeline
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => setShowShareModal(false)}
                  className="w-full py-2 mt-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TryOnResult;
