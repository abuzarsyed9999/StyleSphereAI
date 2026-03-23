// src/pages/ai-stylist/components/tryon/ImageUploader.jsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Upload,
  Image,
  X,
  Check,
  AlertCircle,
  Crop,
  RotateCw,
  RefreshCw,
  Download,
  Maximize2,
  Minimize2,
  Scissors,
  Move,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const ImageUploader = ({
  onUpload,
  onCancel,
  acceptedTypes = ["image/jpeg", "image/png", "image/webp"],
  maxSize = 5 * 1024 * 1024, // 5MB
  multiple = false,
  showPreview = true,
  allowEditing = true,
}) => {
  const { isDark } = useTheme();
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [errors, setErrors] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [editingIndex, setEditingIndex] = useState(-1);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const validateFile = (file) => {
    if (!acceptedTypes.includes(file.type)) {
      return `File type ${file.type} not supported`;
    }
    if (file.size > maxSize) {
      return `File size exceeds ${maxSize / 1024 / 1024}MB`;
    }
    return null;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    processFiles(droppedFiles);
  };

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    processFiles(selectedFiles);
  };

  const processFiles = (newFiles) => {
    const validFiles = [];
    const newErrors = [];

    newFiles.forEach((file) => {
      const error = validateFile(file);
      if (error) {
        newErrors.push({ file: file.name, error });
      } else {
        validFiles.push(file);
      }
    });

    if (multiple) {
      setFiles((prev) => [...prev, ...validFiles]);
    } else {
      setFiles(validFiles.slice(0, 1));
    }

    setErrors(newErrors);

    // Create previews
    validFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviews((prev) => [...prev, e.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 100));
      setUploadProgress(i);
    }

    onUpload?.(files);
    setIsUploading(false);
    setUploadProgress(0);
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
  };

  const saveEdit = () => {
    setEditingIndex(-1);
    setZoom(1);
    setRotation(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-xl p-6`}
    >
      <h3 className="text-lg font-semibold mb-4">Upload Photos</h3>

      {/* Upload Area */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-xl p-8 mb-4 cursor-pointer
          transition-all duration-200
          ${
            isDragging
              ? "border-orange-500 bg-orange-500/5"
              : isDark
                ? "border-gray-700 hover:border-gray-600"
                : "border-gray-300 hover:border-gray-400"
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={acceptedTypes.join(",")}
          multiple={multiple}
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
            <Upload size={24} className="text-white" />
          </div>
          <p className="text-sm font-medium mb-1">
            {isDragging
              ? "Drop files here"
              : "Click to upload or drag and drop"}
          </p>
          <p className="text-xs text-gray-500">
            Supported formats: JPG, PNG, WebP (Max {maxSize / 1024 / 1024}MB)
          </p>
        </div>
      </div>

      {/* Errors */}
      <AnimatePresence>
        {errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
          >
            {errors.map((err, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 text-xs text-red-600 dark:text-red-400"
              >
                <AlertCircle size={12} className="mt-0.5 flex-shrink-0" />
                <span>
                  {err.file}: {err.error}
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Previews */}
      {showPreview && previews.length > 0 && (
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              Selected Files ({previews.length})
            </span>
            <button
              onClick={() => {
                setFiles([]);
                setPreviews([]);
              }}
              className="text-xs text-red-500 hover:underline"
            >
              Clear all
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {previews.map((preview, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative group"
              >
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <img
                    src={preview}
                    alt={`Preview ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                  {allowEditing && (
                    <button
                      onClick={() => handleEdit(idx)}
                      className="p-1.5 bg-white rounded-full hover:bg-orange-500 hover:text-white transition-all"
                    >
                      <Crop size={14} />
                    </button>
                  )}
                  <button
                    onClick={() => removeFile(idx)}
                    className="p-1.5 bg-white rounded-full hover:bg-red-500 hover:text-white transition-all"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* File info */}
                <div className="absolute bottom-1 left-1 right-1">
                  <p className="text-[8px] text-white bg-black/50 px-1 py-0.5 rounded truncate">
                    {files[idx]?.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Editing Modal */}
      <AnimatePresence>
        {editingIndex >= 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setEditingIndex(-1)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className={`relative max-w-2xl w-full rounded-xl ${
                isDark ? "bg-gray-800" : "bg-white"
              } p-6`}
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="text-lg font-semibold mb-4">Edit Image</h4>

              {/* Image Editor */}
              <div className="relative aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden mb-4">
                <motion.img
                  src={previews[editingIndex]}
                  alt="Editing"
                  className="w-full h-full object-contain"
                  style={{
                    transform: `scale(${zoom}) rotate(${rotation}deg)`,
                  }}
                />
              </div>

              {/* Edit Controls */}
              <div className="space-y-4">
                <div>
                  <label className="text-xs block mb-1">Zoom</label>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-xs block mb-1">Rotation</label>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={rotation}
                    onChange={(e) => setRotation(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setZoom(1)}
                    className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Reset Zoom
                  </button>
                  <button
                    onClick={() => setRotation(0)}
                    className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Reset Rotation
                  </button>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={saveEdit}
                    className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all"
                  >
                    Apply Changes
                  </button>
                  <button
                    onClick={() => setEditingIndex(-1)}
                    className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Progress */}
      <AnimatePresence>
        {isUploading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mb-4"
          >
            <div className="flex items-center justify-between text-xs mb-1">
              <span>Uploading...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${uploadProgress}%` }}
                className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleUpload}
          disabled={files.length === 0 || isUploading}
          className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isUploading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload size={16} />
              Upload {files.length} {files.length === 1 ? "File" : "Files"}
            </>
          )}
        </button>
        {onCancel && (
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            Cancel
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default ImageUploader;
