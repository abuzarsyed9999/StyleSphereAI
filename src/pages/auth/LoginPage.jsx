// src/pages/auth/LoginPage.jsx
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  Shield,
  Fingerprint,
  Smartphone,
  Key,
  CheckCircle,
  AlertCircle,
  Info,
  Award,
  Zap,
  Clock,
  HelpCircle,
  Globe,
  Facebook,
  Chrome,
  Apple,
  Loader,
  X,
} from "lucide-react";

// Components
import AuthLayout from "./components/AuthLayout";
import Button from "../../components/common/Button";

// Hooks
import { useAuth } from "./hooks/useAuth";
import { useTheme } from "../../context/ThemeContext";

// Animation variants
const animations = {
  fade: {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      y: -15,
      transition: { duration: 0.25 },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      scale: 0.96,
      transition: { duration: 0.2 },
    },
  },
  slide: {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      x: 20,
      transition: { duration: 0.2 },
    },
  },
};

// Social login providers configuration
const SOCIAL_PROVIDERS = [
  {
    id: "google",
    name: "Google",
    icon: Chrome,
    color: "#DB4437",
    bgColor: "rgba(219, 68, 55, 0.1)",
    hoverColor: "#DB4437",
    textColor: "#DB4437",
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: Facebook,
    color: "#4267B2",
    bgColor: "rgba(66, 103, 178, 0.1)",
    hoverColor: "#4267B2",
    textColor: "#4267B2",
  },
  {
    id: "apple",
    name: "Apple",
    icon: Apple,
    color: "#000000",
    bgColor: "rgba(0, 0, 0, 0.1)",
    hoverColor: "#333333",
    textColor: "#000000",
  },
];

// Trust badges
const TRUST_BADGES = [
  {
    id: "secure",
    icon: Shield,
    label: "Secure Login",
    description: "256-bit SSL encrypted",
  },
  {
    id: "2fa",
    icon: Fingerprint,
    label: "2FA Available",
    description: "Extra layer of security",
  },
  {
    id: "support",
    icon: HelpCircle,
    label: "24/7 Support",
    description: "We're here to help",
  },
];

