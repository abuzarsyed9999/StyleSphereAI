// // src/pages/ai-stylist/components/size/MeasurementForm.jsx
// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { useTheme } from "../../../../context/ThemeContext";
// import {
//   Ruler,
//   User,
//   Scale,
//   Heart,
//   Activity,
//   HelpCircle,
//   Save,
//   RefreshCw,
//   Check,
//   X,
//   AlertCircle,
//   ArrowRight,
//   ArrowLeft,
//   Camera,
//   Upload,
// } from "lucide-react";

// const MeasurementForm = ({
//   onSave,
//   onNext,
//   onBack,
//   initialMeasurements = {},
//   showGuide = true,
// }) => {
//   const { isDark } = useTheme();
//   const [measurements, setMeasurements] = useState({
//     height: initialMeasurements.height || 170,
//     weight: initialMeasurements.weight || 70,
//     chest: initialMeasurements.chest || 96,
//     waist: initialMeasurements.waist || 82,
//     hips: initialMeasurements.hips || 98,
//     shoulder: initialMeasurements.shoulder || 45,
//     sleeve: initialMeasurements.sleeve || 62,
//     inseam: initialMeasurements.inseam || 78,
//     neck: initialMeasurements.neck || 38,
//     ...initialMeasurements,
//   });

//   const [activeSection, setActiveSection] = useState("basic");
//   const [errors, setErrors] = useState({});

//   const sections = [
//     { id: "basic", label: "Basic Info", icon: User },
//     { id: "upper", label: "Upper Body", icon: Heart },
//     { id: "lower", label: "Lower Body", icon: Activity },
//   ];

//   const validateForm = () => {
//     const newErrors = {};
//     if (!measurements.height) newErrors.height = "Height is required";
//     if (!measurements.weight) newErrors.weight = "Weight is required";
//     if (!measurements.chest) newErrors.chest = "Chest measurement is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = () => {
//     if (validateForm()) {
//       onSave?.(measurements);
//       onNext?.();
//     }
//   };

//   const handleChange = (field, value) => {
//     setMeasurements({ ...measurements, [field]: parseInt(value) || 0 });
//     if (errors[field]) {
//       setErrors({ ...errors, [field]: null });
//     }
//   };

//   const calculateBMI = () => {
//     const heightInM = measurements.height / 100;
//     return (measurements.weight / (heightInM * heightInM)).toFixed(1);
//   };

//   const getBMICategory = (bmi) => {
//     if (bmi < 18.5) return { label: "Underweight", color: "#3b82f6" };
//     if (bmi < 25) return { label: "Normal", color: "#10b981" };
//     if (bmi < 30) return { label: "Overweight", color: "#f97316" };
//     return { label: "Obese", color: "#ef4444" };
//   };

//   const bmi = calculateBMI();
//   const bmiCategory = getBMICategory(bmi);

//   return (
//     <div
//       className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
//     >
//       {/* Header */}
//       <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
//         <div className="flex items-center gap-2">
//           <Ruler size={18} className="text-orange-500" />
//           <h3 className="text-lg font-semibold">Body Measurements</h3>
//         </div>
//         <p className="text-sm text-gray-500 mt-1">
//           Enter your measurements for accurate size prediction
//         </p>
//       </div>

//       {/* Section Tabs */}
//       <div className="flex border-b border-gray-200 dark:border-gray-700">
//         {sections.map((section) => {
//           const Icon = section.icon;
//           return (
//             <button
//               key={section.id}
//               onClick={() => setActiveSection(section.id)}
//               className={`flex-1 py-2 text-xs font-medium transition-all flex items-center justify-center gap-1 ${
//                 activeSection === section.id
//                   ? "text-orange-500 border-b-2 border-orange-500"
//                   : "text-gray-500 hover:text-orange-500"
//               }`}
//             >
//               <Icon size={14} />
//               {section.label}
//             </button>
//           );
//         })}
//       </div>

