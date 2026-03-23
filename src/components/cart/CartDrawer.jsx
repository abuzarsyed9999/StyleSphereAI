// src/components/cart/CartDrawer.jsx
import React, { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";
import { X, ShoppingBag, ArrowRight, Truck, Tag } from "lucide-react";
import CartItem from "./CartItem";

const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    subtotal,
    shipping,
    tax,
    total,
    itemCount,
  } = useCart();

  const { isDark } = useTheme();
  const [isClosing, setIsClosing] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Handle Mounting (SSR Safety)
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle Close Animation
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      closeCart();
      setIsClosing(false);
    }, 300);
  };

  // Handle Escape Key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && isCartOpen) handleClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isCartOpen]);

  // Lock Body Scroll
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  if (!mounted) return null;
  if (!isCartOpen && !isClosing) return null;

  // --- Dynamic Colors (Matches Navbar) ---
  const D = isDark;
  const bg = D ? "#121212" : "#ffffff";
  const bg2 = D ? "#1a1a1a" : "#f8f7f5";
  const bg3 = D ? "#242424" : "#f0eeeb";
  const border = D ? "#2d2d2d" : "#e8e6e2";
  const ink = D ? "#f0f0f0" : "#1a1a1a";
  const ink2 = D ? "#a0a0a0" : "#555";
  const ink3 = D ? "#666" : "#999";
  const accent = "#e85d04";
  const accentHover = "#d44e00";
  const green = "#16a34a";
  const warning = "#FF9800";
  const overlay = D ? "rgba(0, 0, 0, 0.7)" : "rgba(0, 0, 0, 0.5)";

  // --- Shipping Progress Logic ---
  const FREE_SHIPPING_THRESHOLD = 5000;
  const progressPercent = Math.min(
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100,
    100,
  );
  const remainingAmount = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <>
      {/* 1. Backdrop Overlay */}
      <div
        className={`cart-overlay ${isCartOpen && !isClosing ? "open" : ""} ${isClosing ? "closing" : ""}`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* 2. Drawer Container */}
      <div
        className={`cart-drawer ${isCartOpen && !isClosing ? "open" : ""} ${isClosing ? "closing" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 20px",
            borderBottom: `1px solid ${border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexShrink: 0,
            background: `linear-gradient(135deg, ${D ? "#1a0a00" : "#fff4ec"}, ${bg})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ShoppingBag size={20} color={accent} />
            <h2
              style={{
                margin: 0,
                fontSize: "1rem",
                fontWeight: 700,
                color: ink,
              }}
            >
              My Cart ({itemCount})
            </h2>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close cart"
            style={{
              width: 34,
              height: 34,
              borderRadius: 7,
              background: bg3,
              border: `1px solid ${border}`,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: ink2,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = D ? "#333" : "#e0e0e0";
              e.currentTarget.style.color = ink;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = bg3;
              e.currentTarget.style.color = ink2;
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body (Items List) */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: 0,
          }}
        >
          {cartItems.length === 0 ? (
            /* Empty State */
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "60%",
                padding: "40px 20px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: bg3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                  color: ink3,
                }}
              >
                <ShoppingBag size={32} />
              </div>
              <h3
                style={{
                  margin: "0 0 8px 0",
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: ink,
                }}
              >
                Your cart is empty
              </h3>
              <p
                style={{
                  margin: "0 0 24px 0",
                  fontSize: "0.8rem",
                  color: ink2,
                  maxWidth: 240,
                }}
              >
                Looks like you haven't added anything yet. Start exploring our
                collection!
              </p>
              <button
                onClick={handleClose}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 24px",
                  background: accent,
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "background 0.2s",
                  fontFamily: "inherit",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = accentHover)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = accent)
                }
              >
                Start Shopping <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            /* Items List */
            <div>
              {cartItems.map((item) => (
                <CartItem
                  key={`${item.id}-${item.variant?.size}-${item.variant?.color}`}
                  item={item}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer (Summary & Checkout) */}
        {cartItems.length > 0 && (
          <div
            style={{
              padding: "16px 20px 20px",
              borderTop: `1px solid ${border}`,
              background: bg2,
              flexShrink: 0,
            }}
          >
            {/* Shipping Progress Bar */}
            <div
              style={{
                marginBottom: 16,
                padding: "12px",
                background: D ? "#1a0a00" : "#fff4ec",
                borderRadius: 8,
                border: `1px solid ${D ? "#2d1800" : "#fddcca"}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 8,
                  fontSize: "0.75rem",
                  color: D ? "#e8a87c" : "#7c3915",
                  fontWeight: 500,
                }}
              >
                <Truck size={14} />
                {isFreeShipping ? (
                  <span style={{ color: green }}>
                    You've unlocked FREE Shipping!
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong style={{ color: accent }}>
                      {formatPrice(remainingAmount)}
                    </strong>{" "}
                    more for FREE Shipping
                  </span>
                )}
              </div>
              <div
                style={{
                  width: "100%",
                  height: 6,
                  background: D ? "#333" : "#e0e0e0",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${progressPercent}%`,
                    height: "100%",
                    background: isFreeShipping ? green : accent,
                    borderRadius: 3,
                    transition: "width 0.5s ease, background 0.5s ease",
                  }}
                />
              </div>
            </div>

            {/* Price Breakdown */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.8rem",
                  color: ink2,
                }}
              >
                <span>Subtotal</span>
                <span style={{ color: ink, fontWeight: 500 }}>
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.8rem",
                  color: ink2,
                }}
              >
                <span>Shipping</span>
                <span
                  style={{
                    color: shipping === 0 ? green : ink,
                    fontWeight: 500,
                  }}
                >
                  {shipping === 0 ? "FREE" : formatPrice(shipping)}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.8rem",
                  color: ink2,
                }}
              >
                <span>GST (18%)</span>
                <span style={{ color: ink, fontWeight: 500 }}>
                  {formatPrice(tax)}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: ink,
                  borderTop: `1px solid ${border}`,
                  paddingTop: 12,
                  marginTop: 4,
                }}
              >
                <span>Total</span>
                <span style={{ color: accent }}>{formatPrice(total)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              style={{
                width: "100%",
                padding: "14px",
                background: accent,
                color: "#fff",
                border: "none",
                borderRadius: 8,
                fontSize: "0.85rem",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                transition: "background 0.2s",
                fontFamily: "inherit",
                marginBottom: 10,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = accentHover)
              }
              onMouseLeave={(e) => (e.currentTarget.style.background = accent)}
              onClick={() => {
                handleClose();
                window.location.href = "/checkout";
              }}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>

            {/* Trust Badges */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 16,
                fontSize: "0.65rem",
                color: ink3,
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Tag size={12} /> Secure Checkout
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                🚚 3-Day Delivery
              </span>
            </div>
          </div>
        )}
      </div>

      {/* --- Styles --- */}
      <style>{`
        /* Overlay */
        .cart-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: ${overlay};
          backdrop-filter: blur(5px);
          z-index: 1000;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.3s ease, visibility 0.3s ease;
        }
        .cart-overlay.open {
          opacity: 1;
          visibility: visible;
        }
        .cart-overlay.closing {
          opacity: 0;
          visibility: hidden;
        }

        /* Drawer */
        .cart-drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 450px;
          max-width: 90vw;
          height: 100%;
          background-color: ${bg};
          z-index: 1001;
          display: flex;
          flex-direction: column;
          box-shadow: -5px 0 25px rgba(0,0,0,0.2);
          transform: translateX(100%);
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .cart-drawer.open {
          transform: translateX(0);
        }
        .cart-drawer.closing {
          transform: translateX(100%);
        }

        /* Mobile Responsive */
        @media (max-width: 480px) {
          .cart-drawer {
            width: 100%;
            max-width: 100%;
          }
        }
      `}</style>
    </>
  );
};

export default CartDrawer;
