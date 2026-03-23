// src/pages/ai-stylist/components/social/LikeButton.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  HeartHandshake,
  Sparkles,
  Users,
  ThumbsUp,
  Star,
  Award,
  TrendingUp,
  Check,
  X,
} from "lucide-react";

const LikeButton = ({
  count = 0,
  isLiked = false,
  onLike,
  onUnlike,
  size = "md",
  variant = "default", // default, heart, reaction, minimal
  showCount = true,
  disabled = false,
}) => {
  const { isDark } = useTheme();
  const [liked, setLiked] = useState(isLiked);
  const [likeCount, setLikeCount] = useState(count);
  const [showReactions, setShowReactions] = useState(false);
  const [selectedReaction, setSelectedReaction] = useState(null);

  const sizeClasses = {
    sm: {
      button: "px-2 py-1 text-xs",
      icon: 14,
      text: "text-xs",
    },
    md: {
      button: "px-3 py-1.5 text-sm",
      icon: 16,
      text: "text-sm",
    },
    lg: {
      button: "px-4 py-2 text-base",
      icon: 18,
      text: "text-base",
    },
  };

  const reactions = [
    { id: "like", icon: ThumbsUp, label: "Like", color: "#3b82f6" },
    { id: "love", icon: Heart, label: "Love", color: "#ef4444" },
    { id: "insightful", icon: Sparkles, label: "Insightful", color: "#8b5cf6" },
    { id: "support", icon: HeartHandshake, label: "Support", color: "#10b981" },
    { id: "trending", icon: TrendingUp, label: "Trending", color: "#f97316" },
  ];

  const handleLike = () => {
    if (disabled) return;

    if (liked) {
      setLiked(false);
      setLikeCount((prev) => prev - 1);
      onUnlike?.();
    } else {
      setLiked(true);
      setLikeCount((prev) => prev + 1);
      onLike?.();
    }
  };

  const handleReaction = (reaction) => {
    setSelectedReaction(reaction.id);
    setLiked(true);
    setLikeCount((prev) => prev + 1);
    onLike?.(reaction.id);
    setShowReactions(false);
  };

  if (variant === "reaction") {
    return (
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onMouseEnter={() => setShowReactions(true)}
          onMouseLeave={() => setShowReactions(false)}
          disabled={disabled}
          className={`
            flex items-center gap-2 rounded-full transition-all
            ${sizeClasses[size].button}
            ${
              liked
                ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white"
                : isDark
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-gray-100 hover:bg-gray-200"
            }
          `}
        >
          {selectedReaction ? (
            <>
              {reactions
                .find((r) => r.id === selectedReaction)
                ?.icon({
                  size: sizeClasses[size].icon,
                  className: "text-white",
                })}
              <span>{likeCount}</span>
            </>
          ) : (
            <>
              <Heart size={sizeClasses[size].icon} />
              {showCount && <span>{likeCount}</span>}
            </>
          )}
        </motion.button>

        {/* Reactions Popup */}
        <AnimatePresence>
          {showReactions && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-full left-0 mb-2 p-2 bg-white dark:bg-gray-800 rounded-full shadow-xl flex gap-1"
              onMouseEnter={() => setShowReactions(true)}
              onMouseLeave={() => setShowReactions(false)}
            >
              {reactions.map((reaction) => {
                const Icon = reaction.icon;
                return (
                  <motion.button
                    key={reaction.id}
                    whileHover={{ scale: 1.2 }}
                    onClick={() => handleReaction(reaction)}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                    title={reaction.label}
                  >
                    <Icon size={18} style={{ color: reaction.color }} />
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (variant === "minimal") {
    return (
      <button
        onClick={handleLike}
        disabled={disabled}
        className={`flex items-center gap-1 transition-all ${
          liked ? "text-red-500" : "text-gray-400 hover:text-red-500"
        }`}
      >
        <Heart
          size={sizeClasses[size].icon}
          className={liked ? "fill-red-500" : ""}
        />
        {showCount && <span className="text-xs">{likeCount}</span>}
      </button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleLike}
      disabled={disabled}
      className={`
        flex items-center gap-2 rounded-lg transition-all
        ${sizeClasses[size].button}
        ${
          liked
            ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white"
            : isDark
              ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
        }
      `}
    >
      <Heart
        size={sizeClasses[size].icon}
        className={liked ? "fill-white" : ""}
      />
      {showCount && <span>{likeCount}</span>}
      <span className="hidden sm:inline">{liked ? "Liked" : "Like"}</span>
    </motion.button>
  );
};

export default LikeButton;