//       {/* Form Content */}
//       <div className="p-4">
//         {/* Basic Info Section */}
//         {activeSection === "basic" && (
//           <div className="space-y-4">
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Height (cm) <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.height}
//                   onChange={(e) => handleChange("height", e.target.value)}
//                   className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
//                     errors.height
//                       ? "border-red-500"
//                       : "border-gray-200 dark:border-gray-700"
//                   } ${isDark ? "bg-gray-700" : "bg-white"}`}
//                 />
//                 {errors.height && (
//                   <p className="text-xs text-red-500 mt-1">{errors.height}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Weight (kg) <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.weight}
//                   onChange={(e) => handleChange("weight", e.target.value)}
//                   className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
//                     errors.weight
//                       ? "border-red-500"
//                       : "border-gray-200 dark:border-gray-700"
//                   } ${isDark ? "bg-gray-700" : "bg-white"}`}
//                 />
//                 {errors.weight && (
//                   <p className="text-xs text-red-500 mt-1">{errors.weight}</p>
//                 )}
//               </div>
//             </div>

//             {/* BMI Display */}
//             <div
//               className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//             >
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-xs text-gray-500">Your BMI</p>
//                   <p className="text-xl font-bold">{bmi}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-gray-500">Category</p>
//                   <p
//                     className="text-sm font-medium"
//                     style={{ color: bmiCategory.color }}
//                   >
//                     {bmiCategory.label}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Quick Actions */}
//             <div className="flex gap-2">
//               <button className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center justify-center gap-1">
//                 <Camera size={12} />
//                 Take Photo
//               </button>
//               <button className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center justify-center gap-1">
//                 <Upload size={12} />
//                 Upload
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Upper Body Section */}
//         {activeSection === "upper" && (
//           <div className="space-y-4">
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Chest (cm)
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.chest}
//                   onChange={(e) => handleChange("chest", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Waist (cm)
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.waist}
//                   onChange={(e) => handleChange("waist", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Shoulder (cm)
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.shoulder}
//                   onChange={(e) => handleChange("shoulder", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Sleeve (cm)
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.sleeve}
//                   onChange={(e) => handleChange("sleeve", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Neck (cm)
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.neck}
//                   onChange={(e) => handleChange("neck", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//                 />
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Lower Body Section */}
//         {activeSection === "lower" && (
//           <div className="space-y-4">
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Hips (cm)
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.hips}
//                   onChange={(e) => handleChange("hips", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Inseam (cm)
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.inseam}
//                   onChange={(e) => handleChange("inseam", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Thigh (cm)
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.thigh || ""}
//                   onChange={(e) => handleChange("thigh", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Calf (cm)
//                 </label>
//                 <input
//                   type="number"
//                   value={measurements.calf || ""}
//                   onChange={(e) => handleChange("calf", e.target.value)}
//                   className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
//                 />
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Help Tips */}
//         {showGuide && (
//           <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
//             <div className="flex items-start gap-2">
//               <HelpCircle size={14} className="text-blue-500 mt-0.5" />
//               <div>
//                 <p className="text-xs font-medium text-blue-700 dark:text-blue-300">
//                   Measurement Tips
//                 </p>
//                 <p className="text-[10px] text-blue-600 dark:text-blue-400 mt-1">
//                   • Measure around the fullest part of your chest • Keep the
//                   tape snug but not tight • Stand straight and relaxed • For
//                   best results, have someone help you
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Footer */}
//       <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
//         <div className="flex gap-2">
//           {onBack && (
//             <button
//               onClick={onBack}
//               className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center gap-1"
//             >
//               <ArrowLeft size={14} />
//               Back
//             </button>
//           )}
//           <button
//             onClick={handleSubmit}
//             className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
//           >
//             Save & Continue
//             <ArrowRight size={16} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MeasurementForm;

// src/pages/ai-stylist/components/size/MeasurementForm.jsx
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Ruler,
  User,
  Scale,
  Heart,
  Activity,
  HelpCircle,
  Save,
  RefreshCw,
  Check,
  X,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Camera,
  Upload,
} from "lucide-react";

