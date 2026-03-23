// src/pages/auth/ForgotPasswordPage.jsx
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import {
  Mail,
  Smartphone,
  Phone,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Shield,
  Lock,
  Eye,
  EyeOff,
  Clock,
  Key,
  Fingerprint,
  RefreshCw,
  Copy,
  Check,
  AlertTriangle,
  Info,
  Globe,
  HelpCircle,
} from "lucide-react";
import AuthLayout from "./components/AuthLayout";
import { useAuth } from "./hooks/useAuth";

// Professional animations
const animations = {
  fade: {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: { duration: 0.2 },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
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
  if (!password) return 0;

  let score = 0;
  // Length check
  if (password.length >= 8) score += 25;
  if (password.length >= 12) score += 5;

  // Character variety
  if (/[A-Z]/.test(password)) score += 15;
  if (/[a-z]/.test(password)) score += 15;
  if (/[0-9]/.test(password)) score += 15;
  if (/[^A-Za-z0-9]/.test(password)) score += 20;

  // Patterns
  if (/(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9])/.test(password))
    score += 5;

  return Math.min(score, 100);
};

const getStrengthMetadata = (score) => {
  if (score < 30) return { label: "Very Weak", color: "#ef4444", level: 1 };
  if (score < 50) return { label: "Weak", color: "#f97316", level: 2 };
  if (score < 70) return { label: "Fair", color: "#eab308", level: 3 };
  if (score < 85) return { label: "Good", color: "#3b82f6", level: 4 };
  return { label: "Strong", color: "#10b981", level: 5 };
};

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark } = useTheme();
  const { forgotPassword, verifyOTP, resetPassword } = useAuth();

  // Refs
  const otpRefs = useRef([]);
  const formRef = useRef(null);
  const emailInputRef = useRef(null);

  // State
  const [form, setForm] = useState({
    email: "",
    phone: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const [ui, setUi] = useState({
    step: 1, // 1: request, 2: verify, 3: new password, 4: success
    method: "email",
    loading: false,
    showPassword: false,
    errors: {},
    success: "",
    error: "",
    timer: 0,
    canResend: false,
    attempts: 0,
    lastAttempt: null,
    generatedPassword: "",
    showPasswordTips: false,
    copySuccess: false,
  });

  // Get email from URL params (if coming from reset link)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const email = params.get("email");
    if (email) {
      setForm((prev) => ({ ...prev, email }));
      setUi((prev) => ({ ...prev, step: 3 })); // Direct to password reset
    }
  }, [location]);

  // Timer management
  useEffect(() => {
    if (ui.timer <= 0) {
      setUi((prev) => ({ ...prev, canResend: true }));
      return;
    }

    const interval = setInterval(() => {
      setUi((prev) => ({ ...prev, timer: prev.timer - 1 }));
    }, 1000);

    return () => clearInterval(interval);
  }, [ui.timer]);

  // Auto-focus management
  useEffect(() => {
    if (ui.step === 1 && ui.method === "email") {
      emailInputRef.current?.focus();
    }
    if (ui.step === 2) {
      otpRefs.current[0]?.focus();
    }
  }, [ui.step, ui.method]);

  // Password strength
  const passwordStrength = useMemo(
    () => calculatePasswordStrength(form.newPassword),
    [form.newPassword],
  );

  const strengthMeta = useMemo(
    () => getStrengthMetadata(passwordStrength),
    [passwordStrength],
  );

  // Validation rules
  const validators = {
    email: (value) => {
      if (!value) return "Email address is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return "Please enter a valid email address (e.g., name@domain.com)";
      if (value.length > 254) return "Email address is too long";
      return "";
    },

    phone: (value) => {
      if (!value) return "Mobile number is required";
      if (!/^[6-9][0-9]{9}$/.test(value))
        return "Please enter a valid 10-digit Indian mobile number";
      return "";
    },

    password: (value) => {
      if (!value) return "Password is required";
      if (value.length < 8) return "Password must be at least 8 characters";
      if (!/[A-Z]/.test(value))
        return "Include at least one uppercase letter (A-Z)";
      if (!/[a-z]/.test(value))
        return "Include at least one lowercase letter (a-z)";
      if (!/[0-9]/.test(value)) return "Include at least one number (0-9)";
      if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value))
        return "Include at least one special character";
      return "";
    },

    confirmPassword: (value, allValues) => {
      if (!value) return "Please confirm your password";
      if (value !== allValues.newPassword) return "Passwords do not match";
      return "";
    },

    otp: (otpArray) => {
      if (otpArray.some((d) => !d)) return "Please enter all 6 digits";
      return "";
    },
  };

  // Method configurations
  const methods = [
    {
      id: "email",
      label: "Email",
      icon: Mail,
      hint: "Reset link sent to your inbox",
      placeholder: "you@example.com",
      type: "email",
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    {
      id: "sms",
      label: "SMS",
      icon: Smartphone,
      hint: "OTP via text message",
      placeholder: "98765 43210",
      type: "tel",
      pattern: /^[6-9][0-9]{9}$/,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      icon: Phone,
      hint: "OTP on WhatsApp",
      placeholder: "98765 43210",
      type: "tel",
      pattern: /^[6-9][0-9]{9}$/,
    },
  ];

  // Generate strong password
  const generateStrongPassword = useCallback(() => {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "!@#$%^&*()_+";

    let password = "";
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];

    // Add random characters to reach 12-16 length
    const allChars = uppercase + lowercase + numbers + special;
    const length = Math.floor(Math.random() * 5) + 12; // 12-16 chars

    for (let i = 4; i < length; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Shuffle
    password = password
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");

    setForm((prev) => ({
      ...prev,
      newPassword: password,
      confirmPassword: password,
    }));
    setUi((prev) => ({ ...prev, generatedPassword: password }));

    // Auto-copy to clipboard
    navigator.clipboard.writeText(password);
    setUi((prev) => ({ ...prev, copySuccess: true }));
    setTimeout(() => setUi((prev) => ({ ...prev, copySuccess: false })), 2000);
  }, []);

  // Copy password to clipboard
  const copyToClipboard = useCallback(() => {
    if (form.newPassword) {
      navigator.clipboard.writeText(form.newPassword);
      setUi((prev) => ({ ...prev, copySuccess: true }));
      setTimeout(
        () => setUi((prev) => ({ ...prev, copySuccess: false })),
        2000,
      );
    }
  }, [form.newPassword]);

  // Rate limiting check
  const checkRateLimit = useCallback(() => {
    const now = Date.now();
    const { attempts, lastAttempt } = ui;

    if (attempts >= 3 && lastAttempt && now - lastAttempt < 300000) {
      const waitMinutes = Math.ceil((300000 - (now - lastAttempt)) / 60000);
      return `Too many attempts. Please wait ${waitMinutes} minute${waitMinutes > 1 ? "s" : ""}.`;
    }
    return null;
  }, [ui]);

  // Step 1: Request reset
  const handleRequest = async (e) => {
    e.preventDefault();

    // Rate limiting
    const rateLimitError = checkRateLimit();
    if (rateLimitError) {
      setUi((prev) => ({ ...prev, error: rateLimitError }));
      return;
    }

    const isEmail = ui.method === "email";
    const value = isEmail ? form.email : form.phone;
    const key = isEmail ? "email" : "phone";

    // Validate
    const error = validators[key](value);
    if (error) {
      setUi((prev) => ({
        ...prev,
        errors: { ...prev.errors, [key]: error },
        error: "",
      }));
      return;
    }

    setUi((prev) => ({ ...prev, loading: true, error: "" }));

    try {
      const result = await forgotPassword(value, ui.method);

      if (result.success) {
        setUi((prev) => ({
          ...prev,
          step: 2,
          loading: false,
          timer: 60,
          success: `Verification code sent to ${isEmail ? form.email : form.phone}`,
          attempts: prev.attempts + 1,
          lastAttempt: Date.now(),
        }));

        // Clear success message after 5 seconds
        setTimeout(() => {
          setUi((prev) => ({ ...prev, success: "" }));
        }, 5000);
      } else {
        setUi((prev) => ({
          ...prev,
          loading: false,
          error:
            result.error ||
            "Failed to send verification code. Please try again.",
        }));
      }
    } catch (error) {
      setUi((prev) => ({
        ...prev,
        loading: false,
        error: "Network error. Please check your connection and try again.",
      }));
    }
  };

  // Step 2: Verify OTP
  const handleVerify = async (e) => {
    e.preventDefault();

    const error = validators.otp(otp);
    if (error) {
      setUi((prev) => ({ ...prev, error }));
      return;
    }

    setUi((prev) => ({ ...prev, loading: true, error: "" }));

    try {
      const result = await verifyOTP(
        ui.method === "email" ? form.email : form.phone,
        otp.join(""),
        ui.method,
      );

      if (result.success) {
        setUi((prev) => ({
          ...prev,
          step: 3,
          loading: false,
          success: "Identity verified successfully",
        }));
        setTimeout(() => setUi((prev) => ({ ...prev, success: "" })), 3000);
      } else {
        setUi((prev) => ({
          ...prev,
          loading: false,
          error: result.error || "Invalid verification code. Please try again.",
        }));
      }
    } catch (error) {
      setUi((prev) => ({
        ...prev,
        loading: false,
        error: "Verification failed. Please try again.",
      }));
    }
  };

  // Step 3: Reset password
  const handleReset = async (e) => {
    e.preventDefault();

    // Validate password
    const passwordError = validators.password(form.newPassword);
    if (passwordError) {
      setUi((prev) => ({
        ...prev,
        errors: { ...prev.errors, newPassword: passwordError },
      }));
      return;
    }

    // Validate confirmation
    const confirmError = validators.confirmPassword(form.confirmPassword, form);
    if (confirmError) {
      setUi((prev) => ({
        ...prev,
        errors: { ...prev.errors, confirmPassword: confirmError },
      }));
      return;
    }

    setUi((prev) => ({ ...prev, loading: true, error: "" }));

    try {
      const result = await resetPassword(
        ui.method === "email" ? form.email : form.phone,
        form.newPassword,
        otp.join(""),
      );

      if (result.success) {
        setUi((prev) => ({
          ...prev,
          step: 4,
          loading: false,
          success: "Password updated successfully",
        }));
      } else {
        setUi((prev) => ({
          ...prev,
          loading: false,
          error: result.error || "Failed to reset password. Please try again.",
        }));
      }
    } catch (error) {
      setUi((prev) => ({
        ...prev,
        loading: false,
        error: "Network error. Please try again.",
      }));
    }
  };

  // Resend OTP
  const handleResend = async () => {
    if (!ui.canResend) return;

    setUi((prev) => ({ ...prev, loading: true, error: "" }));

    try {
      const result = await forgotPassword(
        ui.method === "email" ? form.email : form.phone,
        ui.method,
      );

      if (result.success) {
        setUi((prev) => ({
          ...prev,
          loading: false,
          timer: 60,
          canResend: false,
          success: "Code resent successfully",
        }));
        setTimeout(() => setUi((prev) => ({ ...prev, success: "" })), 3000);
      } else {
        setUi((prev) => ({
          ...prev,
          loading: false,
          error: result.error || "Failed to resend code",
        }));
      }
    } catch (error) {
      setUi((prev) => ({
        ...prev,
        loading: false,
        error: "Failed to resend code. Please try again.",
      }));
    }
  };

  // OTP handlers
  const handleOtpChange = (index, value) => {
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    setUi((prev) => ({ ...prev, error: "" }));
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (pastedData.length === 6) {
      setOtp(pastedData.split(""));
      otpRefs.current[5]?.focus();
    }
  };

  const currentMethod = methods.find((m) => m.id === ui.method);
  const maskedContact = useMemo(() => {
    if (ui.method === "email") {
      const [user, domain] = form.email.split("@");
      return `${user?.slice(0, 3)}***@${domain}`;
    }
    return `+91 ${form.phone?.slice(0, 3)}****${form.phone?.slice(-2)}`;
  }, [form.email, form.phone, ui.method]);

  // Step titles and subtitles
  const stepContent = {
    1: {
      title: "Reset your password",
      subtitle: "Choose how you'd like to receive your verification code",
    },
    2: {
      title: "Verify your identity",
      subtitle: `Enter the 6-digit code sent to ${maskedContact}`,
    },
    3: {
      title: "Create new password",
      subtitle: "Your new password must be different from previous passwords",
    },
    4: {
      title: "Password updated!",
      subtitle: "Your password has been successfully changed",
    },
  };

  return (
    <AuthLayout showLogo size="md" className="w-full max-w-md mx-auto">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .fp-page {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .fp-card {
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          border: 1px solid ${isDark ? "#2d2d44" : "#e2e8f0"};
          border-radius: 20px;
          padding: clamp(24px, 5vw, 40px);
          box-shadow: ${
            isDark
              ? "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)"
              : "0 20px 40px -12px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.05)"
          };
          transition: all 0.3s ease;
        }

        /* Progress Steps */
        .fp-progress {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
          position: relative;
        }

        .fp-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .fp-step-dot {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 600;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: ${isDark ? "#2d2d44" : "#f1f5f9"};
          color: ${isDark ? "#94a3b8" : "#64748b"};
          border: 2px solid ${isDark ? "#3d3d5c" : "#cbd5e1"};
        }

        .fp-step.active .fp-step-dot {
          background: #2563eb;
          border-color: #2563eb;
          color: white;
          transform: scale(1.1);
        }

        .fp-step.completed .fp-step-dot {
          background: #10b981;
          border-color: #10b981;
          color: white;
        }

        .fp-step-label {
          font-size: 11px;
          font-weight: 500;
          margin-top: 6px;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          transition: color 0.3s ease;
        }

        .fp-step.active .fp-step-label,
        .fp-step.completed .fp-step-label {
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
        }

        .fp-connector {
          flex: 1;
          height: 2px;
          background: ${isDark ? "#3d3d5c" : "#cbd5e1"};
          margin: 0 8px;
          position: relative;
          top: -8px;
          transition: background 0.3s ease;
        }

        .fp-connector.completed {
          background: #10b981;
        }

        /* Headings */
        .fp-title {
          font-size: clamp(20px, 4vw, 24px);
          font-weight: 700;
          color: ${isDark ? "#f1f5f9" : "#0f172a"};
          margin-bottom: 6px;
          line-height: 1.3;
        }

        .fp-subtitle {
          font-size: clamp(13px, 3vw, 14px);
          color: ${isDark ? "#94a3b8" : "#64748b"};
          margin-bottom: 24px;
          line-height: 1.5;
        }

        /* Method Tabs */
        .fp-methods {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-bottom: 24px;
        }

        .fp-method {
          padding: 12px 8px;
          border-radius: 12px;
          background: ${isDark ? "#2d2d44" : "#f8fafc"};
          border: 2px solid transparent;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .fp-method:hover {
          border-color: #2563eb40;
          background: ${isDark ? "#353556" : "#f1f5f9"};
        }

        .fp-method.selected {
          border-color: #2563eb;
          background: ${isDark ? "#2563eb20" : "#eff6ff"};
        }

        .fp-method-icon {
          color: ${ui.method === "email" ? "#2563eb" : isDark ? "#94a3b8" : "#64748b"};
          transition: color 0.2s ease;
        }

        .fp-method.selected .fp-method-icon {
          color: #2563eb;
        }

        .fp-method-label {
          font-size: 12px;
          font-weight: 600;
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
        }

        .fp-method-hint {
          font-size: 10px;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          display: none;
        }

        @media (min-width: 640px) {
          .fp-method-hint {
            display: block;
          }
        }

        /* Form Fields */
        .fp-field {
          margin-bottom: 20px;
        }

        .fp-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
          margin-bottom: 6px;
        }

        .fp-label span {
          color: #ef4444;
          margin-left: 4px;
        }

        .fp-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .fp-input-icon {
          position: absolute;
          left: 12px;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          pointer-events: none;
        }

        .fp-input {
          width: 100%;
          padding: 12px 12px 12px 40px;
          border: 2px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          border-radius: 12px;
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          color: ${isDark ? "#f1f5f9" : "#0f172a"};
          font-size: 14px;
          font-family: inherit;
          transition: all 0.2s ease;
          outline: none;
        }

        .fp-input:hover {
          border-color: #2563eb80;
        }

        .fp-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px ${isDark ? "rgba(37, 99, 235, 0.3)" : "rgba(37, 99, 235, 0.1)"};
        }

        .fp-input.error {
          border-color: #ef4444;
        }

        .fp-input.error:focus {
          box-shadow: 0 0 0 3px ${isDark ? "rgba(239, 68, 68, 0.3)" : "rgba(239, 68, 68, 0.1)"};
        }

        .fp-eye {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          transition: color 0.2s ease;
        }

        .fp-eye:hover {
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
        }

        /* OTP Input */
        .fp-otp {
          display: flex;
          gap: 8px;
          justify-content: center;
          margin: 24px 0 16px;
        }

        .fp-otp-input {
          width: 48px;
          height: 56px;
          text-align: center;
          font-size: 24px;
          font-weight: 700;
          border: 2px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
          border-radius: 12px;
          background: ${isDark ? "#1e1e2f" : "#ffffff"};
          color: ${isDark ? "#f1f5f9" : "#0f172a"};
          transition: all 0.2s ease;
          outline: none;
        }

        .fp-otp-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px ${isDark ? "rgba(37, 99, 235, 0.3)" : "rgba(37, 99, 235, 0.1)"};
        }

        .fp-otp-input.filled {
          border-color: #2563eb;
        }

        @media (max-width: 480px) {
          .fp-otp-input {
            width: 40px;
            height: 48px;
            font-size: 20px;
          }
        }

        /* Password Strength */
        .fp-strength {
          margin-top: 8px;
        }

        .fp-strength-meter {
          height: 4px;
          background: ${isDark ? "#2d2d44" : "#e2e8f0"};
          border-radius: 2px;
          overflow: hidden;
          margin: 8px 0 12px;
        }

        .fp-strength-fill {
          height: 100%;
          transition: width 0.3s ease, background 0.3s ease;
        }

        .fp-criteria {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
          margin-top: 12px;
        }

        .fp-criterion {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          transition: color 0.2s ease;
        }

        .fp-criterion.met {
          color: #10b981;
        }

        .fp-criterion-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: ${isDark ? "#3d3d5c" : "#cbd5e1"};
          transition: background 0.2s ease;
        }

        .fp-criterion.met .fp-criterion-dot {
          background: #10b981;
        }

        /* Generate Password */
        .fp-generate {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 16px 0;
          padding: 12px;
          border-radius: 12px;
          background: ${isDark ? "#2563eb10" : "#eff6ff"};
          border: 1px dashed #2563eb40;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .fp-generate:hover {
          background: ${isDark ? "#2563eb20" : "#dbeafe"};
          border-color: #2563eb80;
        }

        .fp-generate-icon {
          color: #2563eb;
        }

        .fp-generate-text {
          flex: 1;
          font-size: 13px;
          font-weight: 500;
          color: #2563eb;
        }

        /* Buttons */
        .fp-button {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          font-family: inherit;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s ease;
          background: #2563eb;
          color: white;
        }

        .fp-button:hover:not(:disabled) {
          background: #1d4ed8;
          transform: translateY(-1px);
        }

        .fp-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .fp-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .fp-button-secondary {
          background: transparent;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          border: 1px solid ${isDark ? "#3d3d5c" : "#e2e8f0"};
        }

        .fp-button-secondary:hover:not(:disabled) {
          background: ${isDark ? "#2d2d44" : "#f8fafc"};
          color: ${isDark ? "#e2e8f0" : "#0f172a"};
          border-color: #2563eb;
        }

        /* Alerts */
        .fp-alert {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 16px;
          border-radius: 12px;
          margin-bottom: 20px;
          font-size: 13px;
          line-height: 1.5;
        }

        .fp-alert.success {
          background: ${isDark ? "#10b98120" : "#f0fdf4"};
          border: 1px solid ${isDark ? "#10b98140" : "#86efac"};
          color: ${isDark ? "#86efac" : "#166534"};
        }

        .fp-alert.error {
          background: ${isDark ? "#ef444420" : "#fef2f2"};
          border: 1px solid ${isDark ? "#ef444440" : "#fecaca"};
          color: ${isDark ? "#fecaca" : "#991b1b"};
        }

        .fp-alert.info {
          background: ${isDark ? "#3b82f620" : "#eff6ff"};
          border: 1px solid ${isDark ? "#3b82f640" : "#bfdbfe"};
          color: ${isDark ? "#bfdbfe" : "#1e40af"};
        }

        /* Links */
        .fp-link {
          color: ${isDark ? "#94a3b8" : "#64748b"};
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s ease;
        }

        .fp-link:hover {
          color: #2563eb;
        }

        /* Divider */
        .fp-divider {
          height: 1px;
          background: ${isDark ? "#2d2d44" : "#e2e8f0"};
          margin: 20px 0;
        }

        /* Footer */
        .fp-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 20px;
        }

        .fp-security {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: ${isDark ? "#94a3b8" : "#64748b"};
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px solid ${isDark ? "#2d2d44" : "#e2e8f0"};
        }

        /* Loading Spinner */
        @keyframes fp-spin {
          to { transform: rotate(360deg); }
        }

        .fp-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: fp-spin 0.6s linear infinite;
        }

        /* Timer */
        .fp-timer {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          color: ${isDark ? "#94a3b8" : "#64748b"};
        }

        .fp-timer strong {
          color: #2563eb;
        }
      `}</style>

      <div className="fp-page">
        <div className="fp-card">
          {/* Progress Steps */}
          <div className="fp-progress">
            {[1, 2, 3, 4].map((s) => (
              <React.Fragment key={s}>
                <div
                  className={`fp-step ${ui.step >= s ? (ui.step > s ? "completed" : "active") : ""}`}
                >
                  <div className="fp-step-dot">
                    {ui.step > s ? <Check size={14} /> : s}
                  </div>
                  <span className="fp-step-label">
                    {s === 1 && "Request"}
                    {s === 2 && "Verify"}
                    {s === 3 && "Reset"}
                    {s === 4 && "Done"}
                  </span>
                </div>
                {s < 4 && (
                  <div
                    className={`fp-connector ${ui.step > s ? "completed" : ""}`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Header */}
          <h1 className="fp-title">{stepContent[ui.step].title}</h1>
          <p className="fp-subtitle">{stepContent[ui.step].subtitle}</p>

          {/* Alerts */}
          <AnimatePresence>
            {ui.success && (
              <motion.div
                key="success"
                variants={animations.slide}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fp-alert success"
              >
                <CheckCircle
                  size={16}
                  style={{ flexShrink: 0, marginTop: 2 }}
                />
                <span>{ui.success}</span>
              </motion.div>
            )}

            {ui.error && (
              <motion.div
                key="error"
                variants={animations.slide}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fp-alert error"
              >
                <AlertCircle
                  size={16}
                  style={{ flexShrink: 0, marginTop: 2 }}
                />
                <span>{ui.error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {/* Step 1: Request Reset */}
            {ui.step === 1 && (
              <motion.form
                key="step1"
                variants={animations.fade}
                initial="hidden"
                animate="visible"
                exit="exit"
                onSubmit={handleRequest}
                ref={formRef}
              >
                {/* Method Selection */}
                <div className="fp-methods">
                  {methods.map((method) => {
                    const Icon = method.icon;
                    const isSelected = ui.method === method.id;

                    return (
                      <button
                        key={method.id}
                        type="button"
                        className={`fp-method ${isSelected ? "selected" : ""}`}
                        onClick={() =>
                          setUi((prev) => ({
                            ...prev,
                            method: method.id,
                            errors: {},
                            error: "",
                          }))
                        }
                      >
                        <Icon size={18} className="fp-method-icon" />
                        <span className="fp-method-label">{method.label}</span>
                        <span className="fp-method-hint">{method.hint}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Contact Input */}
                <div className="fp-field">
                  <label className="fp-label">
                    {ui.method === "email" ? "Email Address" : "Mobile Number"}
                    <span>*</span>
                  </label>
                  <div className="fp-input-wrapper">
                    {ui.method === "email" ? (
                      <Mail size={16} className="fp-input-icon" />
                    ) : (
                      <Smartphone size={16} className="fp-input-icon" />
                    )}
                    <input
                      ref={emailInputRef}
                      type={ui.method === "email" ? "email" : "tel"}
                      value={ui.method === "email" ? form.email : form.phone}
                      onChange={(e) => {
                        const value =
                          ui.method === "email"
                            ? e.target.value
                            : e.target.value.replace(/\D/g, "").slice(0, 10);

                        setForm((prev) => ({
                          ...prev,
                          [ui.method === "email" ? "email" : "phone"]: value,
                        }));
                        setUi((prev) => ({
                          ...prev,
                          errors: {
                            ...prev.errors,
                            [ui.method === "email" ? "email" : "phone"]: "",
                          },
                        }));
                      }}
                      placeholder={currentMethod?.placeholder}
                      className={`fp-input ${ui.errors[ui.method === "email" ? "email" : "phone"] ? "error" : ""}`}
                    />
                  </div>
                  {ui.errors[ui.method === "email" ? "email" : "phone"] && (
                    <p
                      style={{
                        color: "#ef4444",
                        fontSize: "12px",
                        marginTop: "4px",
                      }}
                    >
                      {ui.errors[ui.method === "email" ? "email" : "phone"]}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="fp-button"
                  disabled={ui.loading}
                >
                  {ui.loading ? (
                    <>
                      <div className="fp-spinner" />
                      Sending...
                    </>
                  ) : (
                    <>Send Reset Code</>
                  )}
                </button>

                <div className="fp-footer">
                  <Link to="/login" className="fp-link">
                    <ArrowLeft size={14} />
                    Back to sign in
                  </Link>
                  <Link to="/help" className="fp-link">
                    <HelpCircle size={14} />
                    Need help?
                  </Link>
                </div>
              </motion.form>
            )}

            {/* Step 2: Verify OTP */}
            {ui.step === 2 && (
              <motion.form
                key="step2"
                variants={animations.scale}
                initial="hidden"
                animate="visible"
                exit="exit"
                onSubmit={handleVerify}
              >
                <div className="fp-otp">
                  {otp.map((digit, index) => (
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
                      className={`fp-otp-input ${digit ? "filled" : ""}`}
                      aria-label={`Digit ${index + 1}`}
                    />
                  ))}
                </div>

                <div style={{ textAlign: "center", marginBottom: "20px" }}>
                  {ui.timer > 0 ? (
                    <span className="fp-timer">
                      <Clock size={14} />
                      Resend in <strong>{ui.timer}s</strong>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={!ui.canResend || ui.loading}
                      className="fp-link"
                      style={{ textDecoration: "underline" }}
                    >
                      Resend code
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="fp-button"
                  disabled={ui.loading || otp.some((d) => !d)}
                >
                  {ui.loading ? (
                    <>
                      <div className="fp-spinner" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <Key size={16} />
                      Verify Code
                    </>
                  )}
                </button>

                <div className="fp-footer">
                  <button
                    type="button"
                    onClick={() =>
                      setUi((prev) => ({ ...prev, step: 1, error: "" }))
                    }
                    className="fp-link"
                  >
                    <ArrowLeft size={14} />
                    Use different method
                  </button>
                </div>
              </motion.form>
            )}

            {/* Step 3: New Password */}
            {ui.step === 3 && (
              <motion.form
                key="step3"
                variants={animations.fade}
                initial="hidden"
                animate="visible"
                exit="exit"
                onSubmit={handleReset}
              >
                {/* Generate Password */}
                <div className="fp-generate" onClick={generateStrongPassword}>
                  <RefreshCw size={16} className="fp-generate-icon" />
                  <span className="fp-generate-text">
                    Generate strong password
                  </span>
                  {ui.copySuccess && (
                    <span style={{ color: "#10b981", fontSize: "12px" }}>
                      <Check size={14} />
                    </span>
                  )}
                </div>

                {/* New Password */}
                <div className="fp-field">
                  <label className="fp-label">
                    New Password
                    <span>*</span>
                  </label>
                  <div className="fp-input-wrapper">
                    <Lock size={16} className="fp-input-icon" />
                    <input
                      type={ui.showPassword ? "text" : "password"}
                      value={form.newPassword}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          newPassword: e.target.value,
                        }));
                        setUi((prev) => ({
                          ...prev,
                          errors: { ...prev.errors, newPassword: "" },
                        }));
                      }}
                      className={`fp-input ${ui.errors.newPassword ? "error" : ""}`}
                      placeholder="Enter new password"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setUi((prev) => ({
                          ...prev,
                          showPassword: !prev.showPassword,
                        }))
                      }
                      className="fp-eye"
                    >
                      {ui.showPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                  {ui.errors.newPassword && (
                    <p
                      style={{
                        color: "#ef4444",
                        fontSize: "12px",
                        marginTop: "4px",
                      }}
                    >
                      {ui.errors.newPassword}
                    </p>
                  )}
                </div>

                {/* Password Strength */}
                {form.newPassword && (
                  <div className="fp-strength">
                    <div className="fp-strength-meter">
                      <motion.div
                        className="fp-strength-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${passwordStrength}%` }}
                        transition={{ duration: 0.3 }}
                        style={{ backgroundColor: strengthMeta.color }}
                      />
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          color: isDark ? "#94a3b8" : "#64748b",
                        }}
                      >
                        Strength:
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 600,
                          color: strengthMeta.color,
                        }}
                      >
                        {strengthMeta.label}
                      </span>
                    </div>

                    <div className="fp-criteria">
                      <div
                        className={`fp-criterion ${/[A-Z]/.test(form.newPassword) ? "met" : ""}`}
                      >
                        <div className="fp-criterion-dot" />
                        Uppercase
                      </div>
                      <div
                        className={`fp-criterion ${/[a-z]/.test(form.newPassword) ? "met" : ""}`}
                      >
                        <div className="fp-criterion-dot" />
                        Lowercase
                      </div>
                      <div
                        className={`fp-criterion ${/[0-9]/.test(form.newPassword) ? "met" : ""}`}
                      >
                        <div className="fp-criterion-dot" />
                        Number
                      </div>
                      <div
                        className={`fp-criterion ${/[!@#$%^&*]/.test(form.newPassword) ? "met" : ""}`}
                      >
                        <div className="fp-criterion-dot" />
                        Special
                      </div>
                    </div>
                  </div>
                )}

                {/* Confirm Password */}
                <div className="fp-field">
                  <label className="fp-label">
                    Confirm Password
                    <span>*</span>
                  </label>
                  <div className="fp-input-wrapper">
                    <Lock size={16} className="fp-input-icon" />
                    <input
                      type={ui.showPassword ? "text" : "password"}
                      value={form.confirmPassword}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          confirmPassword: e.target.value,
                        }));
                        setUi((prev) => ({
                          ...prev,
                          errors: { ...prev.errors, confirmPassword: "" },
                        }));
                      }}
                      className={`fp-input ${ui.errors.confirmPassword ? "error" : ""}`}
                      placeholder="Re-enter new password"
                    />
                  </div>
                  {ui.errors.confirmPassword && (
                    <p
                      style={{
                        color: "#ef4444",
                        fontSize: "12px",
                        marginTop: "4px",
                      }}
                    >
                      {ui.errors.confirmPassword}
                    </p>
                  )}
                  {form.confirmPassword &&
                    form.newPassword === form.confirmPassword && (
                      <p
                        style={{
                          color: "#10b981",
                          fontSize: "12px",
                          marginTop: "4px",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <CheckCircle size={12} />
                        Passwords match
                      </p>
                    )}
                </div>

                <button
                  type="submit"
                  className="fp-button"
                  disabled={ui.loading}
                >
                  {ui.loading ? (
                    <>
                      <div className="fp-spinner" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Lock size={16} />
                      Reset Password
                    </>
                  )}
                </button>

                <div className="fp-footer">
                  <Link to="/login" className="fp-link">
                    <ArrowLeft size={14} />
                    Back to sign in
                  </Link>
                </div>
              </motion.form>
            )}

            {/* Step 4: Success */}
            {ui.step === 4 && (
              <motion.div
                key="step4"
                variants={animations.scale}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{ textAlign: "center" }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: isDark ? "#10b98120" : "#d1fae5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                  }}
                >
                  <CheckCircle size={40} color="#10b981" />
                </div>

                <h2
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: isDark ? "#f1f5f9" : "#0f172a",
                    marginBottom: "12px",
                  }}
                >
                  Password Reset Complete!
                </h2>

                <p
                  style={{
                    fontSize: "14px",
                    color: isDark ? "#94a3b8" : "#64748b",
                    marginBottom: "24px",
                    lineHeight: "1.6",
                  }}
                >
                  Your password has been successfully updated. You can now log
                  in with your new password.
                </p>

                <Link
                  to="/login"
                  className="fp-button"
                  style={{
                    display: "inline-flex",
                    width: "auto",
                    padding: "12px 32px",
                    textDecoration: "none",
                  }}
                >
                  Continue to Login
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Security Note */}
          <div className="fp-security">
            <Shield size={14} />
            <span>256-bit SSL encrypted. Your information is secure.</span>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
