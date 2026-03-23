// src/pages/ai-stylist/components/outfit/OutfitActions.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  Share2,
  Bookmark,
  Eye,
  ShoppingBag,
  Sparkles,
  Download,
  Copy,
  MessageCircle,
  Twitter,
  Facebook,
  Instagram,
  Link2,
  Check,
  MoreHorizontal,
} from "lucide-react";

const OutfitActions = ({
  outfitId,
  onLike,
  onSave,
  onShare,
  onTryOn,
  onAddToCart,
  onDownload,
  isLiked = false,
  isSaved = false,
  showLabels = true,
  size = "md",
  variant = "default", // default, compact, floating
}) => {
  const { isDark } = useTheme();
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const sizeClasses = {
    sm: {
      button: "p-1.5",
      icon: 14,
      text: "text-[10px]",
    },
    md: {
      button: "p-2",
      icon: 16,
      text: "text-xs",
    },
    lg: {
      button: "p-2.5",
      icon: 18,
      text: "text-sm",
    },
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { id: "copy", label: "Copy Link", icon: Link2, action: handleCopyLink },
    { id: "whatsapp", label: "WhatsApp", icon: Whatsapp, color: "#25D366" },
    { id: "twitter", label: "Twitter", icon: Twitter, color: "#1DA1F2" },
    { id: "facebook", label: "Facebook", icon: Facebook, color: "#4267B2" },
    { id: "instagram", label: "Instagram", icon: Instagram, color: "#E4405F" },
    { id: "message", label: "Message", icon: MessageCircle, color: "#0084FF" },
  ];

  if (variant === "floating") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-20 right-4 z-40 flex flex-col gap-2"
      >
        <button
          onClick={onTryOn}
          className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all"
          title="Virtual Try-On"
        >
          <Eye size={20} />
        </button>
        <button
          onClick={() => onLike?.(outfitId)}
          className={`p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all ${
            isLiked
              ? "bg-red-500 text-white"
              : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
          }`}
          title={isLiked ? "Unlike" : "Like"}
        >
          <Heart size={20} className={isLiked ? "fill-white" : ""} />
        </button>
        <button
          onClick={() => onSave?.(outfitId)}
          className={`p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all ${
            isSaved
              ? "bg-orange-500 text-white"
              : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
          }`}
          title={isSaved ? "Unsave" : "Save"}
        >
          <Bookmark size={20} className={isSaved ? "fill-white" : ""} />
        </button>
        <button
          onClick={() => setShowShareMenu(!showShareMenu)}
          className="p-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all relative"
          title="Share"
        >
          <Share2 size={20} />

          {/* Share Menu */}
          {showShareMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              className="absolute right-full mr-2 bottom-0 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 min-w-[150px]"
            >
              {shareOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    option.action();
                    if (option.id !== "copy") setShowShareMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-xs flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                  style={{ color: option.color }}
                >
                  <option.icon size={14} />
                  {option.label}
                  {option.id === "copy" && copied && (
                    <Check size={12} className="text-green-500 ml-auto" />
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </button>
      </motion.div>
    );
  }

  if (variant === "compact") {
    return (
      <div className="flex items-center gap-1">
        <button
          onClick={() => onLike?.(outfitId)}
          className={`${sizeClasses[size].button} rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all ${
            isLiked ? "text-red-500" : "text-gray-500"
          }`}
        >
          <Heart
            size={sizeClasses[size].icon}
            className={isLiked ? "fill-red-500" : ""}
          />
        </button>
        <button
          onClick={() => onSave?.(outfitId)}
          className={`${sizeClasses[size].button} rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all ${
            isSaved ? "text-orange-500" : "text-gray-500"
          }`}
        >
          <Bookmark
            size={sizeClasses[size].icon}
            className={isSaved ? "fill-orange-500" : ""}
          />
        </button>
        <button
          onClick={onTryOn}
          className={`${sizeClasses[size].button} rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-gray-500`}
        >
          <Eye size={sizeClasses[size].icon} />
        </button>
        <button
          onClick={() => setShowShareMenu(!showShareMenu)}
          className={`${sizeClasses[size].button} rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-gray-500 relative`}
        >
          <Share2 size={sizeClasses[size].icon} />

          {/* Share Menu */}
          {showShareMenu && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-full left-0 mb-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-1 min-w-[120px]"
            >
              {shareOptions.slice(0, 4).map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    option.action();
                    setShowShareMenu(false);
                  }}
                  className="w-full px-3 py-1.5 text-left text-xs flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <option.icon size={12} />
                  {option.label}
                </button>
              ))}
            </motion.div>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        onClick={() => onLike?.(outfitId)}
        className={`flex items-center gap-1 ${sizeClasses[size].button} rounded-lg border ${
          isDark ? "border-gray-700" : "border-gray-200"
        } hover:bg-gray-100 dark:hover:bg-gray-700 transition-all ${
          isLiked ? "text-red-500" : "text-gray-500"
        }`}
      >
        <Heart
          size={sizeClasses[size].icon}
          className={isLiked ? "fill-red-500" : ""}
        />
        {showLabels && (
          <span className={sizeClasses[size].text}>
            {isLiked ? "Liked" : "Like"}
          </span>
        )}
      </button>

      <button
        onClick={() => onSave?.(outfitId)}
        className={`flex items-center gap-1 ${sizeClasses[size].button} rounded-lg border ${
          isDark ? "border-gray-700" : "border-gray-200"
        } hover:bg-gray-100 dark:hover:bg-gray-700 transition-all ${
          isSaved ? "text-orange-500" : "text-gray-500"
        }`}
      >
        <Bookmark
          size={sizeClasses[size].icon}
          className={isSaved ? "fill-orange-500" : ""}
        />
        {showLabels && (
          <span className={sizeClasses[size].text}>
            {isSaved ? "Saved" : "Save"}
          </span>
        )}
      </button>

      <button
        onClick={onTryOn}
        className={`flex items-center gap-1 ${sizeClasses[size].button} rounded-lg border ${
          isDark ? "border-gray-700" : "border-gray-200"
        } hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-gray-500`}
      >
        <Eye size={sizeClasses[size].icon} />
        {showLabels && <span className={sizeClasses[size].text}>Try On</span>}
      </button>

      <button
        onClick={onAddToCart}
        className={`flex items-center gap-1 ${sizeClasses[size].button} rounded-lg border ${
          isDark ? "border-gray-700" : "border-gray-200"
        } hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all text-gray-500`}
      >
        <ShoppingBag size={sizeClasses[size].icon} />
        {showLabels && (
          <span className={sizeClasses[size].text}>Add to Cart</span>
        )}
      </button>

      <button
        onClick={onDownload}
        className={`${sizeClasses[size].button} rounded-lg border ${
          isDark ? "border-gray-700" : "border-gray-200"
        } hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-gray-500`}
        title="Download"
      >
        <Download size={sizeClasses[size].icon} />
      </button>

      <div className="relative">
        <button
          onClick={() => setShowShareMenu(!showShareMenu)}
          className={`${sizeClasses[size].button} rounded-lg border ${
            isDark ? "border-gray-700" : "border-gray-200"
          } hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-gray-500`}
        >
          <Share2 size={sizeClasses[size].icon} />
        </button>

        {/* Share Menu */}
        {showShareMenu && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 min-w-[200px] z-10"
          >
            {shareOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => {
                  option.action();
                  setShowShareMenu(false);
                }}
                className="w-full px-4 py-2 text-left text-sm flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <option.icon size={16} style={{ color: option.color }} />
                <span>{option.label}</span>
                {option.id === "copy" && copied && (
                  <Check size={14} className="text-green-500 ml-auto" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default OutfitActions;
