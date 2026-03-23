// // src/pages/ai-stylist/components/size/FitFeedback.jsx
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../../../context/ThemeContext";
// import {
//   ThumbsUp,
//   ThumbsDown,
//   Meh,
//   Check,
//   X,
//   Ruler,
//   Shirt,
//   Footprints,
//   MessageCircle,
//   Send,
//   Star,
//   Award,
//   TrendingUp,
//   Camera,
//   Upload,
// } from "lucide-react";

// const FitFeedback = ({
//   product,
//   onSubmit,
//   onSkip,
//   size = "M",
//   showPhoto = true,
// }) => {
//   const { isDark } = useTheme();
//   const [fit, setFit] = useState(null);
//   const [comfort, setComfort] = useState(null);
//   const [comment, setComment] = useState("");
//   const [photo, setPhoto] = useState(null);
//   const [step, setStep] = useState(1);

//   const fitOptions = [
//     {
//       id: "perfect",
//       label: "Perfect Fit",
//       icon: ThumbsUp,
//       color: "#10b981",
//       emoji: "✨",
//     },
//     {
//       id: "tight",
//       label: "Too Tight",
//       icon: ThumbsDown,
//       color: "#f97316",
//       emoji: "🔴",
//     },
//     {
//       id: "loose",
//       label: "Too Loose",
//       icon: Meh,
//       color: "#3b82f6",
//       emoji: "🔵",
//     },
//     {
//       id: "long",
//       label: "Too Long",
//       icon: Ruler,
//       color: "#8b5cf6",
//       emoji: "📏",
//     },
//     {
//       id: "short",
//       label: "Too Short",
//       icon: Ruler,
//       color: "#ec4899",
//       emoji: "📐",
//     },
//   ];

//   const comfortOptions = [
//     { id: "comfortable", label: "Comfortable", emoji: "😊" },
//     { id: "okay", label: "Okay", emoji: "😐" },
//     { id: "uncomfortable", label: "Uncomfortable", emoji: "😣" },
//   ];

//   const handleSubmit = () => {
//     onSubmit?.({
//       product,
//       size,
//       fit,
//       comfort,
//       comment,
//       photo,
//       date: new Date().toISOString(),
//     });
//   };

//   return (
//     <div
//       className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
//     >
//       {/* Header */}
//       <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
//         <div className="flex items-center gap-2">
//           <ThumbsUp size={18} className="text-orange-500" />
//           <h3 className="text-lg font-semibold">Fit Feedback</h3>
//         </div>
//         <p className="text-sm text-gray-500 mt-1">
//           Help AI learn from your experience
//         </p>
//       </div>

//       {/* Product Preview */}
//       {product && (
//         <div className="p-4 border-b border-gray-200 dark:border-gray-700">
//           <div className="flex items-center gap-3">
//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-12 h-12 object-cover rounded"
//             />
//             <div>
//               <p className="text-sm font-medium">{product.name}</p>
//               <p className="text-xs text-gray-500">
//                 Size {size} • {product.brand}
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Step Indicator */}
//       <div className="px-4 pt-4">
//         <div className="flex items-center gap-1">
//           {[1, 2, 3].map((s) => (
//             <div
//               key={s}
//               className={`flex-1 h-1 rounded-full transition-all ${
//                 s <= step ? "bg-orange-500" : "bg-gray-200 dark:bg-gray-700"
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Step 1: Fit */}
//       {step === 1 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="p-4 space-y-3"
//         >
//           <h4 className="text-sm font-medium">How did it fit?</h4>
//           <div className="grid grid-cols-2 gap-2">
//             {fitOptions.map((option) => {
//               const Icon = option.icon;
//               const isSelected = fit === option.id;
//               return (
//                 <button
//                   key={option.id}
//                   onClick={() => setFit(option.id)}
//                   className={`p-3 rounded-lg border-2 transition-all ${
//                     isSelected
//                       ? "border-orange-500 bg-orange-500/10"
//                       : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
//                   }`}
//                 >
//                   <div className="flex items-center gap-2">
//                     <Icon size={16} style={{ color: option.color }} />
//                     <span className="text-sm">{option.label}</span>
//                   </div>
//                 </button>
//               );
//             })}
//           </div>

//           <button
//             onClick={() => setStep(2)}
//             disabled={!fit}
//             className="w-full mt-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all disabled:opacity-50"
//           >
//             Next
//           </button>
//         </motion.div>
//       )}

