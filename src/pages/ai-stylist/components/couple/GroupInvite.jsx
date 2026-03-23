// src/pages/ai-stylist/components/couple/GroupInvite.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Users,
  UserPlus,
  Mail,
  Phone,
  Link,
  QrCode,
  Copy,
  Check,
  X,
  Send,
  MessageCircle,
  Whatsapp,
  Facebook,
  Twitter,
  Instagram,
  Sparkles,
  Gift,
  Calendar,
  MapPin,
} from "lucide-react";

const GroupInvite = ({
  groupName,
  inviteCode,
  inviteLink,
  onSendInvite,
  onCopyLink,
  onGenerateCode,
  onClose,
  isOpen = false,
}) => {
  const { isDark } = useTheme();
  const [inviteMethod, setInviteMethod] = useState("link"); // link, email, phone, qr
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink || inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    onCopyLink?.();
  };

  const handleSendInvite = () => {
    if (inviteMethod === "email" && email) {
      onSendInvite?.("email", { email, message });
    } else if (inviteMethod === "phone" && phone) {
      onSendInvite?.("phone", { phone, message });
    }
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
        className={`max-w-md w-full rounded-2xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-2xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserPlus size={18} className="text-orange-500" />
              <h3 className="text-lg font-semibold">Invite to Group</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <X size={20} />
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-1">{groupName}</p>
        </div>

        {/* Invite Methods */}
        <div className="p-4">
          <div className="flex gap-2 mb-4">
            {[
              { id: "link", label: "Link", icon: Link },
              { id: "email", label: "Email", icon: Mail },
              { id: "phone", label: "Phone", icon: Phone },
              { id: "qr", label: "QR Code", icon: QrCode },
            ].map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setInviteMethod(method.id)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all flex flex-col items-center gap-1 ${
                    inviteMethod === method.id
                      ? "bg-orange-500 text-white"
                      : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  <Icon size={14} />
                  {method.label}
                </button>
              );
            })}
          </div>

          {/* Link Method */}
          {inviteMethod === "link" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 p-2 border border-gray-200 dark:border-gray-700 rounded-lg">
                <Link size={16} className="text-gray-400" />
                <input
                  type="text"
                  value={
                    inviteLink || `https://stylesphere.ai/join/${inviteCode}`
                  }
                  readOnly
                  className="flex-1 text-sm bg-transparent border-none focus:outline-none"
                />
                <button
                  onClick={handleCopy}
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

              <div className="text-center">
                <p className="text-xs text-gray-500 mb-2">Or share via</p>
                <div className="flex justify-center gap-2">
                  <button className="p-2 bg-[#25D366] text-white rounded-full hover:opacity-90 transition-all">
                    <Whatsapp size={16} />
                  </button>
                  <button className="p-2 bg-[#1DA1F2] text-white rounded-full hover:opacity-90 transition-all">
                    <Twitter size={16} />
                  </button>
                  <button className="p-2 bg-[#4267B2] text-white rounded-full hover:opacity-90 transition-all">
                    <Facebook size={16} />
                  </button>
                  <button className="p-2 bg-[#E4405F] text-white rounded-full hover:opacity-90 transition-all">
                    <Instagram size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Email Method */}
          {inviteMethod === "email" && (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="partner@example.com"
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Personal Message (Optional)
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Join our StyleSphere group!"
                  rows={3}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <button
                onClick={handleSendInvite}
                className="w-full py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
              >
                <Send size={14} />
                Send Invitation
              </button>
            </div>
          )}

          {/* Phone Method */}
          {inviteMethod === "phone" && (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Join our StyleSphere group!"
                  rows={3}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <button
                onClick={handleSendInvite}
                className="w-full py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
              >
                Send SMS
              </button>
            </div>
          )}

          {/* QR Code Method */}
          {inviteMethod === "qr" && (
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-4 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <QrCode
                  size={96}
                  className="text-gray-600 dark:text-gray-400"
                />
              </div>
              <p className="text-sm mb-1">Scan QR Code to Join</p>
              <p className="text-xs text-gray-500 mb-3">Valid for 7 days</p>
              <button
                onClick={onGenerateCode}
                className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              >
                Generate New Code
              </button>
            </div>
          )}
        </div>

        {/* Invite Stats */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">Invite expires in 7 days</span>
            <span className="text-gray-500">5/10 invites used</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GroupInvite;
