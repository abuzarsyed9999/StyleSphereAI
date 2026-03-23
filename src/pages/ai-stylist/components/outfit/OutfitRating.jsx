// src/pages/ai-stylist/components/outfit/OutfitRating.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Star,
  ThumbsUp,
  MessageCircle,
  Share2,
  Flag,
  Award,
  TrendingUp,
  Users,
  Calendar,
  CheckCircle,
} from "lucide-react";

const OutfitRating = ({
  outfitId,
  rating,
  totalReviews,
  ratings = [],
  userRating,
  onRate,
  onReview,
  onHelpful,
  showDetails = true,
  size = "md",
}) => {
  const { isDark } = useTheme();
  const [hoverRating, setHoverRating] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewText, setReviewText] = useState("");

  const sizeClasses = {
    sm: {
      star: 14,
      text: "text-xs",
      heading: "text-sm",
    },
    md: {
      star: 16,
      text: "text-sm",
      heading: "text-base",
    },
    lg: {
      star: 18,
      text: "text-base",
      heading: "text-lg",
    },
  };

  const ratingDistribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: ratings.filter((r) => Math.floor(r.rating) === stars).length,
    percentage: ratings.length
      ? (ratings.filter((r) => Math.floor(r.rating) === stars).length /
          ratings.length) *
        100
      : 0,
  }));

  const handleRate = (value) => {
    onRate?.(value);
  };

  const handleSubmitReview = () => {
    onReview?.({ rating: userRating, text: reviewText });
    setShowReviewForm(false);
    setReviewText("");
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg p-4`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className={`${sizeClasses[size].heading} font-semibold`}>
          Ratings & Reviews
        </h3>
        {totalReviews > 0 && (
          <span className="text-xs text-gray-500">{totalReviews} reviews</span>
        )}
      </div>

      {/* Overall Rating */}
      <div className="flex items-center gap-4 mb-4">
        <div className="text-center">
          <div
            className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {rating?.toFixed(1)}
          </div>
          <div className="flex items-center gap-0.5 mt-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={sizeClasses[size].star}
                className={
                  i < Math.floor(rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
          </div>
          <p className="text-[10px] text-gray-500 mt-1">Overall Rating</p>
        </div>

        {/* Rating Distribution */}
        <div className="flex-1 space-y-1">
          {ratingDistribution.map((dist) => (
            <div key={dist.stars} className="flex items-center gap-2">
              <span className="text-[10px] w-6">{dist.stars} ★</span>
              <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${dist.percentage}%` }}
                  className="h-full bg-orange-500 rounded-full"
                />
              </div>
              <span className="text-[10px] text-gray-500 w-8">
                {dist.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* User Rating */}
      {userRating !== undefined && (
        <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-xs font-medium mb-2">Your Rating</p>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleRate(i + 1)}
                  onMouseEnter={() => setHoverRating(i + 1)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition-all hover:scale-110"
                >
                  <Star
                    size={sizeClasses[size].star}
                    className={
                      i < (hoverRating || userRating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                </button>
              ))}
            </div>
            <span className="text-xs text-gray-500">{userRating} out of 5</span>
          </div>
        </div>
      )}

      {/* Write Review Button */}
      {!showReviewForm && (
        <button
          onClick={() => setShowReviewForm(true)}
          className="w-full py-2 mb-4 bg-orange-500 text-white rounded-lg text-xs font-medium hover:bg-orange-600 transition-all"
        >
          Write a Review
        </button>
      )}

      {/* Review Form */}
      {showReviewForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mb-4 space-y-3"
        >
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Share your thoughts about this outfit..."
            rows={3}
            className="w-full p-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSubmitReview}
              className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-xs font-medium hover:bg-orange-600 transition-all"
            >
              Submit Review
            </button>
            <button
              onClick={() => setShowReviewForm(false)}
              className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      {/* Reviews List */}
      {showDetails && ratings.length > 0 && (
        <div className="space-y-3">
          {ratings.slice(0, 3).map((review, idx) => (
            <div
              key={idx}
              className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-xs font-medium">{review.userName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={10}
                          className={
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="text-[8px] px-1 py-0.5 bg-blue-500 text-white rounded-full flex items-center gap-0.5">
                        <CheckCircle size={6} />
                        Verified
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-[8px] text-gray-500">{review.date}</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                {review.comment}
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onHelpful?.(review.id)}
                  className="flex items-center gap-1 text-[8px] text-gray-500 hover:text-orange-500"
                >
                  <ThumbsUp size={10} />
                  Helpful ({review.helpful})
                </button>
                <button className="flex items-center gap-1 text-[8px] text-gray-500 hover:text-orange-500">
                  <MessageCircle size={10} />
                  Reply
                </button>
                <button className="flex items-center gap-1 text-[8px] text-gray-500 hover:text-orange-500">
                  <Flag size={10} />
                  Report
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View All Reviews Link */}
      {ratings.length > 3 && (
        <button className="w-full mt-3 text-xs text-orange-500 hover:underline">
          View all {totalReviews} reviews
        </button>
      )}
    </div>
  );
};

export default OutfitRating;
