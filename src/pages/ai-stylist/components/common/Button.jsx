// src/components/common/Button.jsx
import React from "react";
const Button = ({ children, onClick, className = "", ...props }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg font-medium transition-all ${className}`}
    {...props}
  >
    {children}
  </button>
);
export default Button;
