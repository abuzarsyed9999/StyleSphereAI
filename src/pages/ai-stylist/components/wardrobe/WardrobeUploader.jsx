// src/pages/ai-stylist/components/wardrobe/WardrobeUploader.jsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Upload,
  Camera,
  X,
  Check,
  AlertCircle,
  Loader,
  Sparkles,
  Tag,
  Shirt,
  Ruler,
  Palette,
  Calendar,
  DollarSign,
  FileText,
  Plus,
  Minus,
  Save,
  RefreshCw,
} from "lucide-react";

const WardrobeUploader = ({
  onUpload,
  onClose,
  maxFiles = 10,
  maxSize = 5 * 1024 * 1024, // 5MB
}) => {
  const { isDark } = useTheme();
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errors, setErrors] = useState([]);
  const [currentStep, setCurrentStep] = useState(1); // 1: upload, 2: details, 3: ai analysis
  const [itemDetails, setItemDetails] = useState([]);
  const [aiAnalysis, setAiAnalysis] = useState(null);

  const categories = [
    { id: "tops", label: "Tops", icon: Shirt },
    { id: "bottoms", label: "Bottoms", icon: Shirt },
    { id: "ethnic", label: "Ethnic", icon: Shirt },
    { id: "footwear", label: "Footwear", icon: Shirt },
    { id: "accessories", label: "Accessories", icon: Shirt },
    { id: "outerwear", label: "Outerwear", icon: Shirt },
  ];

  const validateFile = (file) => {
    if (!file.type.startsWith("image/")) {
      return "File must be an image";
    }
    if (file.size > maxSize) {
      return `File size exceeds ${maxSize / 1024 / 1024}MB`;
    }
    return null;
  };

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const validFiles = [];
    const newErrors = [];

    selectedFiles.forEach((file) => {
      const error = validateFile(file);
      if (error) {
        newErrors.push({ file: file.name, error });
      } else {
        validFiles.push(file);
      }
    });

    if (files.length + validFiles.length > maxFiles) {
      newErrors.push({
        file: "Multiple",
        error: `Maximum ${maxFiles} files allowed`,
      });
    } else {
      setFiles((prev) => [...prev, ...validFiles]);

      // Create previews
      validFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          setPreviews((prev) => [...prev, e.target.result]);
          setItemDetails((prev) => [
            ...prev,
            {
              name: "",
              category: "",
              brand: "",
              size: "",
              color: "",
              price: "",
              notes: "",
            },
          ]);
        };
        reader.readAsDataURL(file);
      });
    }

    setErrors(newErrors);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
    setItemDetails((prev) => prev.filter((_, i) => i !== index));
  };

  const updateItemDetail = (index, field, value) => {
    setItemDetails((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  const startAIAnalysis = () => {
    setUploading(true);
    setProgress(0);

    // Simulate AI analysis
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setCurrentStep(3);
          setAiAnalysis({
            categories: ["tops", "ethnic"],
            colors: ["red", "blue"],
            seasons: ["summer", "festival"],
            occasions: ["casual", "party"],
            confidence: 92,
          });
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const handleSubmit = () => {
    const itemsWithDetails = files.map((file, index) => ({
      file,
      details: itemDetails[index],
      preview: previews[index],
    }));
    onUpload?.(itemsWithDetails);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm`}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className={`relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-4 border-b border-gray-200 dark:border-gray-700 bg-inherit">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Add to Wardrobe</h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2 mt-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex-1">
                <div
                  className={`h-1 rounded-full transition-all ${
                    step <= currentStep
                      ? "bg-gradient-to-r from-orange-500 to-pink-500"
                      : "bg-gray-200 dark:bg-gray-700"
                  }`}
                />
                <p
                  className={`text-[10px] mt-1 ${
                    step === currentStep ? "text-orange-500" : "text-gray-500"
                  }`}
                >
                  {step === 1 && "Upload"}
                  {step === 2 && "Details"}
                  {step === 3 && "AI Analysis"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Step 1: Upload */}
          {currentStep === 1 && (
            <div className="space-y-4">
              {/* Upload Area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  isDark
                    ? "border-gray-700 hover:border-gray-600"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                  <Upload size={24} className="text-white" />
                </div>
                <p className="text-sm font-medium mb-1">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-gray-500">
                  JPG, PNG, WebP up to {maxSize / 1024 / 1024}MB ({maxFiles}{" "}
                  files max)
                </p>
              </div>

              {/* Errors */}
              <AnimatePresence>
                {errors.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
                  >
                    {errors.map((err, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-red-600 dark:text-red-400"
                      >
                        <AlertCircle size={12} className="mt-0.5" />
                        <span>
                          {err.file}: {err.error}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Previews */}
              {previews.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-medium">
                    Selected Files ({previews.length})
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {previews.map((preview, idx) => (
                      <div key={idx} className="relative group">
                        <img
                          src={preview}
                          alt={`Preview ${idx + 1}`}
                          className="w-full aspect-square object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removeFile(idx)}
                          className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => setCurrentStep(2)}
                  disabled={files.length === 0}
                  className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50"
                >
                  Next: Add Details
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Add Details */}
          {currentStep === 2 && (
            <div className="space-y-4">
              {previews.map((preview, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg border ${isDark ? "border-gray-700" : "border-gray-200"}`}
                >
                  <div className="flex gap-3 mb-3">
                    <img
                      src={preview}
                      alt=""
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <input
                        type="text"
                        value={itemDetails[idx]?.name}
                        onChange={(e) =>
                          updateItemDetail(idx, "name", e.target.value)
                        }
                        placeholder="Item name"
                        className="w-full px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded mb-1"
                      />
                      <input
                        type="text"
                        value={itemDetails[idx]?.brand}
                        onChange={(e) =>
                          updateItemDetail(idx, "brand", e.target.value)
                        }
                        placeholder="Brand"
                        className="w-full px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={itemDetails[idx]?.category}
                      onChange={(e) =>
                        updateItemDetail(idx, "category", e.target.value)
                      }
                      className="px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded"
                    >
                      <option value="">Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      value={itemDetails[idx]?.size}
                      onChange={(e) =>
                        updateItemDetail(idx, "size", e.target.value)
                      }
                      placeholder="Size"
                      className="px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded"
                    />

                    <input
                      type="text"
                      value={itemDetails[idx]?.color}
                      onChange={(e) =>
                        updateItemDetail(idx, "color", e.target.value)
                      }
                      placeholder="Color"
                      className="px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded"
                    />

                    <input
                      type="number"
                      value={itemDetails[idx]?.price}
                      onChange={(e) =>
                        updateItemDetail(idx, "price", e.target.value)
                      }
                      placeholder="Price"
                      className="px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded"
                    />
                  </div>

                  <textarea
                    value={itemDetails[idx]?.notes}
                    onChange={(e) =>
                      updateItemDetail(idx, "notes", e.target.value)
                    }
                    placeholder="Notes (optional)"
                    rows={2}
                    className="w-full mt-2 px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded"
                  />
                </div>
              ))}

              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={startAIAnalysis}
                  className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles size={16} />
                  Analyze with AI
                </button>
              </div>
            </div>
          )}

          {/* Step 3: AI Analysis */}
          {currentStep === 3 && (
            <div className="space-y-4">
              {uploading ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-sm mb-2">AI is analyzing your items...</p>
                  <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-gradient-to-r from-orange-500 to-pink-500"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="p-4 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles size={18} className="text-orange-500" />
                      <h3 className="text-sm font-semibold">
                        AI Analysis Complete
                      </h3>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs">
                        <span className="font-medium">
                          Detected Categories:
                        </span>{" "}
                        {aiAnalysis?.categories.join(", ")}
                      </p>
                      <p className="text-xs">
                        <span className="font-medium">Colors:</span>{" "}
                        {aiAnalysis?.colors.join(", ")}
                      </p>
                      <p className="text-xs">
                        <span className="font-medium">Suitable for:</span>{" "}
                        {aiAnalysis?.seasons.join(", ")}
                      </p>
                      <p className="text-xs">
                        <span className="font-medium">Perfect for:</span>{" "}
                        {aiAnalysis?.occasions.join(", ")}
                      </p>
                      <p className="text-xs text-green-500 mt-2">
                        AI Confidence: {aiAnalysis?.confidence}%
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
                    >
                      <Save size={16} />
                      Save to Wardrobe
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WardrobeUploader;
