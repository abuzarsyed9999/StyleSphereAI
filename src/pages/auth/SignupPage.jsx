// src/pages/auth/SignupPage.jsx
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import {
  User,
  Mail,
  Lock,
  Gift,
  Shield,
  Truck,
  ArrowRight,
  CheckCircle,
  Star,
  Sparkles,
  Eye,
  EyeOff,
  AlertCircle,
  Info,
  Award,
  Zap,
  Clock,
  Phone,
  MessageCircle,
  Copy,
  RefreshCw,
  Fingerprint,
  BadgeCheck,
  Crown,
  Package,
  Tag,
  CreditCard,
  Headphones,
  ThumbsUp,
  Timer,
} from "lucide-react";

// Components
import AuthLayout from "./components/AuthLayout";
import Button from "../../components/common/Button";

// Hooks
import { useAuth } from "./hooks/useAuth";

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

// Password strength calculator
const calculatePasswordStrength = (password) => {
  if (!password) return { score: 0, label: "None", color: "#94a3b8" };

  let score = 0;
  if (password.length >= 8) score += 25;
  if (password.length >= 12) score += 10;
  if (/[A-Z]/.test(password)) score += 15;
  if (/[a-z]/.test(password)) score += 15;
  if (/[0-9]/.test(password)) score += 15;
  if (/[!@#$%^&*]/.test(password)) score += 20;

  score = Math.min(score, 100);

  if (score >= 80) return { score, label: "Very Strong", color: "#10b981" };
  if (score >= 60) return { score, label: "Strong", color: "#3b82f6" };
  if (score >= 40) return { score, label: "Good", color: "#eab308" };
  if (score >= 20) return { score, label: "Fair", color: "#f97316" };
  return { score, label: "Weak", color: "#ef4444" };
};

// Membership benefits
const MEMBERSHIP_BENEFITS = [
  {
    id: "free_delivery",
    icon: Truck,
    title: "Free Delivery",
    description: "On orders above ₹499",
    highlight: "No minimum order fee",
    color: "#e85d04",
    bgColor: "rgba(232, 93, 4, 0.1)",
    badge: "POPULAR",
  },
  {
    id: "welcome_gift",
    icon: Gift,
    title: "Welcome Gift",
    description: "₹200 signup bonus",
    highlight: "Instant credit",
    color: "#2ecc71",
    bgColor: "rgba(46, 204, 113, 0.1)",
    badge: "NEW",
  },
  {
    id: "buyer_protection",
    icon: Shield,
    title: "Buyer Protection",
    description: "100% secure shopping",
    highlight: "Money-back guarantee",
    color: "#3498db",
    bgColor: "rgba(52, 152, 219, 0.1)",
    badge: "SAFE",
  },
  {
    id: "early_access",
    icon: Star,
    title: "Early Access",
    description: "To sales & launches",
    highlight: "24h before public",
    color: "#f1c40f",
    bgColor: "rgba(241, 196, 15, 0.1)",
    badge: "EXCLUSIVE",
  },
  {
    id: "returns",
    icon: Package,
    title: "Easy Returns",
    description: "30-day return policy",
    highlight: "Free pickup",
    color: "#9b59b6",
    bgColor: "rgba(155, 89, 182, 0.1)",
    badge: "FLEXIBLE",
  },
  {
    id: "support",
    icon: Headphones,
    title: "24/7 Support",
    description: "Round the clock help",
    highlight: "Instant chat support",
    color: "#e67e22",
    bgColor: "rgba(230, 126, 34, 0.1)",
    badge: "LIVE",
  },
];

// Social providers
const SOCIAL_PROVIDERS = [
  { id: "google", name: "Google", icon: Mail, color: "#DB4437" },
  { id: "facebook", name: "Facebook", icon: Mail, color: "#4267B2" },
  { id: "apple", name: "Apple", icon: Mail, color: "#000000" },
  { id: "twitter", name: "Twitter", icon: Mail, color: "#1DA1F2" },
];

// Trust indicators
const TRUST_INDICATORS = [
  { icon: Shield, label: "100% Secure", color: "#10b981" },
  { icon: Truck, label: "Free Shipping*", color: "#3b82f6" },
  { icon: Star, label: "4.5 ★ Trustpilot", color: "#eab308" },
  { icon: CreditCard, label: "Secure Payments", color: "#8b5cf6" },
];

const SignupPage = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { signup, loading, error: authError } = useAuth();

  // Refs
  const nameInputRef = useRef(null);
  const formRef = useRef(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
    newsletter: true,
  });

  // UI state
  const [ui, setUi] = useState({
    step: 1, // 1: signup, 2: verify, 3: success
    showPassword: false,
    showConfirmPassword: false,
    errors: {},
    touched: {},
    loading: false,
    success: "",
    error: "",
    showBenefits: false,
    selectedBenefits: [],
    emailVerified: false,
    showOtpModal: false,
    otpCode: ["", "", "", "", "", ""],
    timer: 30,
    canResend: false,
    verificationMethod: "email", // email, sms
    generatedPassword: "",
    copySuccess: false,
    passwordFocused: false,
    showPasswordTips: false,
  });

  // OTP Refs
  const otpRefs = useRef([]);

  // Password strength
  const strength = useMemo(
    () => calculatePasswordStrength(formData.password),
    [formData.password],
  );

  // Validation
  const validateName = useCallback((name) => {
    if (!name) return "Name is required";
    if (name.length < 2) return "Name must be at least 2 characters";
    if (name.length > 50) return "Name is too long";
    if (!/^[a-zA-Z\s]*$/.test(name)) return "Name can only contain letters";
    return "";
  }, []);

  const validateEmail = useCallback((email) => {
    if (!email) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Please enter a valid email address";
    }
    return "";
  }, []);

  const validatePhone = useCallback((phone) => {
    if (!phone) return "Phone number is required";
    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      return "Enter a valid 10-digit number";
    }
    return "";
  }, []);

  const validatePassword = useCallback((password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    if (!/[A-Z]/.test(password)) return "Include at least one uppercase letter";
    if (!/[a-z]/.test(password)) return "Include at least one lowercase letter";
    if (!/[0-9]/.test(password)) return "Include at least one number";
    if (!/[!@#$%^&*]/.test(password))
      return "Include at least one special character";
    return "";
  }, []);

  const validateConfirmPassword = useCallback(
    (confirmPwd) => {
      if (!confirmPwd) return "Please confirm your password";
      if (confirmPwd !== formData.password) return "Passwords do not match";
      return "";
    },
    [formData.password],
  );

  const validateForm = useCallback(() => {
    const newErrors = {};

    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.email);
    const phoneError = validatePhone(formData.phone);
    const passwordError = validatePassword(formData.password);
    const confirmError = validateConfirmPassword(formData.confirmPassword);

    if (nameError) newErrors.name = nameError;
    if (emailError) newErrors.email = emailError;
    if (phoneError) newErrors.phone = phoneError;
    if (passwordError) newErrors.password = passwordError;
    if (confirmError) newErrors.confirmPassword = confirmError;
    if (!formData.agreeToTerms) newErrors.terms = "You must agree to the terms";

    setUi((prev) => ({ ...prev, errors: newErrors }));
    return Object.keys(newErrors).length === 0;
  }, [
    formData,
    validateName,
    validateEmail,
    validatePhone,
    validatePassword,
    validateConfirmPassword,
  ]);

  // Timer effect for OTP
  useEffect(() => {
    let interval;
    if (ui.showOtpModal && ui.timer > 0) {
      interval = setInterval(() => {
        setUi((prev) => ({ ...prev, timer: prev.timer - 1 }));
      }, 1000);
    } else if (ui.timer === 0) {
      setUi((prev) => ({ ...prev, canResend: true }));
    }
    return () => clearInterval(interval);
  }, [ui.showOtpModal, ui.timer]);

  // Auto-focus first OTP input
  useEffect(() => {
    if (ui.showOtpModal) {
      otpRefs.current[0]?.focus();
    }
  }, [ui.showOtpModal]);

  // Auto-focus name input
  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Format phone number
    let formattedValue = value;
    if (name === "phone") {
      formattedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : formattedValue,
    }));

    // Clear error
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

  // Generate strong password
  const generateStrongPassword = useCallback(() => {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "!@#$%^&*";

    let password = "";
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];

    const allChars = uppercase + lowercase + numbers + special;
    for (let i = 4; i < 14; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    password = password
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");

    setFormData((prev) => ({
      ...prev,
      password,
      confirmPassword: password,
    }));

    setUi((prev) => ({
      ...prev,
      generatedPassword: password,
      copySuccess: true,
      showPassword: true,
      showConfirmPassword: true,
    }));

    navigator.clipboard.writeText(password);
    setTimeout(() => setUi((prev) => ({ ...prev, copySuccess: false })), 2000);
  }, []);

  // Copy to clipboard
  const copyToClipboard = useCallback(() => {
    if (formData.password) {
      navigator.clipboard.writeText(formData.password);
      setUi((prev) => ({ ...prev, copySuccess: true }));
      setTimeout(
        () => setUi((prev) => ({ ...prev, copySuccess: false })),
        2000,
      );
    }
  }, [formData.password]);

  // Handle signup
  const handleSignup = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setUi((prev) => ({ ...prev, loading: true, error: "" }));

    try {
      const result = await signup(formData);

      if (result.success) {
        setUi((prev) => ({
          ...prev,
          loading: false,
          showOtpModal: true,
          timer: 60,
          step: 2,
          success: "Verification code sent!",
        }));
        localStorage.setItem("signupEmail", formData.email);
      } else {
        setUi((prev) => ({
          ...prev,
          loading: false,
          error: result.error || "Signup failed. Please try again.",
        }));
      }
    } catch (error) {
      setUi((prev) => ({
        ...prev,
        loading: false,
        error: "Network error. Please check your connection.",
      }));
    }
  };

  // OTP Handlers
  const handleOtpChange = (index, value) => {
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...ui.otpCode];
    newOtp[index] = value;
    setUi((prev) => ({ ...prev, otpCode: newOtp }));

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    setUi((prev) => ({ ...prev, error: "" }));
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !ui.otpCode[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (pasted.length === 6) {
      setUi((prev) => ({ ...prev, otpCode: pasted.split("") }));
      otpRefs.current[5]?.focus();
    }
  };

  const handleOtpVerify = (e) => {
    e.preventDefault();

    const code = ui.otpCode.join("");
    if (code.length !== 6) {
      setUi((prev) => ({ ...prev, error: "Please enter all 6 digits" }));
      return;
    }

    setUi((prev) => ({ ...prev, loading: true, error: "" }));

    // Simulate verification
    setTimeout(() => {
      setUi((prev) => ({
        ...prev,
        loading: false,
        showOtpModal: false,
        emailVerified: true,
        step: 3,
        success: "Email verified successfully!",
      }));

      setTimeout(() => {
        navigate("/login?verified=true");
      }, 2000);
    }, 1500);
  };

  const handleResendOtp = () => {
    setUi((prev) => ({
      ...prev,
      timer: 60,
      canResend: false,
      otpCode: ["", "", "", "", "", ""],
      success: "New code sent!",
    }));
    otpRefs.current[0]?.focus();
    setTimeout(() => setUi((prev) => ({ ...prev, success: "" })), 3000);
  };

  // Toggle benefit
  const toggleBenefit = (index) => {
    setUi((prev) => ({
      ...prev,
      selectedBenefits: prev.selectedBenefits.includes(index)
        ? prev.selectedBenefits.filter((i) => i !== index)
        : [...prev.selectedBenefits, index],
    }));
  };

  // Check if form is valid
  const isFormValid = useMemo(() => {
    return (
      validateName(formData.name) === "" &&
      validateEmail(formData.email) === "" &&
      validatePhone(formData.phone) === "" &&
      validatePassword(formData.password) === "" &&
      validateConfirmPassword(formData.confirmPassword) === "" &&
      formData.agreeToTerms
    );
  }, [
    formData,
    validateName,
    validateEmail,
    validatePhone,
    validatePassword,
    validateConfirmPassword,
  ]);

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join 10M+ shoppers on StyleSphere"
      showLogo={true}
      size="lg"
      className="w-full max-w-3xl mx-auto"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        .signup-page {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
        }

        /* Progress Steps */
        .progress-steps {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
          padding: 0 4px;
        }

        .progress-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .progress-dot {
          width: clamp(28px, 4vw, 32px);
          height: clamp(28px, 4vw, 32px);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(12px, 3vw, 13px);
          font-weight: 600;
          transition: all 0.3s ease;
          background: ${isDark ? "#2d2d44" : "#f1f5f9"};
          color: ${isDark ? "#94a3b8" : "#64748b"};
          border: 2px solid ${isDark ? "#3d3d5c" : "#cbd5e1"};
        }

        .progress-step.active .progress-dot {
          background: #2563eb;
          border-color: #2563eb;
          color: white;
          transform: scale(1.1);
        }

        .progress-step.completed .progress-dot {
          background: #10b981;
          border-color: #10b981;
          color: white;
        }

        .progress-label {
          font-size: 10px;
          font-weight: 500;
          margin-top: 6px;
          color: ${isDark ? "#94a3b8" : "#64748b"};
        }

        .progress-step.active .progress-label {
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
          font-weight: 600;
        }

        .progress-line {
          flex: 1;
          height: 2px;
          background: ${isDark ? "#3d3d5c" : "#cbd5e1"};
          margin: 0 6px;
          position: relative;
          top: -8px;
          transition: background 0.3s ease;
        }

        .progress-line.completed {
          background: #10b981;
        }

        /* Form Grid */
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        @media (max-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Input Wrapper */
        .input-wrapper {
          position: relative;
          margin-bottom: 16px;
        }

        .input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: ${isDark ? "#94a3b8" : "#64748b"};
          pointer-events: none;
        }

        .input-field {
          width: 100%;
          padding: 12px 12px 12px 40px;
          border: 2px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          border-radius: 12px;
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          color: ${isDark ? "#f1f5f9" : "#0f172a"};
          font-size: 14px;
          transition: all 0.2s ease;
          outline: none;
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

        .input-eye {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          cursor: pointer;
          padding: 4px;
        }

        .input-copy {
          position: absolute;
          right: 40px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          cursor: pointer;
          padding: 4px;
        }

        /* Password Strength */
        .strength-meter {
          height: 4px;
          background: ${isDark ? "#2d2d44" : "#e2e8f0"};
          border-radius: 2px;
          overflow: hidden;
          margin: 8px 0 12px;
        }

        .strength-fill {
          height: 100%;
          transition: width 0.3s ease;
        }

        /* Benefits Grid */
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin: 20px 0;
        }

        @media (max-width: 640px) {
          .benefits-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .benefits-grid {
            grid-template-columns: 1fr;
          }
        }

        .benefit-card {
          padding: 16px;
          border-radius: 16px;
          background: ${isDark ? "#2d2d44" : "#f8fafc"};
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .benefit-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px -4px rgba(0, 0, 0, 0.1);
        }

        .benefit-card.selected {
          border-color: ${(props) => props.color};
          background: ${(props) => props.bgColor};
        }

        .benefit-badge {
          position: absolute;
          top: 8px;
          right: 8px;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 8px;
          font-weight: 600;
          background: #2563eb;
          color: white;
        }

        /* Social Grid */
        .social-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          margin: 16px 0;
        }

        @media (max-width: 480px) {
          .social-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .social-btn {
          padding: 10px;
          border-radius: 12px;
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          background: ${isDark ? "#2d2d44" : "#f8fafc"};
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .social-btn:hover {
          border-color: #2563eb;
          background: ${isDark ? "rgba(37, 99, 235, 0.1)" : "#eff6ff"};
        }

        /* Trust Indicators */
        .trust-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
        }

        @media (max-width: 640px) {
          .trust-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: ${isDark ? "#94a3b8" : "#64748b"};
        }

        /* OTP Modal */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 16px;
        }

        .modal-content {
          max-width: 440px;
          width: 100%;
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          border-radius: 24px;
          padding: clamp(24px, 5vw, 32px);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }

        .otp-grid {
          display: flex;
          gap: 8px;
          justify-content: center;
          margin: 24px 0;
        }

        .otp-input {
          width: 48px;
          height: 56px;
          text-align: center;
          font-size: 20px;
          font-weight: 600;
          border: 2px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          border-radius: 12px;
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          color: ${isDark ? "#f1f5f9" : "#0f172a"};
          outline: none;
          transition: all 0.2s ease;
        }

        .otp-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px ${isDark ? "rgba(37, 99, 235, 0.3)" : "rgba(37, 99, 235, 0.1)"};
        }

        .otp-input.filled {
          border-color: #2563eb;
        }

        @media (max-width: 480px) {
          .otp-input {
            width: 40px;
            height: 48px;
            font-size: 18px;
          }
        }

        /* Method Tabs */
        .method-tabs {
          display: flex;
          gap: 8px;
          margin: 16px 0;
        }

        .method-tab {
          flex: 1;
          padding: 10px;
          border-radius: 10px;
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          background: transparent;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 12px;
          font-weight: 500;
          color: ${isDark ? "#94a3b8" : "#64748b"};
        }

        .method-tab.active {
          background: #2563eb;
          border-color: #2563eb;
          color: white;
        }

        /* Buttons */
        .btn {
          width: 100%;
          padding: 14px;
          border-radius: 14px;
          font-size: 14px;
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
          margin: 16px 0;
        }

        .btn:hover:not(:disabled) {
          background: #1d4ed8;
          transform: translateY(-1px);
          box-shadow: 0 8px 16px -4px rgba(37, 99, 235, 0.3);
        }

        .btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .btn-outline {
          background: transparent;
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
        }

        .btn-outline:hover:not(:disabled) {
          background: ${isDark ? "#2d2d44" : "#f8fafc"};
          border-color: #2563eb;
          color: #2563eb;
        }

        /* Alerts */
        .alert {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 16px;
          border-radius: 12px;
          margin-bottom: 16px;
          font-size: 13px;
        }

        .alert.success {
          background: ${isDark ? "rgba(16, 185, 129, 0.1)" : "#f0fdf4"};
          border: 1px solid ${isDark ? "rgba(16, 185, 129, 0.2)" : "#bbf7d0"};
          color: #10b981;
        }

        .alert.error {
          background: ${isDark ? "rgba(239, 68, 68, 0.1)" : "#fef2f2"};
          border: 1px solid ${isDark ? "rgba(239, 68, 68, 0.2)" : "#fecaca"};
          color: #ef4444;
        }

        /* Terms Checkbox */
        .terms-checkbox {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 16px 0;
          cursor: pointer;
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
        }

        .checkbox.checked {
          background: #2563eb;
          border-color: #2563eb;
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
        }
      `}</style>

      <div className="signup-page">
        {/* Progress Steps */}
        <div className="progress-steps">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div
                className={`progress-step ${ui.step >= s ? (ui.step > s ? "completed" : "active") : ""}`}
              >
                <div className="progress-dot">
                  {ui.step > s ? <CheckCircle size={12} /> : s}
                </div>
                <span className="progress-label">
                  {s === 1 && "Details"}
                  {s === 2 && "Verify"}
                  {s === 3 && "Welcome"}
                </span>
              </div>
              {s < 3 && (
                <div
                  className={`progress-line ${ui.step > s ? "completed" : ""}`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Success/Error Messages */}
        <AnimatePresence>
          {ui.success && (
            <motion.div
              variants={animations.slide}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="alert success"
            >
              <CheckCircle size={16} />
              <span>{ui.success}</span>
            </motion.div>
          )}

          {ui.error && (
            <motion.div
              variants={animations.slide}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="alert error"
            >
              <AlertCircle size={16} />
              <span>{ui.error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Email Verified Banner */}
        {ui.emailVerified && (
          <motion.div
            variants={animations.scale}
            initial="hidden"
            animate="visible"
            className="alert success mb-4"
          >
            <BadgeCheck size={18} />
            <div>
              <p className="font-medium">Email verified successfully!</p>
              <p className="text-xs opacity-80">Redirecting to login...</p>
            </div>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {/* Step 1: Signup Form */}
          {ui.step === 1 && (
            <motion.form
              key="signup"
              ref={formRef}
              variants={animations.fade}
              initial="hidden"
              animate="visible"
              exit="exit"
              onSubmit={handleSignup}
            >
              <div className="form-grid">
                {/* Name Field */}
                <div className="input-wrapper">
                  <User size={16} className="input-icon" />
                  <input
                    ref={nameInputRef}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={() => handleBlur("name")}
                    placeholder="Full name"
                    className={`input-field ${ui.errors.name ? "error" : ""}`}
                  />
                </div>
                {ui.touched.name && ui.errors.name && (
                  <p className="text-xs text-red-500 mt-[-12px] flex items-center gap-1">
                    <AlertCircle size={10} />
                    {ui.errors.name}
                  </p>
                )}

                {/* Email Field */}
                <div className="input-wrapper">
                  <Mail size={16} className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur("email")}
                    placeholder="Email address"
                    className={`input-field ${ui.errors.email ? "error" : ""}`}
                  />
                </div>
                {ui.touched.email && ui.errors.email && (
                  <p className="text-xs text-red-500 mt-[-12px] flex items-center gap-1">
                    <AlertCircle size={10} />
                    {ui.errors.email}
                  </p>
                )}

                {/* Phone Field */}
                <div className="input-wrapper">
                  <Phone size={16} className="input-icon" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={() => handleBlur("phone")}
                    placeholder="Phone number"
                    className={`input-field ${ui.errors.phone ? "error" : ""}`}
                  />
                </div>
                {ui.touched.phone && ui.errors.phone && (
                  <p className="text-xs text-red-500 mt-[-12px] flex items-center gap-1">
                    <AlertCircle size={10} />
                    {ui.errors.phone}
                  </p>
                )}

                {/* Password Field */}
                <div className="input-wrapper">
                  <Lock size={16} className="input-icon" />
                  <input
                    type={ui.showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={() => handleBlur("password")}
                    onFocus={() =>
                      setUi((prev) => ({ ...prev, passwordFocused: true }))
                    }
                    placeholder="Password"
                    className={`input-field ${ui.errors.password ? "error" : ""}`}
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
                  >
                    {ui.showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                  {formData.password && (
                    <button
                      type="button"
                      onClick={copyToClipboard}
                      className="input-copy"
                    >
                      {ui.copySuccess ? (
                        <CheckCircle size={14} className="text-green-500" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div className="input-wrapper">
                  <Lock size={16} className="input-icon" />
                  <input
                    type={ui.showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onBlur={() => handleBlur("confirmPassword")}
                    placeholder="Confirm password"
                    className={`input-field ${ui.errors.confirmPassword ? "error" : ""}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setUi((prev) => ({
                        ...prev,
                        showConfirmPassword: !prev.showConfirmPassword,
                      }))
                    }
                    className="input-eye"
                  >
                    {ui.showConfirmPassword ? (
                      <EyeOff size={14} />
                    ) : (
                      <Eye size={14} />
                    )}
                  </button>
                </div>
              </div>

              {/* Password Strength */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">Strength</span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: strength.color }}
                    >
                      {strength.label}
                    </span>
                  </div>
                  <div className="strength-meter">
                    <motion.div
                      className="strength-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${strength.score}%` }}
                      transition={{ duration: 0.3 }}
                      style={{ backgroundColor: strength.color }}
                    />
                  </div>
                </div>
              )}

              {/* Password Errors */}
              {ui.touched.password && ui.errors.password && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle size={10} />
                  {ui.errors.password}
                </p>
              )}
              {ui.touched.confirmPassword && ui.errors.confirmPassword && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  <AlertCircle size={10} />
                  {ui.errors.confirmPassword}
                </p>
              )}

              {/* Generate Password */}
              <button
                type="button"
                onClick={generateStrongPassword}
                className="btn btn-outline mt-2"
              >
                <RefreshCw size={14} />
                Generate Strong Password
              </button>

              {/* Newsletter Option */}
              <label className="terms-checkbox">
                <div
                  className={`checkbox ${formData.newsletter ? "checked" : ""}`}
                >
                  {formData.newsletter && (
                    <CheckCircle size={12} className="text-white" />
                  )}
                </div>
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleChange}
                  style={{ display: "none" }}
                />
                <span
                  style={{
                    fontSize: "12px",
                    color: isDark ? "#e2e8f0" : "#0f172a",
                  }}
                >
                  Keep me updated with offers and trends
                </span>
              </label>

              {/* Terms Agreement */}
              <label className="terms-checkbox">
                <div
                  className={`checkbox ${formData.agreeToTerms ? "checked" : ""}`}
                >
                  {formData.agreeToTerms && (
                    <CheckCircle size={12} className="text-white" />
                  )}
                </div>
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  style={{ display: "none" }}
                />
                <span
                  style={{
                    fontSize: "12px",
                    color: isDark ? "#e2e8f0" : "#0f172a",
                  }}
                >
                  I agree to the{" "}
                  <Link to="/terms" className="text-blue-500 hover:underline">
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-blue-500 hover:underline">
                    Privacy Policy
                  </Link>
                </span>
              </label>
              {ui.errors.terms && (
                <p className="text-xs text-red-500 mt-[-8px] mb-2">
                  {ui.errors.terms}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="btn"
                disabled={loading || !isFormValid}
              >
                {loading ? (
                  <>
                    <div className="spinner" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </motion.form>
          )}

          {/* Step 2: OTP Verification */}
          {ui.step === 2 && (
            <motion.div
              key="verify"
              variants={animations.scale}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                  <Mail className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="text-lg font-bold">Verify your email</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Enter the 6-digit code sent to
                </p>
                <p className="font-medium text-orange-500">
                  {formData.email.replace(/(.{3})(.*)(?=@)/, "$1***")}
                </p>
              </div>

              {/* Method Tabs */}
              <div className="method-tabs">
                {["email", "sms", "whatsapp"].map((method) => (
                  <button
                    key={method}
                    onClick={() =>
                      setUi((prev) => ({ ...prev, verificationMethod: method }))
                    }
                    className={`method-tab ${ui.verificationMethod === method ? "active" : ""}`}
                  >
                    {method === "email" && "Email"}
                    {method === "sms" && "SMS"}
                    {method === "whatsapp" && "WhatsApp"}
                  </button>
                ))}
              </div>

              {/* OTP Input */}
              <div className="otp-grid">
                {ui.otpCode.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (otpRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    onPaste={index === 0 ? handleOtpPaste : undefined}
                    className={`otp-input ${digit ? "filled" : ""}`}
                  />
                ))}
              </div>

              {/* Timer & Resend */}
              <div className="text-center mb-4">
                {ui.timer > 0 ? (
                  <p className="text-sm text-gray-500">
                    Resend code in{" "}
                    <span className="font-medium">{ui.timer}s</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                  >
                    Resend Code
                  </button>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setUi((prev) => ({ ...prev, step: 1 }))}
                  className="btn btn-outline"
                >
                  Back
                </button>
                <button
                  onClick={handleOtpVerify}
                  disabled={loading || ui.otpCode.join("").length !== 6}
                  className="btn"
                >
                  {loading ? <div className="spinner" /> : "Verify"}
                </button>
              </div>

              <p className="text-center text-xs text-gray-500 mt-4">
                Didn't receive? Check spam folder or{" "}
                <button className="text-orange-500 hover:underline">
                  try another method
                </button>
              </p>
            </motion.div>
          )}

          {/* Step 3: Success & Benefits */}
          {ui.step === 3 && (
            <motion.div
              key="success"
              variants={animations.scale}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Crown className="w-10 h-10 text-yellow-500" />
              </div>

              <h2 className="text-2xl font-bold mb-2">
                Welcome to StyleSphere! 🎉
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Your account has been created successfully
              </p>

              {/* Benefits Showcase */}
              <div className="benefits-grid">
                {MEMBERSHIP_BENEFITS.slice(0, 6).map((benefit, idx) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.id}
                      className="benefit-card"
                      onClick={() => toggleBenefit(idx)}
                    >
                      {benefit.badge && (
                        <span className="benefit-badge">{benefit.badge}</span>
                      )}
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className="p-2 rounded-lg"
                          style={{ background: benefit.bgColor }}
                        >
                          <Icon size={16} style={{ color: benefit.color }} />
                        </div>
                        <span className="font-medium text-sm">
                          {benefit.title}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mb-1">
                        {benefit.description}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {benefit.highlight}
                      </p>
                    </div>
                  );
                })}
              </div>

              <Link to="/login" className="btn" style={{ marginTop: 16 }}>
                Continue to Login
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Divider */}
        {ui.step === 1 && (
          <>
            <div className="divider">
              <div className="divider-line" />
              <span>OR</span>
              <div className="divider-line" />
            </div>

            {/* Social Login */}
            <div className="social-grid">
              {SOCIAL_PROVIDERS.map((provider) => {
                const Icon = provider.icon;
                return (
                  <button
                    key={provider.id}
                    onClick={() => console.log(`${provider.id} login`)}
                    className="social-btn"
                  >
                    <Icon size={16} style={{ color: provider.color }} />
                    <span className="text-xs font-medium">{provider.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Benefits Preview */}
            <div
              className="benefits-grid"
              style={{ cursor: "pointer", marginTop: 16 }}
              onClick={() =>
                setUi((prev) => ({ ...prev, showBenefits: !prev.showBenefits }))
              }
            >
              {MEMBERSHIP_BENEFITS.slice(0, 3).map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.id} className="benefit-card">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon size={14} style={{ color: benefit.color }} />
                      <span className="text-xs font-medium">
                        {benefit.title}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Already have account */}
            <p className="text-center text-sm mt-4 text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-orange-500 hover:text-orange-600 font-medium"
              >
                Sign in
                <ArrowRight size={14} className="inline ml-1" />
              </Link>
            </p>
          </>
        )}

        {/* Trust Indicators */}
        <div className="trust-grid">
          {TRUST_INDICATORS.map((indicator) => {
            const Icon = indicator.icon;
            return (
              <div key={indicator.label} className="trust-item">
                <Icon size={14} style={{ color: indicator.color }} />
                <span>{indicator.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignupPage;
