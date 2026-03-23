// src/pages/ai-stylist/components/couple/CoupleProfile.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  HeartHandshake,
  Users,
  Calendar,
  MapPin,
  Gift,
  Sparkles,
  Camera,
  Edit,
  Trash2,
  Check,
  X,
  MessageCircle,
  Share2,
  Link,
  QrCode,
  Bell,
  BellOff,
  Star,
  Award,
  Crown,
  MoreVertical,
} from "lucide-react";

const CoupleProfile = ({
  couple,
  onEdit,
  onDelete,
  onMessage,
  onShare,
  onToggleNotifications,
  onViewGallery,
  onAddMemory,
  isOwnProfile = true,
  showActions = true,
}) => {
  const { isDark } = useTheme();
  const [showQR, setShowQR] = useState(false);
  const [activeTab, setActiveTab] = useState("about"); // about, memories, wishlist
  const [selectedMemory, setSelectedMemory] = useState(null);

  if (!couple) return null;

  const {
    id,
    name,
    type,
    members,
    anniversary,
    connectedSince,
    location,
    bio,
    memories = [],
    wishlist = [],
    gallery = [],
    notifications = true,
    connectionCode,
    stats = {
      outfits: 24,
      saved: 156,
      likes: 89,
    },
  } = couple;

  const getTypeIcon = (type) => {
    switch (type) {
      case "married":
        return <HeartHandshake className="text-purple-500" size={20} />;
      case "engaged":
        return <Heart className="text-pink-500" size={20} />;
      case "dating":
        return <Heart className="text-red-500" size={20} />;
      default:
        return <Heart className="text-orange-500" size={20} />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "married":
        return "from-purple-500 to-pink-500";
      case "engaged":
        return "from-pink-500 to-rose-500";
      case "dating":
        return "from-red-500 to-orange-500";
      default:
        return "from-orange-500 to-pink-500";
    }
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-xl overflow-hidden`}
    >
      {/* Cover Photo */}
      <div className="relative h-32 bg-gradient-to-r from-orange-500 to-pink-500">
        <div className="absolute -bottom-12 left-6 flex items-end gap-4">
          {/* Profile Images */}
          <div className="flex -space-x-4">
            {members?.map((member, idx) => (
              <img
                key={idx}
                src={member.avatar}
                alt={member.name}
                className="w-20 h-20 rounded-full border-4 border-white dark:border-gray-800 object-cover"
              />
            ))}
          </div>
          <div className="mb-2">
            <h2 className="text-xl font-bold text-white">{name}</h2>
            <div className="flex items-center gap-2 text-white/90 text-sm">
              {getTypeIcon(type)}
              <span className="capitalize">{type}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={() => setShowQR(!showQR)}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all text-white"
            title="Show QR Code"
          >
            <QrCode size={16} />
          </button>
          <button
            onClick={() => onToggleNotifications?.(id)}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all text-white"
            title={notifications ? "Notifications On" : "Notifications Off"}
          >
            {notifications ? <Bell size={16} /> : <BellOff size={16} />}
          </button>
          <button
            onClick={onShare}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all text-white"
            title="Share Profile"
          >
            <Share2 size={16} />
          </button>
          {isOwnProfile && (
            <button
              onClick={onEdit}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all text-white"
              title="Edit Profile"
            >
              <Edit size={16} />
            </button>
          )}
        </div>
      )}

      {/* QR Code Modal */}
      <AnimatePresence>
        {showQR && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-16 right-4 z-10 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-xl"
          >
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 dark:bg-gray-700 mx-auto mb-2 flex items-center justify-center">
                <QrCode
                  size={64}
                  className="text-gray-600 dark:text-gray-400"
                />
              </div>
              <p className="text-xs font-medium mb-1">Connection Code</p>
              <p className="text-[10px] text-gray-500">
                {connectionCode || "COUPLE-123"}
              </p>
              <button
                onClick={() => setShowQR(false)}
                className="mt-2 text-xs text-orange-500 hover:underline"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="pt-14 p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div
            className={`p-3 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <Sparkles size={16} className="mx-auto mb-1 text-orange-500" />
            <p className="text-lg font-bold">{stats.outfits}</p>
            <p className="text-[10px] text-gray-500">Outfits</p>
          </div>
          <div
            className={`p-3 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <Heart size={16} className="mx-auto mb-1 text-red-500" />
            <p className="text-lg font-bold">{stats.saved}</p>
            <p className="text-[10px] text-gray-500">Saved</p>
          </div>
          <div
            className={`p-3 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <Award size={16} className="mx-auto mb-1 text-yellow-500" />
            <p className="text-lg font-bold">{stats.likes}</p>
            <p className="text-[10px] text-gray-500">Likes</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-4 border-b border-gray-200 dark:border-gray-700">
          {["about", "memories", "wishlist"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-1 text-sm font-medium capitalize border-b-2 transition-all ${
                activeTab === tab
                  ? "border-orange-500 text-orange-500"
                  : "border-transparent text-gray-500 hover:text-orange-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* About Tab */}
        {activeTab === "about" && (
          <div className="space-y-4">
            {/* Bio */}
            {bio && (
              <p className="text-sm text-gray-600 dark:text-gray-400">{bio}</p>
            )}

            {/* Details */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Calendar size={16} className="text-gray-400" />
                <span>
                  Anniversary:{" "}
                  {new Date(anniversary).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <HeartHandshake size={16} className="text-gray-400" />
                <span>
                  Connected:{" "}
                  {new Date(connectedSince).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
              {location && (
                <div className="flex items-center gap-2 text-sm">
                  <MapPin size={16} className="text-gray-400" />
                  <span>{location}</span>
                </div>
              )}
            </div>

            {/* Members */}
            <div>
              <h4 className="text-sm font-medium mb-2">Members</h4>
              <div className="space-y-2">
                {members?.map((member, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium">{member.name}</p>
                      <p className="text-xs text-gray-500">
                        {member.role || "Partner"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Memories Tab */}
        {activeTab === "memories" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium">Recent Memories</h4>
              <button
                onClick={onAddMemory}
                className="text-xs text-orange-500 hover:underline flex items-center gap-1"
              >
                <Camera size={12} />
                Add Memory
              </button>
            </div>

            {memories.length > 0 ? (
              <div className="grid grid-cols-2 gap-2">
                {memories.map((memory, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedMemory(memory)}
                    className="relative group cursor-pointer"
                  >
                    <img
                      src={memory.image}
                      alt={memory.title}
                      className="w-full aspect-square object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                      <p className="text-white text-xs text-center px-2">
                        {memory.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                No memories yet. Add your first memory!
              </p>
            )}
          </div>
        )}

        {/* Wishlist Tab */}
        {activeTab === "wishlist" && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium mb-2">Couple Wishlist</h4>
            {wishlist.length > 0 ? (
              <div className="space-y-2">
                {wishlist.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border ${isDark ? "border-gray-700" : "border-gray-200"}`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.brand}</p>
                        <p className="text-xs font-bold text-orange-500 mt-1">
                          ₹{item.price}
                        </p>
                      </div>
                      {item.purchased ? (
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded-full">
                          Purchased
                        </span>
                      ) : (
                        <Gift size={16} className="text-gray-400" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                No items in wishlist yet.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex gap-2">
          <button
            onClick={onMessage}
            className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle size={16} />
            Message
          </button>
          <button
            onClick={onViewGallery}
            className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            View Gallery
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoupleProfile;
