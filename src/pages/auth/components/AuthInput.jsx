// src/pages/auth/components/AuthInput.jsx
import { useState, useEffect, useRef } from "react";
import { useTheme } from "../../../context/ThemeContext";

export default function AuthInput({
  type = "text",
  placeholder,
  value = "",
  onChange,
  onBlur,
  onFocus,
  error,
  success,
  label,
  icon: Icon,
  required = false,
  disabled = false,
  autoComplete = "off",
  name,
  id,
  helperText,
  maxLength,
  pattern,
  validate,
  ...props
}) {
  const { isDark } = useTheme();
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState(false);
  const [localError, setLocalError] = useState("");
  const [charCount, setCharCount] = useState(0);
  const inputRef = useRef(null);
  const accentColor = "#e85d04";

  // Validation on value change
  useEffect(() => {
    if (validate && touched) {
      const validationError = validate(value);
      setLocalError(validationError || "");
    }
    setCharCount(value?.length || 0);
  }, [value, validate, touched]);

  const handleFocus = (e) => {
    setFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e) => {
    setFocused(false);
    setTouched(true);
    onBlur?.(e);
  };

  const handleChange = (e) => {
    onChange?.(e);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const clearInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
      onChange?.({ target: { value: "" } });
      inputRef.current.focus();
    }
  };

  const inputType = type === "password" && showPassword ? "text" : type;
  const hasValue = value && value.length > 0;
  const displayError = error || localError;
  const isSuccess = success && !displayError && touched && hasValue;

  // Theme-based colors
  const bgColor = isDark ? "#1f2937" : "#ffffff";
  const textColor = isDark ? "#ffffff" : "#1a1a1a";
  const borderColor = isDark ? "#374151" : "#e5e3df";
  const focusBorderColor = accentColor;
  const errorColor = "#dc2626";
  const successColor = "#16a34a";
  const labelColor = isDark ? "#9ca3af" : "#6b7280";

  return (
    <div
      style={{
        marginBottom: 20,
        width: "100%",
        position: "relative",
        animation: focused ? "inputPulse 2s infinite" : "none",
      }}
    >
      {/* Label */}
      {label && (
        <label
          htmlFor={id || name}
          style={{
            display: "block",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: displayError
              ? errorColor
              : isSuccess
                ? successColor
                : focused
                  ? focusBorderColor
                  : labelColor,
            marginBottom: 6,
            transition: "color 0.2s ease",
            letterSpacing: "0.3px",
          }}
        >
          {label}
          {required && (
            <span
              style={{
                color: accentColor,
                marginLeft: 4,
                fontSize: "1rem",
              }}
            >
              *
            </span>
          )}
        </label>
      )}

      {/* Input Container */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          width: "100%",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* Left Icon */}
        {Icon && (
          <div
            style={{
              position: "absolute",
              left: 14,
              color: displayError
                ? errorColor
                : isSuccess
                  ? successColor
                  : focused
                    ? focusBorderColor
                    : isDark
                      ? "#9ca3af"
                      : "#6b7280",
              transition: "color 0.2s ease",
              zIndex: 2,
              pointerEvents: "none",
            }}
          >
            <Icon size={18} />
          </div>
        )}

        {/* Input Field */}
        <input
          ref={inputRef}
          type={inputType}
          id={id || name}
          name={name}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          autoComplete={autoComplete}
          maxLength={maxLength}
          placeholder={focused ? "" : placeholder}
          style={{
            width: "100%",
            height: 52,
            paddingLeft: Icon ? 44 : 16,
            paddingRight:
              type === "password" || (hasValue && !disabled) ? 80 : 16,
            fontSize: "0.95rem",
            fontFamily: "'DM Sans', sans-serif",
            color: disabled ? (isDark ? "#6b7280" : "#9ca3af") : textColor,
            background: disabled ? (isDark ? "#374151" : "#f3f4f6") : bgColor,
            border: `2px solid ${
              displayError
                ? errorColor
                : isSuccess
                  ? successColor
                  : focused
                    ? focusBorderColor
                    : borderColor
            }`,
            borderRadius: 12,
            outline: "none",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: focused
              ? `0 0 0 4px ${
                  displayError
                    ? "rgba(220,38,38,0.1)"
                    : isSuccess
                      ? "rgba(22,163,74,0.1)"
                      : `${accentColor}1a`
                }`
              : "none",
          }}
          {...props}
        />

        {/* Floating Label Effect */}
        {(focused || hasValue) && (
          <div
            style={{
              position: "absolute",
              left: Icon ? 44 : 16,
              top: -10,
              background: isDark ? "#1f2937" : "#ffffff",
              padding: "0 6px",
              fontSize: "0.7rem",
              fontWeight: 500,
              color: displayError
                ? errorColor
                : isSuccess
                  ? successColor
                  : focused
                    ? focusBorderColor
                    : labelColor,
              borderRadius: 4,
              animation: "slideDown 0.2s ease",
              pointerEvents: "none",
              zIndex: 3,
            }}
          >
            {placeholder}
          </div>
        )}

        {/* Right Side Actions */}
        <div
          style={{
            position: "absolute",
            right: 12,
            display: "flex",
            alignItems: "center",
            gap: 6,
            pointerEvents: focused || hasValue ? "auto" : "none",
          }}
        >
          {/* Clear Button (X) */}
          {hasValue && !disabled && type !== "password" && (
            <button
              type="button"
              onClick={clearInput}
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                border: "none",
                background: isDark ? "#374151" : "#f3f4f6",
                color: isDark ? "#9ca3af" : "#6b7280",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s ease",
                opacity: focused || hasValue ? 1 : 0,
                transform: focused || hasValue ? "scale(1)" : "scale(0.8)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = accentColor;
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = isDark
                  ? "#374151"
                  : "#f3f4f6";
                e.currentTarget.style.color = isDark ? "#9ca3af" : "#6b7280";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <svg
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}

          {/* Password Toggle */}
          {type === "password" && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                border: "none",
                background: "transparent",
                color: isDark ? "#9ca3af" : "#6b7280",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = accentColor;
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isDark ? "#9ca3af" : "#6b7280";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              {showPassword ? (
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          )}

          {/* Success Checkmark */}
          {isSuccess && !displayError && (
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: successColor,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: "scaleIn 0.3s ease",
              }}
            >
              <svg
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Character Counter */}
      {maxLength && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: 4,
            fontSize: "0.65rem",
            color:
              charCount > maxLength * 0.8
                ? accentColor
                : isDark
                  ? "#6b7280"
                  : "#9ca3af",
            fontFamily: "monospace",
          }}
        >
          {charCount}/{maxLength}
        </div>
      )}

      {/* Error Message */}
      {displayError && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            marginTop: 6,
            fontSize: "0.7rem",
            color: errorColor,
            animation: "shake 0.3s ease",
          }}
        >
          <svg
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <circle cx="12" cy="16" r="0.5" fill="currentColor" />
          </svg>
          <span>{displayError}</span>
        </div>
      )}

      {/* Success Message */}
      {isSuccess && helperText && !displayError && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            marginTop: 6,
            fontSize: "0.7rem",
            color: successColor,
          }}
        >
          <svg
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{helperText}</span>
        </div>
      )}

      {/* Helper Text */}
      {helperText && !displayError && !isSuccess && (
        <div
          style={{
            marginTop: 6,
            fontSize: "0.7rem",
            color: isDark ? "#9ca3af" : "#6b7280",
          }}
        >
          {helperText}
        </div>
      )}

      {/* Global Styles */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }

        @keyframes scaleIn {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes inputPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 ${accentColor}40;
          }
          50% {
            box-shadow: 0 0 0 4px ${accentColor}20;
          }
        }

        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 30px ${isDark ? "#1f2937" : "#ffffff"} inset !important;
          -webkit-text-fill-color: ${textColor} !important;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}</style>
    </div>
  );
}
