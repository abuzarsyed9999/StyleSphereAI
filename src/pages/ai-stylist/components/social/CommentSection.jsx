// src/pages/ai-stylist/components/social/CommentSection.jsx
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  MessageCircle,
  Send,
  Heart,
  Reply,
  MoreVertical,
  Edit,
  Trash2,
  Flag,
  Check,
  X,
  Smile,
  Image,
  Gift,
  AtSign,
  Hash,
  ThumbsUp,
  ThumbsDown,
  Award,
  Sparkles,
} from "lucide-react";

const CommentSection = ({
  comments = [],
  onAddComment,
  onEditComment,
  onDeleteComment,
  onLikeComment,
  onReply,
  currentUserId = "user1",
  isOpen = false,
  onClose,
}) => {
  const { isDark } = useTheme();
  const [newComment, setNewComment] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [sortBy, setSortBy] = useState("recent"); // recent, popular, liked
  const commentInputRef = useRef(null);
  const [replyingTo, setReplyingTo] = useState(null);

  useEffect(() => {
    if (replyTo) {
      commentInputRef.current?.focus();
    }
  }, [replyTo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    if (editingId) {
      onEditComment?.(editingId, editText);
      setEditingId(null);
      setEditText("");
    } else if (replyTo) {
      onReply?.(replyTo, newComment);
      setReplyTo(null);
    } else {
      onAddComment?.({
        id: Date.now(),
        userId: currentUserId,
        userName: "Current User",
        userAvatar:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50",
        text: newComment,
        timestamp: new Date().toISOString(),
        likes: 0,
        replies: [],
      });
    }
    setNewComment("");
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      const hours = date.getHours();
      const minutes = date.getMinutes();
      return `${hours}:${minutes.toString().padStart(2, "0")}`;
    }
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  const CommentComponent = ({ comment, depth = 0 }) => (
    <div className={`${depth > 0 ? "ml-8 mt-2" : "mt-3"}`}>
      <div className="flex gap-3">
        <img
          src={comment.userAvatar}
          alt={comment.userName}
          className="w-8 h-8 rounded-full object-cover"
        />
        <div className="flex-1">
          <div
            className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium">{comment.userName}</span>
                {comment.userId === currentUserId && (
                  <span className="text-[8px] px-1 py-0.5 bg-orange-500 text-white rounded">
                    You
                  </span>
                )}
                {comment.verified && (
                  <Check size={10} className="text-blue-500" />
                )}
              </div>
              <span className="text-[8px] text-gray-500">
                {formatTime(comment.timestamp)}
              </span>
            </div>
            <p className="text-xs mb-2">{comment.text}</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => onLikeComment?.(comment.id)}
                className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-red-500"
              >
                <Heart
                  size={12}
                  className={comment.liked ? "fill-red-500 text-red-500" : ""}
                />
                {comment.likes}
              </button>
              <button
                onClick={() => setReplyTo(comment.id)}
                className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-orange-500"
              >
                <Reply size={12} />
                Reply
              </button>
              {comment.userId === currentUserId && (
                <>
                  <button
                    onClick={() => {
                      setEditingId(comment.id);
                      setEditText(comment.text);
                    }}
                    className="text-[10px] text-gray-500 hover:text-orange-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDeleteComment?.(comment.id)}
                    className="text-[10px] text-gray-500 hover:text-red-500"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Replies */}
          {comment.replies?.length > 0 && (
            <div className="mt-2">
              {comment.replies.map((reply) => (
                <CommentComponent
                  key={reply.id}
                  comment={reply}
                  depth={depth + 1}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const sortedComments = [...comments].sort((a, b) => {
    if (sortBy === "recent") {
      return new Date(b.timestamp) - new Date(a.timestamp);
    }
    if (sortBy === "popular") {
      return b.likes - a.likes;
    }
    return 0;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className={`relative w-full max-w-lg max-h-[80vh] rounded-t-2xl sm:rounded-2xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-2xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-4 border-b border-gray-200 dark:border-gray-700 bg-inherit">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle size={18} className="text-orange-500" />
              <h3 className="text-lg font-semibold">Comments</h3>
              <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full">
                {comments.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded-lg bg-transparent"
              >
                <option value="recent">Recent</option>
                <option value="popular">Popular</option>
              </select>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Comments List */}
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {sortedComments.length === 0 ? (
            <div className="text-center py-8">
              <MessageCircle size={32} className="mx-auto mb-2 text-gray-400" />
              <p className="text-sm text-gray-500">No comments yet</p>
              <p className="text-xs text-gray-400">
                Be the first to share your thoughts!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedComments.map((comment) => (
                <CommentComponent key={comment.id} comment={comment} />
              ))}
            </div>
          )}
        </div>

        {/* Reply Indicator */}
        <AnimatePresence>
          {replyTo && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="px-4 py-2 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-500">Replying to comment</p>
                <button
                  onClick={() => setReplyTo(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Comment Input */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50"
              alt="User"
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="flex-1 relative">
              <input
                ref={commentInputRef}
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder={
                  editingId
                    ? "Edit your comment..."
                    : replyTo
                      ? "Write a reply..."
                      : "Add a comment..."
                }
                className="w-full px-3 py-2 pr-20 text-xs border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="p-1 text-gray-400 hover:text-orange-500 transition-all"
                >
                  <Smile size={14} />
                </button>
                <button
                  type="submit"
                  className="p-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-all"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CommentSection;
