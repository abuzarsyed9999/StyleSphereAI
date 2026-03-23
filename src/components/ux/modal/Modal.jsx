// src/components/ux/modal/Modal.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import ModalOverlay from "./ModalOverlay";

const Modal = ({ isOpen, onClose, title, children, showClose = true }) => {
  const { isDark } = useTheme();

  if (!isOpen) return null;

  return (
    <ModalOverlay isOpen={isOpen} onClose={onClose}>
      {showClose && (
        <button
          onClick={onClose}
          className={`absolute top-3 right-3 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors ${
            isDark
              ? "text-gray-400 hover:text-white"
              : "text-gray-500 hover:text-gray-900"
          }`}
          aria-label="Close modal"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
      {title && (
        <div
          className={`p-4 border-b ${isDark ? "border-gray-700" : "border-gray-200"}`}
        >
          <h2
            className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {title}
          </h2>
        </div>
      )}
      <div className="p-4 max-h-[70vh] overflow-y-auto">{children}</div>
    </ModalOverlay>
  );
};

export default Modal;
