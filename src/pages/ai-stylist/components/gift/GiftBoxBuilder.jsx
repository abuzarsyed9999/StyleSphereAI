// src/pages/ai-stylist/components/gift/GiftBoxBuilder.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Package,
  Gift,
  Plus,
  Minus,
  X,
  Check,
  ShoppingBag,
  Heart,
  Sparkles,
  Award,
  Crown,
  Tag,
  Percent,
  Truck,
  Shield,
  Calendar,
  Clock,
  Edit,
  Trash2,
  Copy,
  Share2,
} from "lucide-react";

const GiftBoxBuilder = ({
  onSave,
  onShare,
  onCheckout,
  initialItems = [],
  maxItems = 5,
}) => {
  const { isDark } = useTheme();
  const [items, setItems] = useState(initialItems);
  const [boxName, setBoxName] = useState("My Gift Box");
  const [wrapping, setWrapping] = useState("standard"); // standard, premium, luxury
  const [message, setMessage] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const wrappingOptions = [
    { id: "standard", name: "Standard", price: 0, color: "#64748b" },
    { id: "premium", name: "Premium", price: 99, color: "#8b5cf6" },
    { id: "luxury", name: "Luxury", price: 299, color: "#ec4899" },
  ];

  const availableItems = [
    {
      id: 1,
      name: "Chocolate Box",
      price: 499,
      image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=500",
      category: "food",
    },
    {
      id: 2,
      name: "Scented Candle",
      price: 799,
      image:
        "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500",
      category: "home",
    },
    {
      id: 3,
      name: "Photo Frame",
      price: 299,
      image:
        "https://images.unsplash.com/photo-1583160247711-2191776b4b91?w=500",
      category: "decor",
    },
    {
      id: 4,
      name: "Premium Perfume",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500",
      category: "beauty",
    },
  ];

  const addItem = (item) => {
    if (items.length < maxItems) {
      setItems([...items, { ...item, quantity: 1 }]);
    }
  };

  const removeItem = (itemId) => {
    setItems(items.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId, delta) => {
    setItems(
      items.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  };

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const wrappingPrice =
    wrappingOptions.find((w) => w.id === wrapping)?.price || 0;
  const finalTotal = totalPrice + wrappingPrice;

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">Gift Box Builder</h3>
          </div>
          <span className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900/20 text-orange-600 rounded-full">
            {items.length}/{maxItems} items
          </span>
        </div>
      </div>

      {/* Box Name */}
      <div className="p-4">
        <input
          type="text"
          value={boxName}
          onChange={(e) => setBoxName(e.target.value)}
          placeholder="Name your gift box"
          className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
        />
      </div>

      {/* Items Grid */}
      <div className="px-4 space-y-3">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-3 rounded-lg border ${isDark ? "border-gray-700" : "border-gray-200"} relative group`}
          >
            <div className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium">{item.name}</h4>
                <p className="text-xs text-gray-500">₹{item.price}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 border border-gray-200 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-600"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-sm w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 border border-gray-200 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-600"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-100 dark:hover:bg-red-900/20 rounded"
              >
                <X size={14} className="text-red-500" />
              </button>
            </div>
          </motion.div>
        ))}

        {/* Add Item Button */}
        {items.length < maxItems && (
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-500 hover:border-orange-500 hover:text-orange-500 transition-all flex items-center justify-center gap-2"
          >
            <Plus size={16} />
            Add Item to Box
          </button>
        )}
      </div>

      {/* Wrapping Options */}
      <div className="p-4">
        <h4 className="text-xs font-medium mb-2">Gift Wrapping</h4>
        <div className="flex gap-2">
          {wrappingOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setWrapping(option.id)}
              className={`flex-1 p-2 rounded-lg border-2 transition-all ${
                wrapping === option.id
                  ? "border-orange-500 bg-orange-500/10"
                  : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
              }`}
            >
              <p className="text-xs font-medium">{option.name}</p>
              <p className="text-[10px] text-gray-500">
                {option.price === 0 ? "Free" : `+₹${option.price}`}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Price Summary */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="space-y-2 mb-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Wrapping</span>
            <span>+₹{wrappingPrice}</span>
          </div>
          <div className="flex items-center justify-between text-lg font-bold pt-2 border-t border-gray-200 dark:border-gray-700">
            <span>Total</span>
            <span className="text-orange-500">
              ₹{finalTotal.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={onCheckout}
            disabled={items.length === 0}
            className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <ShoppingBag size={16} />
            Checkout
          </button>
          <button
            onClick={onSave}
            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
          >
            <Copy size={16} />
          </button>
          <button
            onClick={onShare}
            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* Add Items Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className={`max-w-md w-full rounded-xl ${
                isDark ? "bg-gray-800" : "bg-white"
              } p-4`}
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="text-lg font-bold mb-4">Add Items</h4>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {availableItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      addItem(item);
                      setShowAddModal(false);
                    }}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-all"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500">₹{item.price}</p>
                    </div>
                    <Plus size={16} className="text-orange-500" />
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-full mt-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GiftBoxBuilder;