//       {/* Step 2: Comfort */}
//       {step === 2 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="p-4 space-y-3"
//         >
//           <h4 className="text-sm font-medium">How comfortable was it?</h4>
//           <div className="flex gap-2">
//             {comfortOptions.map((option) => (
//               <button
//                 key={option.id}
//                 onClick={() => setComfort(option.id)}
//                 className={`flex-1 p-3 rounded-lg border-2 transition-all ${
//                   comfort === option.id
//                     ? "border-orange-500 bg-orange-500/10"
//                     : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
//                 }`}
//               >
//                 <span className="text-2xl block mb-1">{option.emoji}</span>
//                 <span className="text-xs">{option.label}</span>
//               </button>
//             ))}
//           </div>

//           <div className="flex gap-2 mt-4">
//             <button
//               onClick={() => setStep(1)}
//               className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600"
//             >
//               Back
//             </button>
//             <button
//               onClick={() => setStep(3)}
//               disabled={!comfort}
//               className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all disabled:opacity-50"
//             >
//               Next
//             </button>
//           </div>
//         </motion.div>
//       )}

//       {/* Step 3: Comments & Photo */}
//       {step === 3 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="p-4 space-y-3"
//         >
//           <h4 className="text-sm font-medium">
//             Additional feedback (optional)
//           </h4>

//           <textarea
//             value={comment}
//             onChange={(e) => setComment(e.target.value)}
//             placeholder="Tell us more about the fit..."
//             rows={3}
//             className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//           />

//           {showPhoto && (
//             <div className="flex gap-2">
//               <button className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-600 flex items-center justify-center gap-1">
//                 <Camera size={14} />
//                 Take Photo
//               </button>
//               <button className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-600 flex items-center justify-center gap-1">
//                 <Upload size={14} />
//                 Upload
//               </button>
//             </div>
//           )}

//           <div className="flex gap-2 mt-4">
//             <button
//               onClick={() => setStep(2)}
//               className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600"
//             >
//               Back
//             </button>
//             <button
//               onClick={handleSubmit}
//               className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
//             >
//               <Send size={14} />
//               Submit Feedback
//             </button>
//           </div>
//         </motion.div>
//       )}

//       {/* Skip Option */}
//       {step === 1 && (
//         <div className="px-4 pb-4 text-center">
//           <button
//             onClick={onSkip}
//             className="text-xs text-gray-500 hover:text-orange-500"
//           >
//             Not now, skip
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default FitFeedback;

// src/pages/ai-stylist/components/size/FitFeedback.jsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  ThumbsUp,
  ThumbsDown,
  Meh,
  Check,
  X,
  Ruler,
  Shirt,
  Footprints,
  MessageCircle,
  Send,
  Star,
  Award,
  TrendingUp,
  Camera,
  Upload,
} from "lucide-react";

