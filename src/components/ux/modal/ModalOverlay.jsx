// src/components/ux/modal/ModalOverlay.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const ModalOverlay = ({
  isOpen,
  onClose,
  children,
  closeOnBackdrop = true,
}) => {
  const { isDark } = useTheme();

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (closeOnBackdrop && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div
        className={`relative rounded-lg shadow-xl w-full max-w-md ${isDark ? "bg-gray-800" : "bg-white"} transition-all duration-200`}
      >
        {children}
      </div>
    </div>
  );
};

export default ModalOverlay;
