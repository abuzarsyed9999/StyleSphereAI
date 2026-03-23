// src/pages/auth/components/AuthForm.jsx
import { useState, useEffect } from "react";
import { useTheme } from "../../../context/ThemeContext";
import AuthInput from "./AuthInput";
import Button from "../../../components/common/Button";

// Icon Components
const MailIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LockIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const UserIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const EyeIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

export default function AuthForm({
  type = "login", // login, signup, forgot-password, reset-password
  onSubmit,
  onForgotPassword,
  loading = false,
  error: externalError,
  initialValues = {},
}) {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    email: initialValues.email || "",
    password: initialValues.password || "",
    confirmPassword: initialValues.confirmPassword || "",
    name: initialValues.name || "",
    rememberMe: initialValues.rememberMe || false,
    agreeToTerms: initialValues.agreeToTerms || false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState("");

  // Validation functions
  const validateEmail = (email) => {
    if (!email) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    if (!/[A-Z]/.test(password)) return "Include at least one uppercase letter";
    if (!/[a-z]/.test(password)) return "Include at least one lowercase letter";
    if (!/[0-9]/.test(password)) return "Include at least one number";
    if (!/[!@#$%^&*]/.test(password))
      return "Include at least one special character (!@#$%^&*)";
    return "";
  };

  const validateConfirmPassword = (confirmPwd) => {
    if (!confirmPwd) return "Please confirm your password";
    if (confirmPwd !== formData.password) return "Passwords do not match";
    return "";
  };

  const validateName = (name) => {
    if (type === "signup" && !name) return "Name is required";
    if (name && name.length < 2) return "Name must be at least 2 characters";
    return "";
  };

  const validateField = (name, value) => {
    switch (name) {
      case "email":
        return validateEmail(value);
      case "password":
        return validatePassword(value);
      case "confirmPassword":
        return validateConfirmPassword(value);
      case "name":
        return validateName(value);
      default:
        return "";
    }
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type: inputType, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: inputType === "checkbox" ? checked : value,
    }));

    // Clear field error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }

    // Clear form error
    if (formError) setFormError("");
  };

  // Handle blur for validation
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const error = validateField(name, value);
    if (error) {
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  // Validate entire form
  const validateForm = () => {
    const newErrors = {};

    // Common validations
    newErrors.email = validateEmail(formData.email);

    if (type === "login" || type === "signup" || type === "reset-password") {
      newErrors.password = validatePassword(formData.password);
    }

    if (type === "signup") {
      newErrors.confirmPassword = validateConfirmPassword(
        formData.confirmPassword,
      );
      newErrors.name = validateName(formData.name);
    }

    if (type === "signup" && !formData.agreeToTerms) {
      newErrors.terms = "You must agree to the terms and conditions";
    }

    // Remove empty errors
    Object.keys(newErrors).forEach((key) => {
      if (!newErrors[key]) delete newErrors[key];
    });

    setErrors(newErrors);
    setTouched(
      Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}),
    );

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setFormError("");
      await onSubmit?.(formData);
    } catch (err) {
      setFormError(err.message || "An error occurred. Please try again.");
    }
  };

  // Update form error from external error
  useEffect(() => {
    if (externalError) {
      setFormError(externalError);
    }
  }, [externalError]);

  // Password strength indicator
  const getPasswordStrength = () => {
    if (!formData.password) return 0;
    let strength = 0;
    if (formData.password.length >= 8) strength += 25;
    if (/[A-Z]/.test(formData.password)) strength += 25;
    if (/[a-z]/.test(formData.password)) strength += 25;
    if (/[0-9]/.test(formData.password)) strength += 25;
    if (/[!@#$%^&*]/.test(formData.password)) strength += 25;
    return Math.min(strength, 100);
  };

  const passwordStrength = getPasswordStrength();
  const strengthColor =
    passwordStrength < 50
      ? "#dc2626"
      : passwordStrength < 75
        ? "#f59e0b"
        : "#16a34a";

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      {/* Form Error */}
      {formError && (
        <div
          style={{
            background: isDark ? "#451f1f" : "#fee2e2",
            border: `1px solid ${isDark ? "#7f1d1d" : "#fecaca"}`,
            borderRadius: 10,
            padding: "12px 16px",
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            gap: 10,
            animation: "shake 0.3s ease",
          }}
        >
          <svg
            width="18"
            height="18"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <circle cx="12" cy="16" r="0.5" fill="#dc2626" />
          </svg>
          <span
            style={{
              color: isDark ? "#fecaca" : "#991b1b",
              fontSize: "0.85rem",
            }}
          >
            {formError}
          </span>
        </div>
      )}

      {/* Name Field (Signup only) */}
      {type === "signup" && (
        <AuthInput
          label="Full Name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.name ? errors.name : ""}
          icon={UserIcon}
          required
          autoComplete="name"
        />
      )}

      {/* Email Field */}
      <AuthInput
        label="Email Address"
        name="email"
        type="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched.email ? errors.email : ""}
        icon={MailIcon}
        required
        autoComplete={type === "login" ? "username" : "email"}
      />

      {/* Password Field (Login, Signup, Reset) */}
      {(type === "login" || type === "signup" || type === "reset-password") && (
        <>
          <AuthInput
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.password ? errors.password : ""}
            icon={LockIcon}
            required
            autoComplete={
              type === "login" ? "current-password" : "new-password"
            }
          />

          {/* Password Strength Indicator (Signup only) */}
          {type === "signup" && formData.password && (
            <div style={{ marginTop: -10, marginBottom: 15 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontSize: "0.65rem",
                    color: isDark ? "#888" : "#666",
                  }}
                >
                  Password strength
                </span>
                <span
                  style={{
                    fontSize: "0.65rem",
                    color: strengthColor,
                    fontWeight: 600,
                  }}
                >
                  {passwordStrength < 50
                    ? "Weak"
                    : passwordStrength < 75
                      ? "Medium"
                      : "Strong"}
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 4,
                  background: isDark ? "#374151" : "#e5e3df",
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${passwordStrength}%`,
                    height: "100%",
                    background: strengthColor,
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
              <ul style={{ marginTop: 6, paddingLeft: 16 }}>
                <li
                  style={{
                    fontSize: "0.6rem",
                    color: isDark ? "#888" : "#666",
                    marginBottom: 2,
                  }}
                >
                  ✓ At least 8 characters
                </li>
                <li
                  style={{
                    fontSize: "0.6rem",
                    color: isDark ? "#888" : "#666",
                    marginBottom: 2,
                  }}
                >
                  ✓ Uppercase & lowercase letters
                </li>
                <li
                  style={{
                    fontSize: "0.6rem",
                    color: isDark ? "#888" : "#666",
                    marginBottom: 2,
                  }}
                >
                  ✓ At least one number
                </li>
                <li
                  style={{
                    fontSize: "0.6rem",
                    color: isDark ? "#888" : "#666",
                  }}
                >
                  ✓ At least one special character (!@#$%^&*)
                </li>
              </ul>
            </div>
          )}
        </>
      )}

      {/* Confirm Password (Signup only) */}
      {type === "signup" && (
        <AuthInput
          label="Confirm Password"
          name="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.confirmPassword ? errors.confirmPassword : ""}
          icon={LockIcon}
          required
          autoComplete="new-password"
        />
      )}

      {/* Forgot Password Link & Remember Me (Login only) */}
      {type === "login" && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              style={{
                width: 16,
                height: 16,
                accentColor: "#e85d04",
                cursor: "pointer",
              }}
            />
            <span
              style={{ fontSize: "0.8rem", color: isDark ? "#aaa" : "#666" }}
            >
              Remember me
            </span>
          </label>

          <button
            type="button"
            onClick={onForgotPassword}
            style={{
              background: "none",
              border: "none",
              fontSize: "0.8rem",
              color: "#e85d04",
              cursor: "pointer",
              textDecoration: "underline",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Forgot password?
          </button>
        </div>
      )}

      {/* Terms Agreement (Signup only) */}
      {type === "signup" && (
        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              style={{
                width: 16,
                height: 16,
                accentColor: "#e85d04",
                cursor: "pointer",
              }}
            />
            <span
              style={{ fontSize: "0.8rem", color: isDark ? "#aaa" : "#666" }}
            >
              I agree to the{" "}
              <a
                href="/terms"
                style={{
                  color: "#e85d04",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.textDecoration = "underline")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.textDecoration = "none")
                }
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="/privacy"
                style={{
                  color: "#e85d04",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.textDecoration = "underline")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.textDecoration = "none")
                }
              >
                Privacy Policy
              </a>
            </span>
          </label>
          {errors.terms && (
            <p
              style={{
                fontSize: "0.7rem",
                color: "#dc2626",
                marginTop: 4,
                marginLeft: 24,
              }}
            >
              {errors.terms}
            </p>
          )}
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={loading}
        disabled={loading}
        style={{
          height: 48,
          fontSize: "0.95rem",
          fontWeight: 600,
          letterSpacing: "0.5px",
          marginTop: type === "forgot-password" ? 10 : 0,
        }}
      >
        {type === "login" && "Sign In"}
        {type === "signup" && "Create Account"}
        {type === "forgot-password" && "Send Reset Instructions"}
        {type === "reset-password" && "Reset Password"}
      </Button>

      {/* Toggle Between Login/Signup */}
      {type !== "forgot-password" && type !== "reset-password" && (
        <p
          style={{
            textAlign: "center",
            marginTop: 20,
            fontSize: "0.85rem",
            color: isDark ? "#aaa" : "#666",
          }}
        >
          {type === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          <a
            href={type === "login" ? "/signup" : "/login"}
            style={{
              color: "#e85d04",
              textDecoration: "none",
              fontWeight: 600,
              marginLeft: 4,
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.textDecoration = "underline")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.textDecoration = "none")
            }
          >
            {type === "login" ? "Sign Up" : "Sign In"}
          </a>
        </p>
      )}

      {/* Back to Login (for forgot password) */}
      {type === "forgot-password" && (
        <p
          style={{
            textAlign: "center",
            marginTop: 20,
            fontSize: "0.85rem",
            color: isDark ? "#aaa" : "#666",
          }}
        >
          <a
            href="/login"
            style={{
              color: "#e85d04",
              textDecoration: "none",
              fontWeight: 600,
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.textDecoration = "underline")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.textDecoration = "none")
            }
          >
            ← Back to Sign In
          </a>
        </p>
      )}

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
      `}</style>
    </form>
  );
}
