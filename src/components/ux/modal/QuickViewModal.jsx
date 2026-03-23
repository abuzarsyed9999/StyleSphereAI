// src/components/ux/modal/QuickViewModal.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import { useCart } from "../../../context/CartContext";
import { useWishlist } from "../../../context/WishlistContext";
import { useToast } from "../../../context/ToastContext";
import Modal from "./Modal";
import AddToCartButton from "../../cart/buttons/AddToCartButton";
import WishlistButton from "../../cart/buttons/WishlistButton";

const QuickViewModal = ({ isOpen, onClose, product }) => {
  const { isDark } = useTheme();
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      addToast("Please select a size", "warning");
      return;
    }
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image || product.images?.[0],
      size: selectedSize || "M",
      quantity,
    });
    addToast("Item added to cart", "success");
    onClose();
  };

  const handleWishlist = () => {
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image || product.images?.[0],
      size: selectedSize || "M",
      brand: product.brand,
    });
    addToast(
      wishlisted ? "Removed from wishlist" : "Added to wishlist",
      "info",
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Quick View" showClose>
      <div className="flex flex-col md:flex-row gap-4">
        {/* Image */}
        <div className="md:w-1/2">
          <img
            src={
              product.image || product.images?.[0] || "/placeholder-image.jpg"
            }
            alt={product.name}
            className="w-full rounded-lg object-cover"
          />
        </div>
        {/* Details */}
        <div className="md:w-1/2 space-y-3">
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            {product.brand}
          </p>
          <h3
            className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span
              className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <span
                className={`text-sm line-through ${isDark ? "text-gray-500" : "text-gray-400"}`}
              >
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <p
            className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}
          >
            {product.shortDescription || product.description?.slice(0, 100)}...
          </p>

          {/* Size selector if available */}
          {product.sizes?.length > 0 && (
            <div>
              <p
                className={`text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}
              >
                Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1 rounded border ${
                      selectedSize === sz
                        ? "border-green-600 bg-green-600 text-white"
                        : isDark
                          ? "border-gray-600 text-gray-300 hover:border-gray-500"
                          : "border-gray-300 text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-2">
            <span
              className={`text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}
            >
              Qty:
            </span>
            <div className="flex items-center border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-2 py-1 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                -
              </button>
              <span className="w-8 text-center text-sm">{quantity}</span>
              <button
                onClick={() =>
                  setQuantity(Math.min(product.stock || 10, quantity + 1))
                }
                className="px-2 py-1 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                +
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-2">
            <AddToCartButton onAdd={handleAddToCart} fullWidth size="md" />
            <WishlistButton
              product={product}
              isInWishlist={wishlisted}
              onToggle={handleWishlist}
              size="md"
            />
          </div>

          <Link
            to={`/product/${product.id}`}
            className="block text-center text-sm text-green-600 hover:text-green-700 mt-2"
            onClick={onClose}
          >
            View full details →
          </Link>
        </div>
      </div>
    </Modal>
  );
};

export default QuickViewModal;
