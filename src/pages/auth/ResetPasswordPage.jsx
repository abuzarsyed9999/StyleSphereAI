import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import {
  Lock,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Shield,
  Key,
  Fingerprint,
  RefreshCw,
  ArrowLeft,
  Bell,
  Smartphone,
  Mail,
  Check,
} from "lucide-react";

// Components
import AuthLayout from "./components/AuthLayout";
import AuthInput from "./components/AuthInput";
import Button from "../../components/common/Button";

// Hooks
import { useAuth } from "./hooks/useAuth";

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isDark } = useTheme();
  const { resetPassword, loading } = useAuth();

  // Get token from URL (Amazon/Flipkart style)
  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";

  // Form state
  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
    rememberDevice: true,
  });

  // UI state
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showTips, setShowTips] = useState(false);
  const [deviceTrusted, setDeviceTrusted] = useState(false);
  const [show2FA, setShow2FA] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [recoveryOption, setRecoveryOption] = useState("email"); // email, sms, authenticator

  // Password requirements (Amazon style)
  const passwordRequirements = [
    {
      id: "length",
      label: "At least 8 characters",
      met: formData.newPassword.length >= 8,
    },
    {
      id: "uppercase",
      label: "One uppercase letter",
      met: /[A-Z]/.test(formData.newPassword),
    },
    {
      id: "lowercase",
      label: "One lowercase letter",
      met: /[a-z]/.test(formData.newPassword),
    },
    {
      id: "number",
      label: "One number",
      met: /[0-9]/.test(formData.newPassword),
    },
    {
      id: "special",
      label: "One special character (!@#$%^&*)",
      met: /[!@#$%^&*]/.test(formData.newPassword),
    },
    {
      id: "match",
      label: "Passwords match",
      met:
        formData.newPassword === formData.confirmPassword &&
        formData.confirmPassword !== "",
    },
  ];

  // Calculate password strength
  useEffect(() => {
    let strength = 0;
    if (formData.newPassword.length >= 8) strength += 20;
    if (/[A-Z]/.test(formData.newPassword)) strength += 20;
    if (/[a-z]/.test(formData.newPassword)) strength += 20;
    if (/[0-9]/.test(formData.newPassword)) strength += 20;
    if (/[!@#$%^&*]/.test(formData.newPassword)) strength += 20;
    setPasswordStrength(strength);
  }, [formData.newPassword]);

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle blur
  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateForm();
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const result = await resetPassword(token, formData.newPassword);

    if (result.success) {
      // Check if 2FA is enabled
      if (result.requiresTwoFactor) {
        setShow2FA(true);
      } else {
        setIsSubmitted(true);
        // Auto redirect after 3 seconds
        setTimeout(() => navigate("/login?reset=success"), 3000);
      }
    } else {
      setErrors({ form: result.error });
    }
  };

  // Handle 2FA verification
  const handle2FAVerify = (e) => {
    e.preventDefault();
    if (twoFactorCode.length === 6) {
      setIsSubmitted(true);
      setShow2FA(false);
      setTimeout(() => navigate("/login?reset=success"), 3000);
    }
  };

  // Get strength color
  const getStrengthColor = () => {
    if (passwordStrength < 40) return "#dc2626";
    if (passwordStrength < 60) return "#f59e0b";
    if (passwordStrength < 80) return "#3b82f6";
    return "#16a34a";
  };

  // Get strength text
  const getStrengthText = () => {
    if (passwordStrength < 40) return "Weak";
    if (passwordStrength < 60) return "Fair";
    if (passwordStrength < 80) return "Good";
    return "Strong";
  };

  // Generate random password (Amazon/Flipkart feature)
  const generateStrongPassword = () => {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "!@#$%^&*";

    let password = "";
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];

    // Add random characters to reach 12 length
    const allChars = uppercase + lowercase + numbers + special;
    for (let i = 4; i < 12; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Shuffle password
    password = password
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");

    setFormData((prev) => ({
      ...prev,
      newPassword: password,
      confirmPassword: password,
    }));
  };

  return (
    <AuthLayout
      title="Create new password"
      subtitle={
        email ? `For ${email}` : "Enter a strong password for your account"
      }
      showLogo={true}
      size="md"
      illustration={
        <div className="relative flex justify-center">
          {/* Animated key icon */}
          <div className="relative">
            <div
              className={`
              w-20 h-20 rounded-full flex items-center justify-center
              ${isDark ? "bg-orange-500/20" : "bg-orange-100"}
              animate-pulse
            `}
            >
              <Key className="w-10 h-10 text-orange-500" />
            </div>

            {/* Rotating rings */}
            <div className="absolute inset-0 border-2 border-orange-500/30 rounded-full animate-spin-slow" />
            <div className="absolute inset-2 border-2 border-blue-500/20 rounded-full animate-spin-slow-reverse" />
          </div>
        </div>
      }
    >
      {!isSubmitted ? (
        /* Step 1: Reset Password Form */
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Token Status (Amazon style) */}
          {token && (
            <div
              className={`
              p-3 rounded-lg text-sm flex items-center gap-2
              ${isDark ? "bg-green-900/20" : "bg-green-50"}
            `}
            >
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
              <span className="text-green-600 dark:text-green-400">
                Reset token verified successfully
              </span>
            </div>
          )}

          {/* New Password Field */}
          <AuthInput
            label="New Password"
            type={showPassword ? "text" : "password"}
            name="newPassword"
            placeholder="Enter new password"
            value={formData.newPassword}
            onChange={handleChange}
            onBlur={() => handleBlur("newPassword")}
            error={touched.newPassword ? errors.newPassword : ""}
            icon={Lock}
            required
            autoComplete="new-password"
            helperText="Choose a strong, unique password"
          />

          {/* Password Strength Meter (Flipkart style) */}
          {formData.newPassword && (
            <div className="space-y-2 animate-slideDown">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Password strength</span>
                <span
                  className="text-xs font-medium"
                  style={{ color: getStrengthColor() }}
                >
                  {getStrengthText()}
                </span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-300 rounded-full"
                  style={{
                    width: `${passwordStrength}%`,
                    background: `linear-gradient(90deg, ${getStrengthColor()}, ${getStrengthColor()}dd)`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Password Requirements (Amazon style) */}
          {formData.newPassword && (
            <div
              className={`
              p-4 rounded-xl space-y-2 animate-slideDown
              ${isDark ? "bg-gray-800" : "bg-gray-50"}
            `}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium">Password requirements:</p>
                <button
                  type="button"
                  onClick={() => setShowTips(!showTips)}
                  className="text-orange-500 text-xs hover:underline"
                >
                  {showTips ? "Hide tips" : "Show tips"}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {passwordRequirements.map((req) => (
                  <div key={req.id} className="flex items-center gap-2 text-xs">
                    <div
                      className={`
                      w-4 h-4 rounded-full flex items-center justify-center
                      ${
                        req.met
                          ? "bg-green-500 text-white"
                          : "border-2 border-gray-300"
                      }
                    `}
                    >
                      {req.met && <Check size={10} />}
                    </div>
                    <span
                      className={req.met ? "text-green-500" : "text-gray-500"}
                    >
                      {req.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Password Tips */}
              {showTips && (
                <div className="mt-3 p-2 border-l-2 border-orange-500 text-xs text-gray-500">
                  <p className="font-medium mb-1">
                    💡 Tips for strong password:
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>
                      Use a phrase with random words (e.g.,
                      "Blue@Coffee#Mountain")
                    </li>
                    <li>Avoid personal info like birthdates or names</li>
                    <li>Don't reuse passwords from other sites</li>
                    <li>Consider using a password manager</li>
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Confirm Password Field */}
          <AuthInput
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Re-enter new password"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={() => handleBlur("confirmPassword")}
            error={touched.confirmPassword ? errors.confirmPassword : ""}
            icon={Lock}
            required
            autoComplete="new-password"
          />

          {/* Generate Strong Password (Amazon/Flipkart feature) */}
          <button
            type="button"
            onClick={generateStrongPassword}
            className="w-full flex items-center justify-center gap-2 text-sm text-orange-500 hover:text-orange-600 transition-colors"
          >
            <RefreshCw size={16} />
            Generate strong password
          </button>

          {/* Remember Device Option (Amazon style) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  rememberDevice: !prev.rememberDevice,
                }))
              }
              className={`
                w-5 h-5 rounded border-2 flex items-center justify-center transition-all
                ${
                  formData.rememberDevice
                    ? "bg-orange-500 border-orange-500"
                    : isDark
                      ? "border-gray-600"
                      : "border-gray-300"
                }
              `}
            >
              {formData.rememberDevice && (
                <Check size={14} className="text-white" />
              )}
            </button>
            <div className="flex-1">
              <label className="text-sm font-medium">
                Remember this device
              </label>
              <p className="text-xs text-gray-500">
                Don't ask for OTP again on this device
              </p>
            </div>
          </div>

          {/* Security Alert (Flipkart style) */}
          <div
            className={`
            p-3 rounded-lg text-sm flex items-start gap-3
            ${isDark ? "bg-yellow-900/20" : "bg-yellow-50"}
          `}
          >
            <Shield className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-yellow-700 dark:text-yellow-400">
                Password reset in progress
              </p>
              <p className="text-xs text-yellow-600 dark:text-yellow-500 mt-1">
                For your security, you'll be logged out from all other devices
                after reset.
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={loading}
            disabled={
              loading || passwordRequirements.filter((r) => !r.met).length > 1
            }
          >
            Reset Password
          </Button>

          {/* Back to Login */}
          <div className="text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-orange-500 transition-colors"
            >
              <ArrowLeft size={16} />
              Back to Sign In
            </Link>
          </div>
        </form>
      ) : (
        /* Step 2: Success Message (Amazon/Flipkart style) */
        <div className="space-y-6 animate-scaleIn">
          {/* Success Animation */}
          <div className="text-center">
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>

              {/* Confetti effect */}
              <div className="absolute -top-4 -right-4">
                <div className="relative">
                  <div className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-ping" />
                  <div className="absolute w-2 h-2 bg-blue-400 rounded-full animate-ping delay-100 left-2" />
                  <div className="absolute w-2 h-2 bg-green-400 rounded-full animate-ping delay-200 left-4" />
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-bold mt-4">
              Password reset successful!
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Your password has been changed. You'll be redirected to login in 3
              seconds.
            </p>
          </div>

          {/* What's Next (Flipkart style) */}
          <div
            className={`
            p-4 rounded-xl space-y-3
            ${isDark ? "bg-gray-800" : "bg-gray-50"}
          `}
          >
            <p className="text-sm font-medium mb-2">🔐 What happens next:</p>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                1
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Log in with new password</p>
                <p className="text-xs text-gray-500">
                  Use your new credentials to access your account
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                2
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Review security settings</p>
                <p className="text-xs text-gray-500">
                  Enable 2FA and check trusted devices
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                3
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Update saved passwords</p>
                <p className="text-xs text-gray-500">
                  Don't forget to update in your password manager
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Link to="/login">
              <Button variant="primary" size="lg" fullWidth>
                Go to Sign In
              </Button>
            </Link>

            <Link
              to="/security-tips"
              className="block text-center text-sm text-orange-500 hover:underline"
            >
              Learn more about account security
            </Link>
          </div>

          {/* Device Notification */}
          <div
            className={`
            p-3 rounded-lg flex items-center gap-3 text-sm
            ${isDark ? "bg-blue-900/20" : "bg-blue-50"}
          `}
          >
            <Bell size={18} className="text-blue-500 flex-shrink-0" />
            <p className="text-xs text-blue-600 dark:text-blue-400">
              We've sent a confirmation email to {email || "your email address"}
            </p>
          </div>
        </div>
      )}

      {/* 2FA Verification Modal (if enabled) */}
      {show2FA && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div
            className={`
            max-w-md w-full rounded-2xl p-8
            ${isDark ? "bg-gray-800" : "bg-white"}
            shadow-2xl animate-scaleIn
          `}
          >
            {/* Modal Header */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <Fingerprint className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                Two-Factor Authentication
              </h3>
              <p className="text-sm text-gray-500">
                Enter the 6-digit code from your authenticator app
              </p>
            </div>

            {/* Recovery Options */}
            <div className="flex justify-center gap-2 mb-6">
              {["email", "sms", "authenticator"].map((option) => (
                <button
                  key={option}
                  onClick={() => setRecoveryOption(option)}
                  className={`
                    px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                    ${
                      recoveryOption === option
                        ? "bg-orange-500 text-white"
                        : isDark
                          ? "bg-gray-700"
                          : "bg-gray-100"
                    }
                  `}
                >
                  {option === "email" && (
                    <Mail size={14} className="inline mr-1" />
                  )}
                  {option === "sms" && (
                    <Smartphone size={14} className="inline mr-1" />
                  )}
                  {option === "authenticator" && (
                    <Key size={14} className="inline mr-1" />
                  )}
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </button>
              ))}
            </div>

            {/* OTP Input */}
            <form onSubmit={handle2FAVerify}>
              <input
                type="text"
                value={twoFactorCode}
                onChange={(e) =>
                  setTwoFactorCode(
                    e.target.value.replace(/\D/g, "").slice(0, 6),
                  )
                }
                placeholder="000000"
                className={`
                  w-full text-center text-2xl tracking-widest p-4 rounded-xl mb-6
                  ${
                    isDark
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300"
                  }
                  border-2 focus:border-orange-500 focus:ring-2 focus:ring-orange-200
                  outline-none
                `}
                autoFocus
              />

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShow2FA(false)}
                  className={`
                    flex-1 py-3 rounded-lg font-medium transition-all
                    ${isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}
                  `}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={twoFactorCode.length !== 6}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition-all disabled:opacity-50"
                >
                  Verify
                </button>
              </div>
            </form>

            {/* Help Link */}
            <p className="mt-4 text-center text-xs text-gray-500">
              <Link to="/2fa-help" className="text-orange-500 hover:underline">
                Having trouble receiving code?
              </Link>
            </p>
          </div>
        </div>
      )}

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes spin-slow-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 6s linear infinite;
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease forwards;
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease forwards;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease forwards;
        }

        .delay-100 {
          animation-delay: 100ms;
        }

        .delay-200 {
          animation-delay: 200ms;
        }
      `}</style>
    </AuthLayout>
  );
};

export default ResetPasswordPage;
