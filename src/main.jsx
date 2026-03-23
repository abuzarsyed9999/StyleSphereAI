import React from "react";
import ReactDOM from "react-dom/client";

// ✅ Global Context Providers
import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ToastProvider } from "./context/ToastContext"; // Added

// ✅ Main App
import App from "./App";

// ✅ Global Styles (includes Tailwind directives)
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <CartProvider>
        <WishlistProvider>
          <ToastProvider>
            {" "}
            {/* Wrap App with toast provider */}
            <App />
          </ToastProvider>
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
