// src/components/cart/CartItem.jsx
import React, { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useTheme } from "../../context/ThemeContext";
import { Trash2, Heart, Minus, Plus, AlertTriangle } from "lucide-react";

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { isDark } = useTheme();

  const [localQty, setLocalQty] = useState(item.quantity || item.qty || 1);
  const [isRemoving, setIsRemoving] = useState(false);

  // Sync local state if context updates
  useEffect(() => {
    setLocalQty(item.quantity || item.qty || 1);
  }, [item.quantity, item.qty]);

  const handleQtyChange = (newQty) => {
    if (newQty < 1) {
      handleRemove();
      return;
    }
    if (item.stock && newQty > item.stock) return;
    setLocalQty(newQty);
    updateQuantity(item.id, item.variant || {}, newQty);
  };

  const handleRemove = () => {
    setIsRemoving(true);
    setTimeout(() => {
      removeFromCart(item.id, item.variant || {});
      setIsRemoving(false);
    }, 300);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(item);
  };

  const inWishlist = isInWishlist(item.id);

  // --- Dynamic Colors (Matches Navbar) ---
  const D = isDark;
  const bg = D ? "#1a1a1a" : "#f8f7f5";
  const border = D ? "#2d2d2d" : "#e8e6e2";
  const ink = D ? "#f0f0f0" : "#1a1a1a";
  const ink2 = D ? "#a0a0a0" : "#555";
  const ink3 = D ? "#666" : "#999";
  const accent = "#e85d04";
  const danger = "#dc2626";
  const warning = "#FF9800";

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(item.price || 0);

  return (
    <>
      <div
        className={`cart-item-row ${isRemoving ? "removing" : ""}`}
        style={{
          display: "flex",
          gap: 12,
          padding: "12px 8px",
          borderBottom: `1px solid ${border}`,
          transition: "all 0.3s ease",
          opacity: isRemoving ? 0 : 1,
          transform: isRemoving ? "translateX(-20px)" : "translateX(0)",
          height: isRemoving ? 0 : "auto",
          overflow: "hidden",
        }}
      >
        {/* Image */}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 8,
            overflow: "hidden",
            flexShrink: 0,
            background: D ? "#242424" : "#f0eeeb",
          }}
        >
          <img
            src={item.image || item.img || "/placeholder-product.jpg"}
            alt={item.title || item.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Details */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              color: ink,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              marginBottom: 4,
            }}
          >
            {item.title || item.name}
          </div>
          <div style={{ fontSize: "0.65rem", color: ink3, marginBottom: 6 }}>
            {item.brand || "StyleSphere"}
          </div>

          {/* Variants */}
          {(item.variant?.size || item.variant?.color) && (
            <div
              style={{
                display: "flex",
                gap: 6,
                marginBottom: 6,
                flexWrap: "wrap",
              }}
            >
              {item.variant?.size && (
                <span
                  style={{
                    fontSize: "0.6rem",
                    padding: "2px 6px",
                    background: bg,
                    border: `1px solid ${border}`,
                    borderRadius: 4,
                    color: ink2,
                  }}
                >
                  Size: {item.variant.size}
                </span>
              )}
              {item.variant?.color && (
                <span
                  style={{
                    fontSize: "0.6rem",
                    padding: "2px 6px",
                    background: bg,
                    border: `1px solid ${border}`,
                    borderRadius: 4,
                    color: ink2,
                  }}
                >
                  Color: {item.variant.color}
                </span>
              )}
            </div>
          )}

          {/* Stock Warning */}
          {item.stock && localQty >= item.stock * 0.8 && (
            <div
              style={{
                fontSize: "0.6rem",
                color: warning,
                display: "flex",
                alignItems: "center",
                gap: 4,
                marginBottom: 6,
              }}
            >
              <AlertTriangle size={12} />
              <span>Only {item.stock - localQty} left</span>
            </div>
          )}

          {/* Price & Actions Row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 8,
            }}
          >
            <div style={{ fontSize: "0.8rem", fontWeight: 700, color: ink }}>
              {formattedPrice}
            </div>

            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {/* Wishlist Toggle */}
              <button
                onClick={handleWishlistToggle}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 4,
                  color: inWishlist ? danger : ink3,
                  transition: "color 0.2s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                title={inWishlist ? "Remove from Wishlist" : "Save for Later"}
              >
                <Heart size={16} fill={inWishlist ? danger : "none"} />
              </button>

              {/* Quantity Controls */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: `1px solid ${border}`,
                  borderRadius: 6,
                  overflow: "hidden",
                  background: bg,
                }}
              >
                <button
                  onClick={() => handleQtyChange(localQty - 1)}
                  style={{
                    width: 24,
                    height: 24,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: ink,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = D ? "#333" : "#e0e0e0")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "none")
                  }
                >
                  <Minus size={14} />
                </button>
                <span
                  style={{
                    width: 28,
                    textAlign: "center",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    color: ink,
                  }}
                >
                  {localQty}
                </span>
                <button
                  onClick={() => handleQtyChange(localQty + 1)}
                  disabled={item.stock && localQty >= item.stock}
                  style={{
                    width: 24,
                    height: 24,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: ink,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background 0.15s",
                    opacity: item.stock && localQty >= item.stock ? 0.5 : 1,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = D ? "#333" : "#e0e0e0")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "none")
                  }
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Remove */}
              <button
                onClick={handleRemove}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 4,
                  color: danger,
                  transition: "opacity 0.2s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                title="Remove Item"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- Styles --- */}
      <style>{`
        .cart-item-row {
          display: flex;
          gap: 12px;
          padding: 12px 8px;
          border-bottom: 1px solid ${border};
          transition: all 0.3s ease;
        }
        .cart-item-row.removing {
          opacity: 0;
          transform: translateX(-20px);
          height: 0;
          padding: 0;
          overflow: hidden;
          border: none;
        }
        @media (max-width: 480px) {
          .cart-item-row {
            flex-direction: column;
            gap: 8px;
          }
          .cart-item-row > div:first-child {
            width: 100% !important;
            height: 160px !important;
          }
        }
      `}</style>
    </>
  );
};

export default CartItem;
