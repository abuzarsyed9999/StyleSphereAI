// src/pages/ai-stylist/components/social/SaveCollection.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Bookmark,
  Plus,
  X,
  Check,
  Edit,
  Trash2,
  Heart,
  Eye,
  MoreVertical,
  Folder,
  FolderPlus,
  Grid,
  List,
  Star,
  Clock,
  Tag,
  Users,
  Lock,
  Globe,
} from "lucide-react";

const SaveCollection = ({
  collections = [],
  onSave,
  onRemove,
  onCreateCollection,
  onEditCollection,
  onDeleteCollection,
  onViewCollection,
  isOpen = false,
  onClose,
  itemToSave = null,
}) => {
  const { isDark } = useTheme();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCollection, setNewCollection] = useState({
    name: "",
    description: "",
    privacy: "private",
  });
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const handleCreateCollection = () => {
    if (!newCollection.name) return;
    onCreateCollection?.(newCollection);
    setNewCollection({ name: "", description: "", privacy: "private" });
    setShowCreateForm(false);
  };

  const handleSaveToCollection = (collectionId) => {
    onSave?.(itemToSave, collectionId);
    setSelectedCollection(collectionId);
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
        className={`relative max-w-2xl w-full max-h-[80vh] overflow-y-auto rounded-2xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-4 border-b border-gray-200 dark:border-gray-700 bg-inherit">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bookmark size={18} className="text-orange-500" />
              <h3 className="text-lg font-semibold">Save to Collection</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setViewMode(viewMode === "grid" ? "list" : "grid")
                }
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
              >
                {viewMode === "grid" ? <List size={18} /> : <Grid size={18} />}
              </button>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Item to Save Preview */}
          {itemToSave && (
            <div className="mt-3 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-2">
                <img
                  src={itemToSave.image}
                  alt={itemToSave.name}
                  className="w-10 h-10 object-cover rounded"
                />
                <div className="flex-1">
                  <p className="text-xs font-medium">{itemToSave.name}</p>
                  <p className="text-[10px] text-gray-500">
                    {itemToSave.brand}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Collections Grid */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium">Your Collections</h4>
            <button
              onClick={() => setShowCreateForm(true)}
              className="flex items-center gap-1 text-xs text-orange-500 hover:text-orange-600"
            >
              <Plus size={14} />
              New Collection
            </button>
          </div>

          {/* Create Form */}
          <AnimatePresence>
            {showCreateForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-4"
              >
                <div className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <input
                    type="text"
                    value={newCollection.name}
                    onChange={(e) =>
                      setNewCollection({
                        ...newCollection,
                        name: e.target.value,
                      })
                    }
                    placeholder="Collection name"
                    className="w-full px-3 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg mb-2"
                  />
                  <textarea
                    value={newCollection.description}
                    onChange={(e) =>
                      setNewCollection({
                        ...newCollection,
                        description: e.target.value,
                      })
                    }
                    placeholder="Description (optional)"
                    rows={2}
                    className="w-full px-3 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg mb-2"
                  />
                  <select
                    value={newCollection.privacy}
                    onChange={(e) =>
                      setNewCollection({
                        ...newCollection,
                        privacy: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg mb-2"
                  >
                    <option value="private">Private</option>
                    <option value="public">Public</option>
                    <option value="shared">Shared</option>
                  </select>
                  <div className="flex gap-2">
                    <button
                      onClick={handleCreateCollection}
                      className="flex-1 py-2 bg-orange-500 text-white text-xs rounded-lg hover:bg-orange-600"
                    >
                      Create
                    </button>
                    <button
                      onClick={() => setShowCreateForm(false)}
                      className="px-3 py-2 border border-gray-200 dark:border-gray-700 text-xs rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Collections */}
          <div
            className={
              viewMode === "grid" ? "grid grid-cols-2 gap-3" : "space-y-2"
            }
          >
            {collections.map((collection) => (
              <motion.div
                key={collection.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`relative group rounded-lg border-2 ${
                  selectedCollection === collection.id
                    ? "border-orange-500"
                    : "border-gray-200 dark:border-gray-700 hover:border-orange-300"
                } transition-all`}
              >
                <div
                  onClick={() => handleSaveToCollection(collection.id)}
                  className="p-3 cursor-pointer"
                >
                  <div className="flex items-start gap-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white text-lg">
                      {collection.emoji || "📁"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-medium truncate">
                        {collection.name}
                      </h4>
                      <p className="text-[10px] text-gray-500 truncate">
                        {collection.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[8px] text-gray-500">
                        <span>{collection.count || 0} items</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5">
                          {collection.privacy === "private" ? (
                            <Lock size={8} />
                          ) : (
                            <Globe size={8} />
                          )}
                          {collection.privacy}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button
                    onClick={() => onEditCollection?.(collection)}
                    className="p-1 bg-white dark:bg-gray-800 rounded-full shadow hover:bg-orange-500 hover:text-white transition-all"
                  >
                    <Edit size={10} />
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(collection.id)}
                    className="p-1 bg-white dark:bg-gray-800 rounded-full shadow hover:bg-red-500 hover:text-white transition-all"
                  >
                    <Trash2 size={10} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Delete Confirmation */}
        <AnimatePresence>
          {showDeleteConfirm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 flex items-center justify-center p-4"
            >
              <div
                className={`p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} max-w-sm`}
              >
                <p className="text-sm mb-3">Delete this collection?</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onDeleteCollection?.(showDeleteConfirm);
                      setShowDeleteConfirm(null);
                    }}
                    className="flex-1 py-2 bg-red-500 text-white text-xs rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(null)}
                    className="flex-1 py-2 border border-gray-200 dark:border-gray-700 text-xs rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default SaveCollection;