const MeasurementForm = ({
  onSave,
  onNext,
  onBack,
  initialMeasurements = {},
  showGuide = true,
}) => {
  const { isDark } = useTheme();

  // ✅ FIXED: Added state and ref for file upload
  const [measurements, setMeasurements] = useState({
    height: initialMeasurements.height || 170,
    weight: initialMeasurements.weight || 70,
    chest: initialMeasurements.chest || 96,
    waist: initialMeasurements.waist || 82,
    hips: initialMeasurements.hips || 98,
    shoulder: initialMeasurements.shoulder || 45,
    sleeve: initialMeasurements.sleeve || 62,
    inseam: initialMeasurements.inseam || 78,
    neck: initialMeasurements.neck || 38,
    ...initialMeasurements,
  });

  // ✅ NEW: File upload state
  const [measurementPhoto, setMeasurementPhoto] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const measurementFileRef = useRef(null);

  const [activeSection, setActiveSection] = useState("basic");
  const [errors, setErrors] = useState({});

  const sections = [
    { id: "basic", label: "Basic Info", icon: User },
    { id: "upper", label: "Upper Body", icon: Heart },
    { id: "lower", label: "Lower Body", icon: Activity },
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!measurements.height) newErrors.height = "Height is required";
    if (!measurements.weight) newErrors.weight = "Weight is required";
    if (!measurements.chest) newErrors.chest = "Chest measurement is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Include photo URL if uploaded
      const dataToSave = measurementPhoto
        ? { ...measurements, photo: measurementPhoto }
        : measurements;
      onSave?.(dataToSave);
      onNext?.();
    }
  };

  const handleChange = (field, value) => {
    setMeasurements({ ...measurements, [field]: parseInt(value) || 0 });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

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
      setMeasurementPhoto(previewUrl);
      setUploadError("");
    }
  };

  // ✅ NEW: Handle take photo (mobile camera)
  const handleTakePhoto = () => {
    if (measurementFileRef.current) {
      // Set capture attribute for mobile camera
      measurementFileRef.current.setAttribute("capture", "environment");
      measurementFileRef.current.click();
    }
  };

  // ✅ NEW: Remove uploaded photo
  const handleRemovePhoto = () => {
    setMeasurementPhoto(null);
    if (measurementFileRef.current) {
      measurementFileRef.current.value = "";
    }
  };

  const calculateBMI = () => {
    const heightInM = measurements.height / 100;
    return (measurements.weight / (heightInM * heightInM)).toFixed(1);
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { label: "Underweight", color: "#3b82f6" };
    if (bmi < 25) return { label: "Normal", color: "#10b981" };
    if (bmi < 30) return { label: "Overweight", color: "#f97316" };
    return { label: "Obese", color: "#ef4444" };
  };

  const bmi = calculateBMI();
  const bmiCategory = getBMICategory(bmi);

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center gap-2">
          <Ruler size={18} className="text-orange-500" />
          <h3 className="text-lg font-semibold">Body Measurements</h3>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Enter your measurements for accurate size prediction
        </p>
      </div>

      {/* Section Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex-1 py-2 text-xs font-medium transition-all flex items-center justify-center gap-1 ${
                activeSection === section.id
                  ? "text-orange-500 border-b-2 border-orange-500"
                  : "text-gray-500 hover:text-orange-500"
              }`}
            >
              <Icon size={14} />
              {section.label}
            </button>
          );
        })}
      </div>

      {/* Form Content */}
      <div className="p-4">
        {/* Basic Info Section */}
        {activeSection === "basic" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Height (cm) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={measurements.height}
                  onChange={(e) => handleChange("height", e.target.value)}
                  className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                    errors.height
                      ? "border-red-500"
                      : "border-gray-200 dark:border-gray-700"
                  } ${isDark ? "bg-gray-700" : "bg-white"}`}
                />
                {errors.height && (
                  <p className="text-xs text-red-500 mt-1">{errors.height}</p>
                )}
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Weight (kg) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={measurements.weight}
                  onChange={(e) => handleChange("weight", e.target.value)}
                  className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                    errors.weight
                      ? "border-red-500"
                      : "border-gray-200 dark:border-gray-700"
                  } ${isDark ? "bg-gray-700" : "bg-white"}`}
                />
                {errors.weight && (
                  <p className="text-xs text-red-500 mt-1">{errors.weight}</p>
                )}
              </div>
            </div>

            {/* BMI Display */}
            <div
              className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Your BMI</p>
                  <p className="text-xl font-bold">{bmi}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Category</p>
                  <p
                    className="text-sm font-medium"
                    style={{ color: bmiCategory.color }}
                  >
                    {bmiCategory.label}
                  </p>
                </div>
              </div>
            </div>

            {/* ✅ FIXED: Quick Actions with working upload/camera */}
            <div className="space-y-2">
              <div className="flex gap-2">
                <button
                  onClick={handleTakePhoto}
                  className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center justify-center gap-1"
                >
                  <Camera size={12} />
                  Take Photo
                </button>
                <button
                  onClick={() => measurementFileRef.current?.click()}
                  className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center justify-center gap-1"
                >
                  <Upload size={12} />
                  Upload
                </button>
              </div>

              {/* ✅ NEW: Hidden file input */}
              <input
                ref={measurementFileRef}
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
              {measurementPhoto && (
                <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <img
                    src={measurementPhoto}
                    alt="Measurement preview"
                    className="w-16 h-16 rounded object-cover border-2 border-orange-500"
                  />
                  <div className="flex-1">
                    <p className="text-[10px] text-gray-500">Photo uploaded</p>
                    <p className="text-[8px] text-gray-400">Click to replace</p>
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
          </div>
        )}

        {/* Upper Body Section */}
        {activeSection === "upper" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Chest (cm)
                </label>
                <input
                  type="number"
                  value={measurements.chest}
                  onChange={(e) => handleChange("chest", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Waist (cm)
                </label>
                <input
                  type="number"
                  value={measurements.waist}
                  onChange={(e) => handleChange("waist", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Shoulder (cm)
                </label>
                <input
                  type="number"
                  value={measurements.shoulder}
                  onChange={(e) => handleChange("shoulder", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Sleeve (cm)
                </label>
                <input
                  type="number"
                  value={measurements.sleeve}
                  onChange={(e) => handleChange("sleeve", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Neck (cm)
                </label>
                <input
                  type="number"
                  value={measurements.neck}
                  onChange={(e) => handleChange("neck", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Lower Body Section */}
        {activeSection === "lower" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Hips (cm)
                </label>
                <input
                  type="number"
                  value={measurements.hips}
                  onChange={(e) => handleChange("hips", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Inseam (cm)
                </label>
                <input
                  type="number"
                  value={measurements.inseam}
                  onChange={(e) => handleChange("inseam", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Thigh (cm)
                </label>
                <input
                  type="number"
                  value={measurements.thigh || ""}
                  onChange={(e) => handleChange("thigh", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Calf (cm)
                </label>
                <input
                  type="number"
                  value={measurements.calf || ""}
                  onChange={(e) => handleChange("calf", e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Help Tips */}
        {showGuide && (
          <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-start gap-2">
              <HelpCircle size={14} className="text-blue-500 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-blue-700 dark:text-blue-300">
                  Measurement Tips
                </p>
                <p className="text-[10px] text-blue-600 dark:text-blue-400 mt-1">
                  • Measure around the fullest part of your chest • Keep the
                  tape snug but not tight • Stand straight and relaxed • For
                  best results, have someone help you
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex gap-2">
          {onBack && (
            <button
              onClick={onBack}
              className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center gap-1"
            >
              <ArrowLeft size={14} />
              Back
            </button>
          )}
          <button
            onClick={handleSubmit}
            className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
          >
            Save & Continue
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MeasurementForm;