const FitFeedback = ({
  product,
  onSubmit,
  onSkip,
  size = "M",
  showPhoto = true,
}) => {
  const { isDark } = useTheme();

  // ✅ FIXED: Added state and ref for file upload
  const [fit, setFit] = useState(null);
  const [comfort, setComfort] = useState(null);
  const [comment, setComment] = useState("");
  const [fitPhoto, setFitPhoto] = useState(null); // ✅ NEW
  const [uploadError, setUploadError] = useState(""); // ✅ NEW
  const fitFileRef = useRef(null); // ✅ NEW
  const [step, setStep] = useState(1);

  const fitOptions = [
    {
      id: "perfect",
      label: "Perfect Fit",
      icon: ThumbsUp,
      color: "#10b981",
      emoji: "✨",
    },
    {
      id: "tight",
      label: "Too Tight",
      icon: ThumbsDown,
      color: "#f97316",
      emoji: "🔴",
    },
    {
      id: "loose",
      label: "Too Loose",
      icon: Meh,
      color: "#3b82f6",
      emoji: "🔵",
    },
    {
      id: "long",
      label: "Too Long",
      icon: Ruler,
      color: "#8b5cf6",
      emoji: "📏",
    },
    {
      id: "short",
      label: "Too Short",
      icon: Ruler,
      color: "#ec4899",
      emoji: "📐",
    },
  ];

  const comfortOptions = [
    { id: "comfortable", label: "Comfortable", emoji: "😊" },
    { id: "okay", label: "Okay", emoji: "😐" },
    { id: "uncomfortable", label: "Uncomfortable", emoji: "😣" },
  ];

  // ✅ NEW: Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setUploadError("Please select an image file (JPG, PNG, etc.)");
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setUploadError("Image must be less than 5MB");
        return;
      }
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setFitPhoto(previewUrl);
      setUploadError("");
    }
  };

  // ✅ NEW: Handle take photo (mobile camera)
  const handleTakePhoto = () => {
    if (fitFileRef.current) {
      fitFileRef.current.setAttribute("capture", "environment");
      fitFileRef.current.click();
    }
  };

  // ✅ NEW: Remove uploaded photo
  const handleRemovePhoto = () => {
    setFitPhoto(null);
    if (fitFileRef.current) {
      fitFileRef.current.value = "";
    }
  };

  const handleSubmit = () => {
    onSubmit?.({
      product,
      size,
      fit,
      comfort,
      comment,
      photo: fitPhoto, // ✅ Include photo if uploaded
      date: new Date().toISOString(),
    });
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center gap-2">
          <ThumbsUp size={18} className="text-orange-500" />
          <h3 className="text-lg font-semibold">Fit Feedback</h3>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Help AI learn from your experience
        </p>
      </div>

      {/* Product Preview */}
      {product && (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <img
              src={product.image}
              alt={product.name}
              className="w-12 h-12 object-cover rounded"
            />
            <div>
              <p className="text-sm font-medium">{product.name}</p>
              <p className="text-xs text-gray-500">
                Size {size} • {product.brand}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step Indicator */}
      <div className="px-4 pt-4">
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full transition-all ${
                s <= step ? "bg-orange-500" : "bg-gray-200 dark:bg-gray-700"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step 1: Fit */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 space-y-3"
        >
          <h4 className="text-sm font-medium">How did it fit?</h4>
          <div className="grid grid-cols-2 gap-2">
            {fitOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = fit === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => setFit(option.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    isSelected
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon size={16} style={{ color: option.color }} />
                    <span className="text-sm">{option.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!fit}
            className="w-full mt-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all disabled:opacity-50"
          >
            Next
          </button>
        </motion.div>
      )}

      {/* Step 2: Comfort */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 space-y-3"
        >
          <h4 className="text-sm font-medium">How comfortable was it?</h4>
          <div className="flex gap-2">
            {comfortOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setComfort(option.id)}
                className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                  comfort === option.id
                    ? "border-orange-500 bg-orange-500/10"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                }`}
              >
                <span className="text-2xl block mb-1">{option.emoji}</span>
                <span className="text-xs">{option.label}</span>
              </button>
            ))}
          </div>

          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!comfort}
              className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </motion.div>
      )}

      {/* Step 3: Comments & Photo */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 space-y-3"
        >
          <h4 className="text-sm font-medium">
            Additional feedback (optional)
          </h4>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us more about the fit..."
            rows={3}
            className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
          />

          {/* ✅ FIXED: Photo upload with working buttons */}
          {showPhoto && (
            <div className="space-y-2">
              <div className="flex gap-2">
                <button
                  onClick={handleTakePhoto}
                  className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center justify-center gap-1"
                >
                  <Camera size={14} />
                  Take Photo
                </button>
                <button
                  onClick={() => fitFileRef.current?.click()}
                  className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center justify-center gap-1"
                >
                  <Upload size={14} />
                  Upload
                </button>
              </div>

              {/* ✅ NEW: Hidden file input */}
              <input
                ref={fitFileRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileUpload}
                className="hidden"
              />

              {/* ✅ NEW: Upload error message */}
              {uploadError && (
                <p className="text-xs text-red-500 text-center">
                  {uploadError}
                </p>
              )}

              {/* ✅ NEW: Photo preview */}
              {fitPhoto && (
                <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <img
                    src={fitPhoto}
                    alt="Fit feedback preview"
                    className="w-16 h-16 rounded object-cover border-2 border-orange-500"
                  />
                  <div className="flex-1">
                    <p className="text-[10px] text-gray-500">Photo uploaded</p>
                    <p className="text-[8px] text-gray-400">
                      Shows how it fits
                    </p>
                  </div>
                  <button
                    onClick={handleRemovePhoto}
                    className="p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setStep(2)}
              className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
            >
              <Send size={14} />
              Submit Feedback
            </button>
          </div>
        </motion.div>
      )}

      {/* Skip Option */}
      {step === 1 && (
        <div className="px-4 pb-4 text-center">
          <button
            onClick={onSkip}
            className="text-xs text-gray-500 hover:text-orange-500"
          >
            Not now, skip
          </button>
        </div>
      )}
    </div>
  );
};

export default FitFeedback;
