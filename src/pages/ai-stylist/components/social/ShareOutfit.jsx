// src/pages/ai-stylist/components/social/ShareOutfit.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Share2,
  X,
  Check,
  Copy,
  Facebook,
  Twitter,
  Instagram,
  MessageCircle,
  Link2,
  Mail,
  Download,
  QrCode,
  Users,
  Heart,
  MessageSquare,
  Send,
} from "lucide-react";

const ShareOutfit = ({
  outfit,
  onShare,
  onClose,
  isOpen = false,
  shareUrl = window.location.href,
  shareTitle = "Check out this outfit on StyleSphere!",
  shareDescription = "Found this amazing outfit on StyleSphere AI",
}) => {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState(null);

  const sharePlatforms = [
    {
      id: "facebook",
      name: "Facebook",
      icon: Facebook,
      color: "#1877F2",
      action: () =>
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
          "_blank",
        ),
    },
    {
      id: "twitter",
      name: "Twitter",
      icon: Twitter,
      color: "#1DA1F2",
      action: () =>
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`,
          "_blank",
        ),
    },
    {
      id: "instagram",
      name: "Instagram",
      icon: Instagram,
      color: "#E4405F",
      action: () => window.open(`https://www.instagram.com/`, "_blank"),
    },
    {
      id: "whatsapp",
      name: "WhatsApp",
      icon: MessageCircle,
      color: "#25D366",
      action: () =>
        window.open(
          `https://wa.me/?text=${encodeURIComponent(shareTitle + " " + shareUrl)}`,
          "_blank",
        ),
    },
    {
      id: "telegram",
      name: "Telegram",
      icon: Send,
      color: "#0088cc",
      action: () =>
        window.open(
          `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`,
          "_blank",
        ),
    },
    {
      id: "email",
      name: "Email",
      icon: Mail,
      color: "#EA4335",
      action: () =>
        window.open(
          `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareDescription + "\n\n" + shareUrl)}`,
          "_blank",
        ),
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    // In a real app, this would download the outfit image
    const link = document.createElement("a");
    link.href = outfit?.image || "";
    link.download = `outfit-${outfit?.id}.jpg`;
    link.click();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className={`relative max-w-md w-full rounded-2xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-2xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Share2 size={18} className="text-orange-500" />
              <h3 className="text-lg font-semibold">Share Outfit</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Outfit Preview */}
        {outfit && (
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50">
            <div className="flex items-center gap-3">
              <img
                src={outfit.image || outfit.items?.[0]?.image}
                alt={outfit.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium">{outfit.name}</h4>
                <p className="text-xs text-gray-500">
                  {outfit.items?.length} items • ₹{outfit.totalPrice}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] px-1.5 py-0.5 bg-orange-100 dark:bg-orange-900/20 text-orange-600 rounded-full">
                    {outfit.matchScore}% match
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Share Options */}
        <div className="p-4">
          <p className="text-xs font-medium mb-3">Share via</p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-4">
            {sharePlatforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <motion.button
                  key={platform.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedPlatform(platform.id);
                    platform.action();
                    onShare?.(platform.id);
                  }}
                  className="flex flex-col items-center gap-1"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:shadow-lg"
                    style={{ backgroundColor: platform.color }}
                  >
                    <Icon size={18} className="text-white" />
                  </div>
                  <span className="text-[10px] text-gray-500">
                    {platform.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Copy Link */}
          <div className="flex items-center gap-2 p-2 border border-gray-200 dark:border-gray-700 rounded-lg">
            <Link2 size={16} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              value={shareUrl}
              readOnly
              className="flex-1 text-xs bg-transparent border-none focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className="px-3 py-1 bg-orange-500 text-white text-xs rounded-lg hover:bg-orange-600 transition-all flex items-center gap-1"
            >
              {copied ? (
                <>
                  <Check size={12} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={12} />
                  Copy
                </>
              )}
            </button>
          </div>

          {/* Additional Actions */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={() => setShowQR(!showQR)}
              className="flex items-center justify-center gap-2 p-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              <QrCode size={14} />
              QR Code
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 p-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              <Download size={14} />
              Download Image
            </button>
          </div>

          {/* QR Code */}
          <AnimatePresence>
            {showQR && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 p-4 bg-white dark:bg-gray-700 rounded-lg text-center">
                  <div className="w-32 h-32 mx-auto mb-2 bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                    <QrCode
                      size={64}
                      className="text-gray-600 dark:text-gray-400"
                    />
                  </div>
                  <p className="text-[10px] text-gray-500">
                    Scan to view this outfit
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
          <p className="text-[10px] text-gray-500 text-center">
            Sharing helps others discover great styles!
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ShareOutfit;
