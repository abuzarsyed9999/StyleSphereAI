// src/pages/ai-stylist/components/outfit/ItemCard.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  ShoppingBag,
  Eye,
  Star,
  Truck,
  Shield,
  RefreshCw,
  Check,
  Plus,
  Minus,
} from "lucide-react";

const ItemCard = ({
  item,
  onSelect,
  onLike,
  onAddToCart,
  onQuickView,
  isLiked = false,
  isInCart = false,
  showActions = true,
  size = "md", // sm, md, lg
  variant = "default", // default, compact, detailed
}) => {
  const { isDark } = useTheme();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [imageError, setImageError] = useState(false);

  if (!item) return null;

  const {
    id,
    name,
    brand,
    price,
    originalPrice,
    discount,
    rating,
    reviews,
    image,
    images,
    sizes = [],
    colors = [],
    inStock = true,
    freeShipping,
    verified,
    returnPolicy,
    description,
    specifications,
  } = item;

  const discountPercentage =
    discount ||
    (originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0);

  const sizeClasses = {
    sm: {
      container: "p-2",
      image: "h-24",
      title: "text-xs",
      price: "text-sm",
    },
    md: {
      container: "p-3",
      image: "h-32",
      title: "text-sm",
      price: "text-base",
    },
    lg: {
      container: "p-4",
      image: "h-40",
      title: "text-base",
      price: "text-lg",
    },
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`relative rounded-xl overflow-hidden ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700`}
    >
      {/* Image */}
      <div
        className={`relative ${sizeClasses[size].image} bg-gray-100 dark:bg-gray-700 overflow-hidden`}
      >
        <img
          src={imageError ? "/placeholder-image.jpg" : image || images?.[0]}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={() => setImageError(true)}
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {!inStock && (
            <span className="px-2 py-0.5 bg-gray-500 text-white text-[8px] rounded">
              Out of Stock
            </span>
          )}
          {verified && (
            <span className="px-2 py-0.5 bg-blue-500 text-white text-[8px] rounded flex items-center gap-0.5">
              <Shield size={8} />
              Verified
            </span>
          )}
          {freeShipping && (
            <span className="px-2 py-0.5 bg-green-500 text-white text-[8px] rounded flex items-center gap-0.5">
              <Truck size={8} />
              Free Shipping
            </span>
          )}
        </div>

        {/* Discount */}
        {discountPercentage > 0 && (
          <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-red-500 text-white text-[8px] font-bold rounded">
            {discountPercentage}% OFF
          </div>
        )}

        {/* Like button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onLike?.(id);
          }}
          className={`absolute bottom-2 right-2 p-1.5 rounded-full ${
            isLiked
              ? "bg-red-500 text-white"
              : "bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-red-500 hover:text-white"
          } backdrop-blur-sm transition-all`}
        >
          <Heart size={14} className={isLiked ? "fill-white" : ""} />
        </button>
      </div>

      {/* Content */}
      <div className={sizeClasses[size].container}>
        {/* Title & Brand */}
        <div className="mb-2">
          <h3
            className={`${sizeClasses[size].title} font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {name}
          </h3>
          <p className="text-[10px] text-gray-500">{brand}</p>
        </div>

        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={10}
                  className={
                    i < Math.floor(rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="text-[10px] text-gray-500">({reviews})</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-1 mb-3">
          <span
            className={`${sizeClasses[size].price} font-bold text-orange-500`}
          >
            ₹{price?.toLocaleString("en-IN")}
          </span>
          {originalPrice && (
            <>
              <span className="text-[10px] text-gray-400 line-through">
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-[8px] px-1 py-0.5 bg-green-500 text-white rounded">
                {discountPercentage}% off
              </span>
            </>
          )}
        </div>

        {/* Size Selection */}
        {sizes.length > 0 && (
          <div className="mb-3">
            <p className="text-[10px] font-medium mb-1">Size</p>
            <div className="flex flex-wrap gap-1">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-2 py-1 text-[8px] border rounded transition-all ${
                    selectedSize === size
                      ? "border-orange-500 bg-orange-500 text-white"
                      : "border-gray-200 dark:border-gray-700 hover:border-orange-500"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity Selector */}
        {inStock && variant === "detailed" && (
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-1 border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Minus size={12} />
            </button>
            <span className="text-xs w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-1 border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Plus size={12} />
            </button>
          </div>
        )}

        {/* Actions */}
        {showActions && inStock && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onAddToCart?.(item, quantity, selectedSize)}
              className="flex-1 py-1.5 bg-orange-500 text-white rounded-lg text-[10px] font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-1"
            >
              <ShoppingBag size={12} />
              {isInCart ? "Added" : "Add to Cart"}
            </button>
            <button
              onClick={() => onQuickView?.(item)}
              className="p-1.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              <Eye size={12} />
            </button>
          </div>
        )}

        {/* Out of stock message */}
        {!inStock && (
          <p className="text-[10px] text-red-500 text-center py-2">
            Out of stock
          </p>
        )}

        {/* Return policy */}
        {returnPolicy && variant === "detailed" && (
          <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
            <p className="text-[8px] text-gray-500 flex items-center gap-1">
              <RefreshCw size={8} />
              {returnPolicy}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ItemCard;
