// src/pages/ai-stylist/components/outfit/OutfitCarousel.jsx
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Eye,
  Sparkles,
  Star,
  ShoppingBag,
} from "lucide-react";

const OutfitCarousel = ({
  outfits = [],
  title,
  onOutfitClick,
  onLike,
  onQuickView,
  autoPlay = false,
  interval = 3000,
  slidesToShow = 4,
  showArrows = true,
  showDots = true,
}) => {
  const { isDark } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const carouselRef = useRef(null);

  const slidesToShowNum = typeof slidesToShow === "number" ? slidesToShow : 4;
  const totalSlides = Math.ceil(outfits.length / slidesToShowNum);

  // Auto play
  useEffect(() => {
    if (autoPlay && !isHovered) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
      }, interval);
      return () => clearInterval(timer);
    }
  }, [autoPlay, interval, isHovered, totalSlides]);

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  if (!outfits.length) return null;

  return (
    <div className="space-y-4">
      {/* Header */}
      {title && (
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          {showArrows && (
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
                disabled={currentIndex === 0}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={nextSlide}
                className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
                disabled={currentIndex === totalSlides - 1}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Carousel */}
      <div
        ref={carouselRef}
        className="relative overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <motion.div
          className="flex gap-4"
          animate={{ x: `-${currentIndex * 100}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {Array.from({ length: totalSlides }).map((_, slideIndex) => (
            <div
              key={slideIndex}
              className="flex gap-4 min-w-full"
              style={{ width: "100%" }}
            >
              {outfits
                .slice(
                  slideIndex * slidesToShowNum,
                  (slideIndex + 1) * slidesToShowNum,
                )
                .map((outfit) => (
                  <motion.div
                    key={outfit.id}
                    whileHover={{ y: -4 }}
                    onClick={() => onOutfitClick?.(outfit)}
                    className={`flex-1 rounded-xl overflow-hidden cursor-pointer ${
                      isDark ? "bg-gray-800" : "bg-white"
                    } shadow-lg hover:shadow-xl transition-all`}
                  >
                    <div className="relative aspect-[3/4]">
                      <img
                        src={outfit.image || outfit.items?.[0]?.image}
                        alt={outfit.name}
                        className="w-full h-full object-cover"
                      />

                      {/* Hover overlay */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/50 flex items-center justify-center gap-2"
                      >
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickView?.(outfit);
                          }}
                          className="p-2 bg-white rounded-full hover:bg-orange-500 hover:text-white transition-all"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onLike?.(outfit.id);
                          }}
                          className="p-2 bg-white rounded-full hover:bg-red-500 hover:text-white transition-all"
                        >
                          <Heart size={16} />
                        </button>
                      </motion.div>

                      {/* Badges */}
                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {outfit.trending && (
                          <span className="px-1.5 py-0.5 bg-purple-500 text-white text-[8px] rounded">
                            🔥 Trending
                          </span>
                        )}
                      </div>

                      {/* Discount */}
                      {outfit.originalPrice && (
                        <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-red-500 text-white text-[8px] font-bold rounded">
                          {Math.round(
                            ((outfit.originalPrice - outfit.price) /
                              outfit.originalPrice) *
                              100,
                          )}
                          % OFF
                        </div>
                      )}
                    </div>

                    <div className="p-2">
                      <h4 className="text-xs font-semibold truncate">
                        {outfit.name}
                      </h4>
                      <p className="text-[10px] text-gray-500 mb-1">
                        {outfit.brand}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-orange-500">
                          ₹{outfit.price?.toLocaleString("en-IN")}
                        </span>
                        {outfit.rating && (
                          <div className="flex items-center gap-0.5">
                            <Star
                              size={8}
                              className="fill-yellow-400 text-yellow-400"
                            />
                            <span className="text-[8px] text-gray-500">
                              {outfit.rating}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Dots */}
      {showDots && totalSlides > 1 && (
        <div className="flex justify-center gap-1">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentIndex
                  ? "w-6 bg-orange-500"
                  : "w-1.5 bg-gray-300 dark:bg-gray-700"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default OutfitCarousel;
