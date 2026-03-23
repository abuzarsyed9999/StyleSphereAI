// src/pages/ai-stylist/components/outfit/ItemDetails.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  X,
  Heart,
  ShoppingBag,
  Truck,
  Shield,
  RefreshCw,
  Star,
  ChevronLeft,
  ChevronRight,
  Check,
  Plus,
  Minus,
  Share2,
  Bookmark,
  Award,
  TrendingUp,
  Clock,
  Package,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

const ItemDetails = ({
  item,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  onLike,
  onShare,
  onSave,
  isLiked = false,
  isSaved = false,
}) => {
  const { isDark } = useTheme();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [activeTab, setActiveTab] = useState("details"); // details, specs, reviews, shipping
  const [showShareModal, setShowShareModal] = useState(false);
  const [showPinCode, setShowPinCode] = useState("");
  const [deliveryDate, setDeliveryDate] = useState(null);

  if (!item || !isOpen) return null;

  const {
    id,
    name,
    brand,
    price,
    originalPrice,
    discount,
    rating,
    reviews,
    images = [item.image],
    sizes = [],
    colors = [],
    inStock = true,
    freeShipping,
    verified,
    returnPolicy,
    description,
    specifications = [],
    careInstructions = [],
    seller = {},
    shipping = {},
    highlights = [],
    similarItems = [],
  } = item;

  const discountPercentage =
    discount ||
    (originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0);

  const tabs = [
    { id: "details", label: "Details", icon: Package },
    { id: "specs", label: "Specifications", icon: Award },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "shipping", label: "Shipping", icon: Truck },
  ];

  const handleAddToCart = () => {
    onAddToCart?.(item, quantity, selectedSize, selectedColor);
  };

  const checkDelivery = () => {
    // Simulate delivery check
    const days = Math.floor(Math.random() * 5) + 2;
    const date = new Date();
    date.setDate(date.getDate() + days);
    setDeliveryDate(date);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl ${
              isDark ? "bg-gray-800" : "bg-white"
            } shadow-2xl`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 hover:bg-black/30 text-white transition-all"
            >
              <X size={20} />
            </button>

            <div className="grid md:grid-cols-2 gap-6 p-6">
              {/* Left Column - Images */}
              <div>
                {/* Main Image */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-700 mb-4">
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    src={images[currentImageIndex]}
                    alt={name}
                    className="w-full h-full object-cover"
                  />

                  {/* Image Navigation */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={() =>
                          setCurrentImageIndex((prev) =>
                            prev > 0 ? prev - 1 : images.length - 1,
                          )
                        }
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-800/80 flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        onClick={() =>
                          setCurrentImageIndex((prev) =>
                            prev < images.length - 1 ? prev + 1 : 0,
                          )
                        }
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-800/80 flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </>
                  )}

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {verified && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-blue-500 text-white text-xs rounded-lg">
                        <Shield size={14} />
                        <span>Verified</span>
                      </div>
                    )}
                    {freeShipping && (
                      <div className="flex items-center gap-1 px-2 py-1 bg-green-500 text-white text-xs rounded-lg">
                        <Truck size={14} />
                        <span>Free Shipping</span>
                      </div>
                    )}
                  </div>

                  {/* Discount */}
                  {discountPercentage > 0 && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-lg">
                      {discountPercentage}% OFF
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          idx === currentImageIndex
                            ? "border-orange-500"
                            : "border-transparent hover:border-gray-300"
                        }`}
                      >
                        <img
                          src={img}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column - Details */}
              <div className="space-y-4">
                {/* Title & Brand */}
                <div>
                  <h2 className="text-2xl font-bold mb-1">{name}</h2>
                  <p className="text-sm text-gray-500">{brand}</p>
                </div>

                {/* Rating */}
                {rating && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={
                            i < Math.floor(rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {rating} ({reviews} reviews)
                    </span>
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-orange-500">
                    ₹{price?.toLocaleString("en-IN")}
                  </span>
                  {originalPrice && (
                    <>
                      <span className="text-lg text-gray-400 line-through">
                        ₹{originalPrice.toLocaleString("en-IN")}
                      </span>
                      <span className="px-2 py-1 bg-green-500 text-white text-sm rounded-lg">
                        {discountPercentage}% off
                      </span>
                    </>
                  )}
                </div>

                {/* Highlights */}
                {highlights.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full"
                      >
                        ✓ {highlight}
                      </span>
                    ))}
                  </div>
                )}

                {/* Size Selection */}
                {sizes.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Select Size</p>
                    <div className="flex flex-wrap gap-2">
                      {sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 text-sm border-2 rounded-lg transition-all ${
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

                {/* Color Selection */}
                {colors.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Select Color</p>
                    <div className="flex gap-2">
                      {colors.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            selectedColor === color
                              ? "border-orange-500 scale-110"
                              : "border-transparent hover:scale-105"
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div>
                  <p className="text-sm font-medium mb-2">Quantity</p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-lg w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* Delivery Check */}
                <div>
                  <p className="text-sm font-medium mb-2">Check Delivery</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={showPinCode}
                      onChange={(e) => setShowPinCode(e.target.value)}
                      placeholder="Enter PIN code"
                      className="flex-1 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:border-orange-500 focus:outline-none"
                    />
                    <button
                      onClick={checkDelivery}
                      className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm hover:bg-orange-600 transition-all"
                    >
                      Check
                    </button>
                  </div>
                  {deliveryDate && (
                    <p className="text-xs text-green-500 mt-2">
                      Delivery by{" "}
                      {deliveryDate.toLocaleDateString("en-IN", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                      })}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={!inStock}
                    className="flex-1 py-3 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={18} />
                    Add to Cart
                  </button>
                  <button
                    onClick={onBuyNow}
                    disabled={!inStock}
                    className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50"
                  >
                    Buy Now
                  </button>
                </div>

                {/* Secondary Actions */}
                <div className="flex items-center gap-4 pt-2">
                  <button
                    onClick={() => onLike?.(id)}
                    className={`flex items-center gap-1 text-sm transition-all ${
                      isLiked
                        ? "text-red-500"
                        : "text-gray-500 hover:text-red-500"
                    }`}
                  >
                    <Heart
                      size={16}
                      className={isLiked ? "fill-red-500" : ""}
                    />
                    {isLiked ? "Liked" : "Like"}
                  </button>
                  <button
                    onClick={() => onSave?.(id)}
                    className={`flex items-center gap-1 text-sm transition-all ${
                      isSaved
                        ? "text-orange-500"
                        : "text-gray-500 hover:text-orange-500"
                    }`}
                  >
                    <Bookmark
                      size={16}
                      className={isSaved ? "fill-orange-500" : ""}
                    />
                    {isSaved ? "Saved" : "Save"}
                  </button>
                  <button
                    onClick={() => setShowShareModal(true)}
                    className="flex items-center gap-1 text-sm text-gray-500 hover:text-orange-500 transition-all"
                  >
                    <Share2 size={16} />
                    Share
                  </button>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200 dark:border-gray-700">
                  <div className="flex gap-4">
                    {tabs.map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`pb-2 px-1 text-sm font-medium border-b-2 transition-all flex items-center gap-1 ${
                            activeTab === tab.id
                              ? "border-orange-500 text-orange-500"
                              : "border-transparent text-gray-500 hover:text-orange-500"
                          }`}
                        >
                          <Icon size={14} />
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tab Content */}
                <div className="pt-4">
                  {activeTab === "details" && (
                    <div className="space-y-3">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {description}
                      </p>
                      {careInstructions.length > 0 && (
                        <div>
                          <p className="text-sm font-medium mb-2">
                            Care Instructions
                          </p>
                          <ul className="list-disc list-inside text-sm text-gray-500 space-y-1">
                            {careInstructions.map((instruction, idx) => (
                              <li key={idx}>{instruction}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === "specs" && (
                    <div className="space-y-2">
                      {specifications.map((spec, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700"
                        >
                          <span className="text-sm text-gray-500">
                            {spec.label}
                          </span>
                          <span className="text-sm font-medium">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === "reviews" && (
                    <div className="text-center py-8 text-gray-500">
                      <Star size={32} className="mx-auto mb-2 opacity-50" />
                      <p>Reviews coming soon</p>
                    </div>
                  )}

                  {activeTab === "shipping" && (
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Truck size={16} className="text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Free Shipping</p>
                          <p className="text-xs text-gray-500">
                            On orders above ₹499
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <RefreshCw size={16} className="text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Easy Returns</p>
                          <p className="text-xs text-gray-500">
                            {returnPolicy || "30 days return policy"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Shield size={16} className="text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Secure Payment</p>
                          <p className="text-xs text-gray-500">
                            100% secure transactions
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Seller Info */}
                {seller.name && (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm font-medium mb-2">
                      Seller Information
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <Store size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{seller.name}</p>
                        <p className="text-xs text-gray-500">
                          {seller.rating}% positive ratings
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ItemDetails;
