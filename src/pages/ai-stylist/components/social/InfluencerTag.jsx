// src/pages/ai-stylist/components/social/InfluencerTag.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  User,
  Check,
  X,
  Award,
  Crown,
  Star,
  Heart,
  Users,
  TrendingUp,
  Instagram,
  Youtube,
  Twitter,
  Link,
  Mail,
  MapPin,
  Calendar,
  ThumbsUp,
  MessageCircle,
  Share2,
  Plus,
  Verified,
  Sparkles,
} from "lucide-react";

const InfluencerTag = ({
  influencer,
  onTag,
  onUntag,
  onFollow,
  onViewProfile,
  isTagged = false,
  isFollowing = false,
  showDetails = true,
  size = "md",
}) => {
  const { isDark } = useTheme();
  const [showProfile, setShowProfile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  if (!influencer) return null;

  const {
    id,
    name,
    username,
    avatar,
    bio,
    followers,
    following,
    posts,
    engagement,
    verified,
    specialty,
    collaborations,
    recentPosts = [],
    socialLinks = {},
    location,
    joinedDate,
  } = influencer;

  const sizeClasses = {
    sm: {
      container: "p-2",
      avatar: "w-8 h-8",
      name: "text-xs",
      stats: "text-[8px]",
    },
    md: {
      container: "p-3",
      avatar: "w-10 h-10",
      name: "text-sm",
      stats: "text-[10px]",
    },
    lg: {
      container: "p-4",
      avatar: "w-12 h-12",
      name: "text-base",
      stats: "text-xs",
    },
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num;
  };

  if (!showDetails) {
    return (
      <div className="relative inline-block">
        <button
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => onViewProfile?.(influencer)}
          className="flex items-center gap-2"
        >
          <img
            src={avatar}
            alt={name}
            className="w-8 h-8 rounded-full object-cover border-2 border-orange-500"
          />
          {verified && (
            <Check
              size={12}
              className="absolute -top-1 -right-1 text-blue-500 bg-white rounded-full"
            />
          )}
        </button>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-full left-0 mb-2 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl whitespace-nowrap"
            >
              <p className="text-xs font-medium">{name}</p>
              <p className="text-[10px] text-gray-500">@{username}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`relative rounded-xl overflow-hidden ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700`}
    >
      {/* Header with Gradient */}
      <div className="h-16 bg-gradient-to-r from-orange-500 to-pink-500 relative">
        {verified && (
          <div className="absolute top-2 right-2 px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-[8px] flex items-center gap-1">
            <Check size={8} />
            Verified
          </div>
        )}
      </div>

      {/* Avatar */}
      <div className="relative px-4 pb-3">
        <div className="absolute -top-8 left-4">
          <img
            src={avatar}
            alt={name}
            className="w-16 h-16 rounded-full object-cover border-4 border-white dark:border-gray-800"
          />
        </div>

        {/* Tag Button */}
        <div className="absolute top-2 right-4">
          <button
            onClick={() => (isTagged ? onUntag?.(id) : onTag?.(id))}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              isTagged
                ? "bg-green-500 text-white hover:bg-green-600"
                : "bg-orange-500 text-white hover:bg-orange-600"
            }`}
          >
            {isTagged ? "Tagged" : "Tag"}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 pt-0">
        {/* Name and Username */}
        <div className="mb-2">
          <h4 className="text-sm font-semibold">{name}</h4>
          <p className="text-xs text-gray-500">@{username}</p>
        </div>

        {/* Bio */}
        {bio && (
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{bio}</p>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-3 text-center">
          <div
            className={`p-2 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <p className="text-xs font-bold">{formatNumber(followers)}</p>
            <p className="text-[8px] text-gray-500">Followers</p>
          </div>
          <div
            className={`p-2 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <p className="text-xs font-bold">{formatNumber(following)}</p>
            <p className="text-[8px] text-gray-500">Following</p>
          </div>
          <div
            className={`p-2 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <p className="text-xs font-bold">{engagement}%</p>
            <p className="text-[8px] text-gray-500">Engagement</p>
          </div>
        </div>

        {/* Specialty Tags */}
        {specialty && (
          <div className="flex flex-wrap gap-1 mb-3">
            {specialty.map((s, idx) => (
              <span
                key={idx}
                className="text-[8px] px-2 py-0.5 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full"
              >
                {s}
              </span>
            ))}
          </div>
        )}

        {/* Recent Posts */}
        {recentPosts.length > 0 && (
          <div className="mb-3">
            <p className="text-[10px] font-medium mb-2">Recent Posts</p>
            <div className="grid grid-cols-3 gap-1">
              {recentPosts.map((post, idx) => (
                <img
                  key={idx}
                  src={post.image}
                  alt=""
                  className="w-full aspect-square object-cover rounded"
                />
              ))}
            </div>
          </div>
        )}

        {/* Location & Joined */}
        <div className="flex items-center justify-between text-[8px] text-gray-500 mb-3">
          {location && (
            <span className="flex items-center gap-1">
              <MapPin size={8} />
              {location}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar size={8} />
            Joined {joinedDate}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => onFollow?.(id)}
            className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
              isFollowing
                ? "border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                : "bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:from-orange-600 hover:to-pink-600"
            }`}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
          <button
            onClick={() => onViewProfile?.(influencer)}
            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            View Profile
          </button>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-2 mt-3">
          {socialLinks.instagram && (
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:text-[#E4405F] transition-all"
            >
              <Instagram size={14} />
            </a>
          )}
          {socialLinks.youtube && (
            <a
              href={socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:text-[#FF0000] transition-all"
            >
              <Youtube size={14} />
            </a>
          )}
          {socialLinks.twitter && (
            <a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:text-[#1DA1F2] transition-all"
            >
              <Twitter size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default InfluencerTag;
