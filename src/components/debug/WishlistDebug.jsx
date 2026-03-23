// src/components/debug/WishlistDebug.jsx
import React from "react";
import { useWishlist } from "../../context/WishlistContext";

export default function WishlistDebug() {
  const { items, toggleWishlist, isInWishlist, wishlistCount } = useWishlist();

  const testProduct = {
    id: "debug-123",
    name: "Debug Test Product",
    price: 999,
    image: "/placeholder.jpg",
  };

  return (
    <div
      style={{
        padding: 16,
        background: "rgba(232,93,4,0.15)",
        margin: 16,
        borderRadius: 8,
        border: "1px solid #e85d04",
        fontFamily: "system-ui",
      }}
    >
      <h4 style={{ margin: "0 0 12px 0", color: "#e85d04" }}>
        🧪 Wishlist Debug
      </h4>

      <div
        style={{
          display: "grid",
          gap: 6,
          fontSize: "0.85rem",
          marginBottom: 12,
        }}
      >
        <p>
          <strong>Count:</strong> {wishlistCount}
        </p>
        <p>
          <strong>In wishlist?</strong> {String(isInWishlist(testProduct.id))}
        </p>
        <p>
          <strong>Test ID type:</strong> {typeof testProduct.id}
        </p>
      </div>

      <button
        onClick={() => {
          console.log("🔘 Toggle clicked");
          toggleWishlist(testProduct);
        }}
        style={{
          padding: "8px 16px",
          background: isInWishlist(testProduct.id) ? "#dc2626" : "#e85d04",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
          fontWeight: 500,
        }}
      >
        {isInWishlist(testProduct.id) ? "❤️ Remove" : "🤍 Add to Wishlist"}
      </button>

      {items.length > 0 && (
        <details style={{ marginTop: 12, fontSize: "0.8rem" }}>
          <summary style={{ cursor: "pointer", marginBottom: 8 }}>
            📋 View Wishlist Items ({items.length})
          </summary>
          <pre
            style={{
              background: "rgba(0,0,0,0.05)",
              padding: 8,
              borderRadius: 4,
              overflow: "auto",
              maxHeight: 200,
            }}
          >
            {JSON.stringify(
              items.map((i) => ({
                id: i.id,
                name: i.name,
                idType: typeof i.id,
              })),
              null,
              2,
            )}
          </pre>
        </details>
      )}
    </div>
  );
}