// Demo accounts (for development)
const DEMO_ACCOUNTS = [
  {
    role: "User",
    email: "user@example.com",
    password: "password123",
    icon: "👤",
    badge: "Free Account",
  },
  {
    role: "Admin",
    email: "admin@style.com",
    password: "admin123",
    icon: "👑",
    badge: "Admin Access",
  },
  {
    role: "Seller",
    email: "seller@style.com",
    password: "seller123",
    icon: "🛍️",
    badge: "Seller Account",
  },
];

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark } = useTheme();
  const { login, loading, error: authError, isAuthenticated } = useAuth();

  // Refs
  const emailInputRef = useRef(null);
  const formRef = useRef(null);

  // State
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [ui, setUi] = useState({
    showPassword: false,
    showTwoFactor: false,
    twoFactorCode: "",
    twoFactorMethod: "authenticator",
    errors: {},
    touched: {},
    showDemoAccounts: process.env.NODE_ENV === "development",
    loginAttempts: 0,
    lockUntil: null,
    showHelp: false,
    captchaVerified: false,
  });

  const [savingDevice, setSavingDevice] = useState(false);

  // Get redirect path from location state
  const from = location.state?.from?.pathname || "/dashboard";

  // Auto-focus email input
  useEffect(() => {
    setTimeout(() => {
      emailInputRef.current?.focus();
    }, 100);
  }, []);

  // Check if account is locked due to too many attempts
  useEffect(() => {
    if (ui.lockUntil && ui.lockUntil > Date.now()) {
      const timer = setTimeout(() => {
        setUi((prev) => ({ ...prev, lockUntil: null, loginAttempts: 0 }));
      }, ui.lockUntil - Date.now());
      return () => clearTimeout(timer);
    }
  }, [ui.lockUntil]);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // Validation
  const validateEmail = useCallback((email) => {
    if (!email) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Please enter a valid email address";
    }
    if (email.length > 254) return "Email is too long";
    return "";
  }, []);

  const validatePassword = useCallback((password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    return "";
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;

    setUi((prev) => ({ ...prev, errors: newErrors }));
    return Object.keys(newErrors).length === 0;
  }, [formData.email, formData.password, validateEmail, validatePassword]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error for this field
    if (ui.errors[name]) {
      setUi((prev) => ({
        ...prev,
        errors: { ...prev.errors, [name]: "" },
      }));
    }
  };

  // Handle blur
  const handleBlur = (field) => {
    setUi((prev) => ({
      ...prev,
      touched: { ...prev.touched, [field]: true },
    }));
    validateForm();
  };

  // Check rate limiting
  const checkRateLimit = useCallback(() => {
    if (ui.lockUntil && ui.lockUntil > Date.now()) {
      const minutes = Math.ceil((ui.lockUntil - Date.now()) / 60000);
      return `Too many attempts. Please try again in ${minutes} minute${minutes > 1 ? "s" : ""}.`;
    }
    return null;
  }, [ui.lockUntil]);

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();

    // Rate limiting
    const rateLimitError = checkRateLimit();
    if (rateLimitError) {
      setUi((prev) => ({ ...prev, errors: { form: rateLimitError } }));
      return;
    }

    if (!validateForm()) return;

    setUi((prev) => ({ ...prev, loading: true, errors: {} }));

    try {
      const result = await login({
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe,
      });

      if (result.success) {
        if (result.requiresTwoFactor) {
          setUi((prev) => ({
            ...prev,
            loading: false,
            showTwoFactor: true,
          }));
        } else {
          // Save device if remember me is checked
          if (formData.rememberMe) {
            setSavingDevice(true);
            // Simulate device registration
            setTimeout(() => setSavingDevice(false), 1000);
          }
          // Success - will redirect via useEffect
        }
      } else {
        // Increment attempts for rate limiting
        const newAttempts = ui.loginAttempts + 1;
        const updates = {
          loading: false,
          loginAttempts: newAttempts,
          errors: { form: result.error || "Invalid email or password" },
        };

        // Lock account after 5 failed attempts
        if (newAttempts >= 5) {
          updates.lockUntil = Date.now() + 15 * 60 * 1000; // 15 minutes
          updates.errors.form =
            "Account temporarily locked due to too many failed attempts. Please try again after 15 minutes.";
        }

        setUi((prev) => ({ ...prev, ...updates }));
      }
    } catch (error) {
      setUi((prev) => ({
        ...prev,
        loading: false,
        errors: { form: "Network error. Please check your connection." },
      }));
    }
  };

  // Handle 2FA verification
  const handleTwoFactorVerify = async (e) => {
    e.preventDefault();

    if (ui.twoFactorCode.length !== 6) {
      setUi((prev) => ({
        ...prev,
        errors: { twoFactor: "Please enter a valid 6-digit code" },
      }));
      return;
    }

    setUi((prev) => ({ ...prev, loading: true, errors: {} }));

    // Simulate 2FA verification
    setTimeout(() => {
      setUi((prev) => ({ ...prev, loading: false, showTwoFactor: false }));
      // Success - will redirect via useEffect
    }, 1500);
  };

  // Handle social login
  const handleSocialLogin = async (provider) => {
    setUi((prev) => ({ ...prev, loading: true, errors: {} }));

    // Simulate social login
    setTimeout(() => {
      console.log(`${provider} login successful`);
      setUi((prev) => ({ ...prev, loading: false }));
      // In production, this would redirect to OAuth provider
    }, 1500);
  };

  // Handle quick demo login
  const handleDemoLogin = (email, password) => {
    setFormData((prev) => ({ ...prev, email, password }));
    setTimeout(() => {
      handleLogin(new Event("submit"));
    }, 100);
  };

  // Check if form is valid
  const isFormValid = useMemo(() => {
    return (
      validateEmail(formData.email) === "" &&
      validatePassword(formData.password) === ""
    );
  }, [formData.email, formData.password, validateEmail, validatePassword]);

  // Get masked email for 2FA
  const getMaskedEmail = useCallback(() => {
    if (!formData.email) return "";
    const [user, domain] = formData.email.split("@");
    return `${user.slice(0, 3)}***@${domain}`;
  }, [formData.email]);

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your StyleSphere account"
      showLogo={true}
      size="lg"
      className="w-full max-w-2xl mx-auto px-4 sm:px-0"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        .login-page {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
          -webkit-tap-highlight-color: transparent;
        }

        /* Form Card - Responsive */
        .login-card {
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          border-radius: clamp(16px, 4vw, 24px);
          padding: clamp(20px, 5vw, 32px);
          border: 1px solid ${isDark ? "#2d2d44" : "#e2e8f0"};
          box-shadow: ${
            isDark
              ? "0 20px 40px -12px rgba(0, 0, 0, 0.5)"
              : "0 20px 40px -12px rgba(0, 0, 0, 0.1)"
          };
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
        }

        /* Welcome Message - Responsive Typography */
        .welcome-message {
          text-align: center;
          margin-bottom: clamp(20px, 4vw, 28px);
        }

        .welcome-title {
          font-size: clamp(20px, 5vw, 24px);
          font-weight: 700;
          color: ${isDark ? "#f1f5f9" : "#0f172a"};
          margin-bottom: 6px;
          line-height: 1.3;
        }

        .welcome-subtitle {
          font-size: clamp(13px, 3.5vw, 14px);
          color: ${isDark ? "#94a3b8" : "#64748b"};
          line-height: 1.4;
        }

        /* Input Fields - Mobile Friendly */
        .input-wrapper {
          position: relative;
          margin-bottom: clamp(16px, 3vw, 20px);
        }

        .input-icon {
          position: absolute;
          left: clamp(12px, 3vw, 14px);
          top: 50%;
          transform: translateY(-50%);
          color: ${isDark ? "#94a3b8" : "#64748b"};
          pointer-events: none;
          transition: color 0.2s ease;
          z-index: 1;
        }

        .input-field {
          width: 100%;
          padding: clamp(12px, 3vw, 14px) clamp(12px, 3vw, 14px) clamp(12px, 3vw, 14px) clamp(40px, 10vw, 45px);
          border: 2px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          border-radius: clamp(12px, 3vw, 14px);
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          color: ${isDark ? "#f1f5f9" : "#0f172a"};
          font-size: clamp(14px, 3.5vw, 15px);
          transition: all 0.2s ease;
          outline: none;
          min-height: 48px; /* Touch target */
        }

        .input-field:hover {
          border-color: #2563eb80;
        }

        .input-field:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px ${isDark ? "rgba(37, 99, 235, 0.3)" : "rgba(37, 99, 235, 0.1)"};
        }

        .input-field.error {
          border-color: #ef4444;
        }

        .input-field.error:focus {
          box-shadow: 0 0 0 3px ${isDark ? "rgba(239, 68, 68, 0.3)" : "rgba(239, 68, 68, 0.1)"};
        }

        .input-eye {
          position: absolute;
          right: clamp(12px, 3vw, 14px);
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          cursor: pointer;
          padding: 8px; /* Touch target */
          transition: color 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 44px;
          min-height: 44px;
        }

        .input-eye:hover {
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
        }

        /* Remember Me & Forgot Password - Stack on Mobile */
        .row-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: clamp(8px, 2vw, 12px);
          margin: clamp(12px, 3vw, 16px) 0;
        }

        @media (max-width: 480px) {
          .row-options {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .remember-me {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          min-height: 44px; /* Touch target */
          padding: 4px 0;
        }

        .checkbox {
          width: 20px;
          height: 20px;
          border-radius: 6px;
          border: 2px solid ${isDark ? "#3d3d5c" : "#cbd5e1"};
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          flex-shrink: 0;
        }

        .checkbox.checked {
          background: #2563eb;
          border-color: #2563eb;
        }

        .forgot-link {
          color: #2563eb;
          font-size: clamp(12px, 3vw, 13px);
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s ease;
          padding: 8px 0;
          min-height: 44px;
          display: flex;
          align-items: center;
        }

        .forgot-link:hover {
          color: #1d4ed8;
          text-decoration: underline;
        }

        /* Login Button - Full Width on Mobile */
        .login-btn {
          width: 100%;
          padding: clamp(12px, 3vw, 14px);
          border-radius: clamp(12px, 3vw, 14px);
          font-size: clamp(14px, 3.5vw, 15px);
          font-weight: 600;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s ease;
          background: #2563eb;
          color: white;
          margin: 8px 0 clamp(12px, 3vw, 16px);
          min-height: 48px; /* Touch target */
        }

        .login-btn:hover:not(:disabled) {
          background: #1d4ed8;
          transform: translateY(-1px);
          box-shadow: 0 8px 16px -4px rgba(37, 99, 235, 0.3);
        }

        .login-btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .login-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Divider */
        .divider {
          display: flex;
          align-items: center;
          gap: clamp(8px, 2vw, 12px);
          margin: clamp(20px, 4vw, 24px) 0;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          font-size: clamp(11px, 2.5vw, 12px);
          font-weight: 500;
        }

        .divider-line {
          flex: 1;
          height: 1px;
          background: ${isDark ? "#3d3d5c" : "#e2e8f0"};
        }

        /* Social Login - Responsive Grid */
        .social-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(8px, 2vw, 10px);
          margin-bottom: clamp(20px, 4vw, 24px);
        }

        @media (max-width: 480px) {
          .social-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }

        .social-btn {
          padding: clamp(10px, 2.5vw, 12px);
          border-radius: clamp(12px, 3vw, 14px);
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          background: ${isDark ? "#2d2d44" : "#f8fafc"};
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: clamp(4px, 1vw, 6px);
          min-height: 48px; /* Touch target */
        }

        @media (max-width: 480px) {
          .social-btn {
            flex-direction: row;
            justify-content: center;
            padding: 12px 16px;
          }
        }

        .social-btn:hover {
          border-color: #2563eb;
          background: ${isDark ? "rgba(37, 99, 235, 0.1)" : "#eff6ff"};
          transform: translateY(-2px);
        }

        .social-btn:active {
          transform: translateY(0);
        }

        .social-icon {
          width: clamp(20px, 4vw, 24px);
          height: clamp(20px, 4vw, 24px);
          flex-shrink: 0;
        }

        .social-label {
          font-size: clamp(10px, 2.5vw, 11px);
          font-weight: 500;
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
        }

        /* Trust Badges - Responsive */
        .trust-badges {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(8px, 2vw, 12px);
          margin: clamp(20px, 4vw, 24px) 0;
          padding: clamp(12px, 3vw, 16px);
          border-radius: clamp(14px, 3vw, 16px);
          background: ${isDark ? "#2d2d44" : "#f8fafc"};
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
        }

        @media (max-width: 640px) {
          .trust-badges {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }

        .trust-badge {
          text-align: center;
          padding: 4px;
        }

        .trust-icon {
          display: flex;
          justify-content: center;
          margin-bottom: 4px;
          color: #2563eb;
        }

        .trust-label {
          font-size: clamp(10px, 2.5vw, 11px);
          font-weight: 600;
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
          margin-bottom: 2px;
          line-height: 1.3;
        }

        .trust-desc {
          font-size: clamp(8px, 2vw, 9px);
          color: ${isDark ? "#94a3b8" : "#64748b"};
          line-height: 1.3;
        }

        /* Demo Accounts - Responsive */
        .demo-section {
          margin-top: clamp(20px, 4vw, 24px);
          padding: clamp(12px, 3vw, 16px);
          border-radius: clamp(14px, 3vw, 16px);
          background: ${isDark ? "#2d2d44" : "#f8fafc"};
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
        }

        .demo-title {
          font-size: clamp(12px, 3vw, 13px);
          font-weight: 600;
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
          margin-bottom: clamp(10px, 2vw, 12px);
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }

        .demo-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(6px, 1.5vw, 8px);
        }

        @media (max-width: 640px) {
          .demo-grid {
            grid-template-columns: 1fr;
          }
        }

        .demo-btn {
          padding: clamp(8px, 2vw, 10px);
          border-radius: clamp(10px, 2.5vw, 12px);
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          min-height: 44px; /* Touch target */
        }

        .demo-btn:hover {
          border-color: #2563eb;
          background: ${isDark ? "rgba(37, 99, 235, 0.1)" : "#eff6ff"};
        }

        .demo-role {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: clamp(11px, 2.5vw, 12px);
          font-weight: 500;
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
          margin-bottom: 2px;
          flex-wrap: wrap;
        }

        .demo-badge {
          font-size: clamp(7px, 1.8vw, 8px);
          padding: 2px 4px;
          border-radius: 4px;
          background: #2563eb20;
          color: #2563eb;
          display: inline-block;
          flex-shrink: 0;
        }

        .demo-email {
          font-size: clamp(8px, 2vw, 9px);
          color: ${isDark ? "#94a3b8" : "#64748b"};
          word-break: break-all;
          line-height: 1.3;
        }

        /* 2FA Modal - Mobile Optimized */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: clamp(12px, 3vw, 16px);
        }

        .modal-content {
          max-width: 440px;
          width: 100%;
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          border-radius: clamp(20px, 5vw, 24px);
          padding: clamp(20px, 5vw, 32px);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          margin: auto;
        }

        .method-tabs {
          display: flex;
          gap: clamp(6px, 1.5vw, 8px);
          margin: clamp(16px, 4vw, 20px) 0;
          flex-wrap: wrap;
        }

        .method-tab {
          flex: 1;
          min-width: 80px;
          padding: clamp(6px, 1.5vw, 8px);
          border-radius: clamp(8px, 2vw, 10px);
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          background: transparent;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: clamp(10px, 2.5vw, 11px);
          font-weight: 500;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          min-height: 40px; /* Touch target */
        }

        .method-tab.active {
          background: #2563eb;
          border-color: #2563eb;
          color: white;
        }

        .otp-input {
          width: 100%;
          padding: clamp(12px, 3vw, 14px);
          font-size: clamp(20px, 5vw, 24px);
          letter-spacing: clamp(4px, 1vw, 8px);
          text-align: center;
          border: 2px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          border-radius: clamp(12px, 3vw, 14px);
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          color: ${isDark ? "#f1f5f9" : "#0f172a"};
          margin: clamp(16px, 4vw, 20px) 0;
          outline: none;
          transition: all 0.2s ease;
          min-height: 56px; /* Touch target */
        }

        .otp-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px ${isDark ? "rgba(37, 99, 235, 0.3)" : "rgba(37, 99, 235, 0.1)"};
        }

        /* Error Message */
        .error-message {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          padding: clamp(10px, 2.5vw, 12px);
          border-radius: clamp(10px, 2.5vw, 12px);
          background: ${isDark ? "rgba(239, 68, 68, 0.1)" : "#fef2f2"};
          border: 1px solid ${isDark ? "rgba(239, 68, 68, 0.2)" : "#fecaca"};
          color: #ef4444;
          font-size: clamp(12px, 3vw, 13px);
          margin-bottom: clamp(16px, 4vw, 20px);
          line-height: 1.4;
        }

        /* Help Section */
        .help-section {
          margin-top: clamp(12px, 3vw, 16px);
          padding: clamp(10px, 2.5vw, 12px);
          border-radius: clamp(10px, 2.5vw, 12px);
          background: ${isDark ? "#2d2d44" : "#f8fafc"};
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
        }

        .help-link {
          color: ${isDark ? "#94a3b8" : "#64748b"};
          font-size: clamp(11px, 2.5vw, 12px);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: color 0.2s ease;
          min-height: 44px; /* Touch target */
          padding: 4px 0;
        }

        .help-link:hover {
          color: #2563eb;
        }

        /* Sign Up Link */
        .signup-link {
          font-size: clamp(12px, 3vw, 13px);
          color: ${isDark ? "#94a3b8" : "#64748b"};
          text-align: center;
          line-height: 1.5;
        }

        .signup-link a {
          color: #2563eb;
          font-weight: 500;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .signup-link a:hover {
          text-decoration: underline;
        }

        /* Terms */
        .terms-text {
          text-align: center;
          font-size: clamp(10px, 2.5vw, 11px);
          color: ${isDark ? "#94a3b8" : "#94a3b8"};
          margin-top: clamp(12px, 3vw, 16px);
          line-height: 1.5;
        }

        .terms-text a {
          color: #2563eb;
          text-decoration: none;
        }

        .terms-text a:hover {
          text-decoration: underline;
        }

        /* Modal Close Button */
        .modal-close {
          position: absolute;
          top: clamp(12px, 3vw, 16px);
          right: clamp(12px, 3vw, 16px);
          background: none;
          border: none;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          cursor: pointer;
          padding: 8px;
          min-width: 44px;
          min-height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all 0.2s ease;
        }

        .modal-close:hover {
          background: ${isDark ? "#3d3d5c" : "#e2e8f0"};
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
        }

        /* Loading Spinner */
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
          flex-shrink: 0;
        }

        /* Accessibility - Focus Visible */
        :focus-visible {
          outline: 2px solid #2563eb;
          outline-offset: 2px;
        }

        /* Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }

        /* Viewport Height Fix for Mobile */
        @supports (height: 100dvh) {
          .modal-overlay {
            min-height: 100dvh;
          }
        }
      `}</style>

      <div className="login-page">
        <div className="login-card">
          {/* Welcome Message */}
          <div className="welcome-message">
            <h1 className="welcome-title">Welcome back 👋</h1>
            <p className="welcome-subtitle">
              Sign in to continue your shopping journey
            </p>
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {ui.errors.form && (
              <motion.div
                variants={animations.slide}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="error-message"
              >
                <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                <span>{ui.errors.form}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Login Form */}
          <form ref={formRef} onSubmit={handleLogin}>
            {/* Email Input */}
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" />
              <input
                ref={emailInputRef}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur("email")}
                placeholder="Email address"
                className={`input-field ${ui.errors.email ? "error" : ""}`}
                autoComplete="email"
                aria-label="Email address"
              />
            </div>
            {ui.touched.email && ui.errors.email && (
              <p
                className="text-xs text-red-500 mt-[-8px] mb-2 flex items-center gap-1"
                role="alert"
              >
                <AlertCircle size={12} className="flex-shrink-0" />
                {ui.errors.email}
              </p>
            )}

            {/* Password Input */}
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input
                type={ui.showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={() => handleBlur("password")}
                placeholder="Password"
                className={`input-field ${ui.errors.password ? "error" : ""}`}
                autoComplete="current-password"
                aria-label="Password"
              />
              <button
                type="button"
                onClick={() =>
                  setUi((prev) => ({
                    ...prev,
                    showPassword: !prev.showPassword,
                  }))
                }
                className="input-eye"
                aria-label={ui.showPassword ? "Hide password" : "Show password"}
              >
                {ui.showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {ui.touched.password && ui.errors.password && (
              <p
                className="text-xs text-red-500 mt-[-8px] mb-2 flex items-center gap-1"
                role="alert"
              >
                <AlertCircle size={12} className="flex-shrink-0" />
                {ui.errors.password}
              </p>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="row-options">
              <label className="remember-me">
                <div
                  className={`checkbox ${formData.rememberMe ? "checked" : ""}`}
                  aria-hidden="true"
                >
                  {formData.rememberMe && (
                    <CheckCircle size={12} className="text-white" />
                  )}
                </div>
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  style={{ display: "none" }}
                  aria-label="Remember me on this device"
                />
                <span
                  style={{
                    fontSize: "clamp(12px, 3vw, 13px)",
                    color: isDark ? "#e2e8f0" : "#0f172a",
                  }}
                >
                  Remember me
                </span>
              </label>

              <Link to="/forgot-password" className="forgot-link">
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="login-btn"
              disabled={loading || !isFormValid || savingDevice}
              aria-busy={loading || savingDevice}
            >
              {loading ? (
                <>
                  <div className="spinner" />
                  Signing in...
                </>
              ) : savingDevice ? (
                <>
                  <div className="spinner" />
                  Securing device...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div
            className="divider"
            role="separator"
            aria-label="Or continue with"
          >
            <div className="divider-line" />
            <span>OR</span>
            <div className="divider-line" />
          </div>

          {/* Social Login */}
          <div
            className="social-grid"
            role="group"
            aria-label="Social login options"
          >
            {SOCIAL_PROVIDERS.map((provider) => {
              const Icon = provider.icon;
              return (
                <button
                  key={provider.id}
                  onClick={() => handleSocialLogin(provider.id)}
                  className="social-btn"
                  disabled={loading}
                  aria-label={`Sign in with ${provider.name}`}
                >
                  <Icon
                    size={20}
                    className="social-icon"
                    style={{ color: provider.color }}
                    aria-hidden="true"
                  />
                  <span className="social-label">{provider.name}</span>
                </button>
              );
            })}
          </div>

          {/* Trust Badges */}
          <div className="trust-badges" aria-label="Security features">
            {TRUST_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.id} className="trust-badge">
                  <div className="trust-icon" aria-hidden="true">
                    <Icon size={16} />
                  </div>
                  <div className="trust-label">{badge.label}</div>
                  <div className="trust-desc">{badge.description}</div>
                </div>
              );
            })}
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="signup-link">
              New to StyleSphere?{" "}
              <Link
                to="/signup"
                className="inline-flex items-center gap-1 font-medium"
                style={{ color: "#2563eb" }}
              >
                Create account
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </div>

          {/* Terms */}
          <p className="terms-text">
            By continuing, you agree to our{" "}
            <Link
              to="/terms"
              className="hover:underline"
              style={{ color: "#2563eb" }}
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy"
              className="hover:underline"
              style={{ color: "#2563eb" }}
            >
              Privacy Policy
            </Link>
          </p>

          {/* Help Section */}
          <div className="help-section">
            <button
              onClick={() =>
                setUi((prev) => ({ ...prev, showHelp: !prev.showHelp }))
              }
              className="help-link"
              style={{ width: "100%", justifyContent: "center" }}
              aria-expanded={ui.showHelp}
              aria-controls="help-content"
            >
              <HelpCircle size={14} aria-hidden="true" />
              Need help signing in?
            </button>

            <AnimatePresence>
              {ui.showHelp && (
                <motion.div
                  id="help-content"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <Link to="/help" className="help-link block mb-2">
                      <Globe size={12} aria-hidden="true" />
                      Visit Help Center
                    </Link>
                    <Link to="/contact" className="help-link block">
                      <Mail size={12} aria-hidden="true" />
                      Contact Support
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Demo Accounts (Development Only) */}
          {ui.showDemoAccounts && (
            <div
              className="demo-section"
              aria-label="Demo accounts for testing"
            >
              <div className="demo-title">
                <Zap
                  size={14}
                  className="text-yellow-500 flex-shrink-0"
                  aria-hidden="true"
                />
                <span>Demo Accounts (Development)</span>
              </div>
              <div className="demo-grid">
                {DEMO_ACCOUNTS.map((account) => (
                  <button
                    key={account.role}
                    onClick={() =>
                      handleDemoLogin(account.email, account.password)
                    }
                    className="demo-btn"
                    aria-label={`Login as ${account.role}: ${account.email}`}
                  >
                    <div className="demo-role">
                      <span aria-hidden="true">{account.icon}</span>
                      <span>{account.role}</span>
                    </div>
                    <div className="demo-badge">{account.badge}</div>
                    <div className="demo-email">{account.email}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2FA Modal */}
      <AnimatePresence>
        {ui.showTwoFactor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setUi((prev) => ({ ...prev, showTwoFactor: false }))}
            role="dialog"
            aria-modal="true"
            aria-labelledby="2fa-title"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="modal-close"
                onClick={() =>
                  setUi((prev) => ({ ...prev, showTwoFactor: false }))
                }
                aria-label="Close two-factor authentication dialog"
              >
                <X size={18} />
              </button>

              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                  <Fingerprint
                    className="w-8 h-8 text-orange-500"
                    aria-hidden="true"
                  />
                </div>
                <h3 id="2fa-title" className="text-xl font-bold mb-2">
                  Two-Factor Authentication
                </h3>
                <p className="text-sm text-gray-500">
                  Enter the verification code sent to
                </p>
                <p className="text-sm font-medium text-orange-500 mt-1">
                  {getMaskedEmail()}
                </p>
              </div>

              {/* Method Tabs */}
              <div
                className="method-tabs"
                role="tablist"
                aria-label="Two-factor authentication methods"
              >
                {["authenticator", "sms", "email"].map((method) => (
                  <button
                    key={method}
                    role="tab"
                    aria-selected={ui.twoFactorMethod === method}
                    onClick={() =>
                      setUi((prev) => ({ ...prev, twoFactorMethod: method }))
                    }
                    className={`method-tab ${ui.twoFactorMethod === method ? "active" : ""}`}
                  >
                    {method === "authenticator" && "Authenticator"}
                    {method === "sms" && "SMS"}
                    {method === "email" && "Email"}
                  </button>
                ))}
              </div>

              {/* Error Message */}
              {ui.errors.twoFactor && (
                <div
                  className="error-message"
                  style={{ marginBottom: 16 }}
                  role="alert"
                >
                  <AlertCircle
                    size={14}
                    className="flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{ui.errors.twoFactor}</span>
                </div>
              )}

              {/* OTP Input */}
              <form onSubmit={handleTwoFactorVerify}>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={6}
                  value={ui.twoFactorCode}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
                    setUi((prev) => ({
                      ...prev,
                      twoFactorCode: value,
                      errors: { ...prev.errors, twoFactor: "" },
                    }));
                  }}
                  placeholder="000000"
                  className="otp-input"
                  autoFocus
                  aria-label="Enter 6-digit verification code"
                  autoComplete="one-time-code"
                />

                {/* Timer */}
                <div className="flex items-center justify-center gap-2 mb-4 text-sm text-gray-500">
                  <Clock size={14} aria-hidden="true" />
                  <span>Code expires in 5:00</span>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setUi((prev) => ({ ...prev, showTwoFactor: false }))
                    }
                    className="flex-1 py-3 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition min-h-[48px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={ui.twoFactorCode.length !== 6 || loading}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl transition disabled:opacity-50 min-h-[48px]"
                  >
                    {loading ? <div className="spinner mx-auto" /> : "Verify"}
                  </button>
                </div>
              </form>

              {/* Help Link */}
              <p className="mt-4 text-center text-xs text-gray-500">
                <Link
                  to="/2fa-help"
                  className="text-orange-500 hover:underline"
                >
                  Having trouble receiving code?
                </Link>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
};

export default LoginPage;
