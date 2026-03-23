// src/pages/ai-stylist/components/social/RemixButton.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Repeat,
  Sparkles,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Heart,
  Share2,
  Check,
  X,
  Edit,
  Scissors,
  Palette,
  RefreshCw,
  Plus,
  Minus,
  Copy,
  Download,
} from "lucide-react";

const RemixButton = ({
  originalOutfit,
  onRemix,
  onSaveRemix,
  onShare,
  onLike,
  isLiked = false,
  remixCount = 0,
  size = "md",
  showDetails = true,
}) => {
  const { isDark } = useTheme();
  const [showRemixOptions, setShowRemixOptions] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [remixMode, setRemixMode] = useState("select"); // select, customize, preview
  const [customizations, setCustomizations] = useState({
    color: null,
    size: null,
    style: null,
  });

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

  const remixOptions = [
    { id: "color", label: "Change Colors", icon: Palette },
    { id: "swap", label: "Swap Items", icon: RefreshCw },
    { id: "style", label: "Change Style", icon: Edit },
    { id: "modify", label: "Modify Fit", icon: Scissors },
    { id: "duplicate", label: "Duplicate", icon: Copy },
  ];

  const handleRemix = (option) => {
    setShowRemixOptions(false);
    setRemixMode("customize");
    onRemix?.(option);
  };

  return (
    <div className="relative">
      {/* Main Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowRemixOptions(!showRemixOptions)}
        className={`
          flex items-center gap-2 rounded-lg transition-all
          ${sizeClasses[size].button}
          ${
            isDark
              ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
          }
        `}
      >
        <Repeat size={sizeClasses[size].icon} />
        <span>Remix</span>
        {remixCount > 0 && (
          <span className="text-xs px-1.5 py-0.5 bg-orange-500 text-white rounded-full">
            {remixCount}
          </span>
        )}
      </motion.button>

      {/* Remix Options Popup */}
      <AnimatePresence>
        {showRemixOptions && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-10 overflow-hidden"
          >
            <div className="p-3 border-b border-gray-200 dark:border-gray-700">
              <h4 className="text-sm font-medium">Remix this Outfit</h4>
              <p className="text-[10px] text-gray-500">
                Create your own version
              </p>
            </div>

            {/* Original Outfit Preview */}
            {originalOutfit && (
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50">
                <div className="flex items-center gap-2">
                  <img
                    src={originalOutfit.image}
                    alt={originalOutfit.name}
                    className="w-10 h-10 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-medium truncate">
                      {originalOutfit.name}
                    </p>
                    <p className="text-[8px] text-gray-500">
                      by {originalOutfit.creator}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Options */}
            <div className="p-2">
              {remixOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.id}
                    onClick={() => handleRemix(option.id)}
                    className="w-full px-3 py-2 text-left text-xs flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                  >
                    <Icon size={14} className="text-gray-500" />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Stats */}
            {showDetails && (
              <div className="p-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between text-[10px] text-gray-500">
                  <span>{remixCount} remixes</span>
                  <span>{originalOutfit?.remixCount} inspired by</span>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Customization Modal */}
      <AnimatePresence>
        {remixMode === "customize" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setRemixMode("select")}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className={`max-w-md w-full rounded-xl ${
                isDark ? "bg-gray-800" : "bg-white"
              } p-6`}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-bold mb-4">Customize Your Remix</h3>

              {/* Original vs New Preview */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <p className="text-xs font-medium mb-1">Original</p>
                  <img
                    src={originalOutfit?.image}
                    alt="Original"
                    className="w-full aspect-square object-cover rounded-lg"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium mb-1">Your Remix</p>
                  <div className="w-full aspect-square bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-lg flex items-center justify-center">
                    <Sparkles size={24} className="text-orange-500" />
                  </div>
                </div>
              </div>

              {/* Customization Options */}
              <div className="space-y-3 mb-4">
                <div>
                  <label className="text-xs block mb-1">Color Scheme</label>
                  <div className="flex gap-2">
                    {[
                      "#FF0000",
                      "#00FF00",
                      "#0000FF",
                      "#FFFF00",
                      "#FF00FF",
                    ].map((color) => (
                      <button
                        key={color}
                        className="w-8 h-8 rounded-full border-2 border-transparent hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs block mb-1">Style</label>
                  <select className="w-full p-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg">
                    <option>Casual</option>
                    <option>Formal</option>
                    <option>Party</option>
                    <option>Ethnic</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs block mb-1">Fit</label>
                  <div className="flex gap-2">
                    {["Slim", "Regular", "Relaxed"].map((fit) => (
                      <button
                        key={fit}
                        className="flex-1 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg hover:border-orange-500"
                      >
                        {fit}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => onSaveRemix?.()}
                  className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600"
                >
                  Save Remix
                </button>
                <button
                  onClick={() => setRemixMode("select")}
                  className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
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

export default RemixButton;
