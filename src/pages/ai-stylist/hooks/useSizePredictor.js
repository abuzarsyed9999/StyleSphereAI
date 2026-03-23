// src/pages/ai-stylist/hooks/useSizePredictor.js
import { useState, useCallback, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useSizePredictor = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [measurements, setMeasurements] = useState(null);
  const [sizeHistory, setSizeHistory] = useState([]);
  const [predictions, setPredictions] = useState({});
  const [bodyProfile, setBodyProfile] = useState(null);

  // Load measurements and history
  useEffect(() => {
    if (user) {
      loadMeasurements();
      loadSizeHistory();
      loadBodyProfile();
    }
  }, [user]);

  const loadMeasurements = () => {
    try {
      const saved = localStorage.getItem(`measurements_${user?.id}`);
      if (saved) {
        setMeasurements(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load measurements:", err);
    }
  };

  const loadSizeHistory = () => {
    try {
      const saved = localStorage.getItem(`size_history_${user?.id}`);
      if (saved) {
        setSizeHistory(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load size history:", err);
    }
  };

  const loadBodyProfile = () => {
    try {
      const saved = localStorage.getItem(`body_profile_${user?.id}`);
      if (saved) {
        setBodyProfile(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load body profile:", err);
    }
  };

  // Save measurements
  const saveMeasurements = useCallback(
    async (newMeasurements) => {
      setLoading(true);
      try {
        setMeasurements(newMeasurements);

        if (user) {
          localStorage.setItem(
            `measurements_${user.id}`,
            JSON.stringify(newMeasurements),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to save measurements");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [user],
  );

  // Save body profile
  const saveBodyProfile = useCallback(
    async (profile) => {
      setLoading(true);
      try {
        setBodyProfile(profile);

        if (user) {
          localStorage.setItem(
            `body_profile_${user.id}`,
            JSON.stringify(profile),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to save body profile");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [user],
  );

  // Predict size for product
  const predictSize = useCallback(
    async (product) => {
      setLoading(true);
      try {
        if (!measurements) {
          setError("Please enter your measurements first");
          return null;
        }

        // Simulate AI prediction
        await new Promise((resolve) => setTimeout(resolve, 1500));

        let predictedSize = "";
        let confidence = 0;
        let alternatives = [];

        // Simple prediction logic based on measurements
        if (product.category === "shirts" || product.category === "tops") {
          const chest = measurements.chest || 96;
          if (chest < 88) predictedSize = "XS";
          else if (chest < 92) predictedSize = "S";
          else if (chest < 96) predictedSize = "M";
          else if (chest < 100) predictedSize = "L";
          else if (chest < 104) predictedSize = "XL";
          else predictedSize = "XXL";

          confidence = 94;
          alternatives = ["M", "L"];
        } else if (
          product.category === "jeans" ||
          product.category === "bottoms"
        ) {
          const waist = measurements.waist || 82;
          if (waist < 71) predictedSize = "28";
          else if (waist < 76) predictedSize = "30";
          else if (waist < 81) predictedSize = "32";
          else if (waist < 86) predictedSize = "34";
          else if (waist < 91) predictedSize = "36";
          else predictedSize = "38";

          confidence = 91;
          alternatives = ["32", "34"];
        } else if (product.category === "footwear") {
          const footLength = measurements.foot_length || 26;
          if (footLength < 24) predictedSize = "6";
          else if (footLength < 25) predictedSize = "7";
          else if (footLength < 26) predictedSize = "8";
          else if (footLength < 27) predictedSize = "9";
          else if (footLength < 28) predictedSize = "10";
          else predictedSize = "11";

          confidence = 93;
          alternatives = ["8", "9"];
        } else {
          predictedSize = "M";
          confidence = 75;
          alternatives = ["S", "L"];
        }

        const prediction = {
          product,
          predictedSize,
          confidence,
          alternatives,
          timestamp: new Date().toISOString(),
          brandFit: determineBrandFit(product.brand, predictedSize),
          notes: "Based on your body profile and past purchases",
        };

        // Cache prediction
        setPredictions((prev) => ({
          ...prev,
          [product.id]: prediction,
        }));

        return prediction;
      } catch (err) {
        setError("Failed to predict size");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [measurements],
  );

  // Determine brand fit
  const determineBrandFit = (brand, size) => {
    const brandFits = {
      "H&M": "True to size",
      Zara: "Size up",
      "Levi's": "True to size",
      Bata: "True to size",
      Nike: "Size down",
      Adidas: "True to size",
      Manyavar: "True to size",
      Arrow: "True to size",
    };

    return brandFits[brand] || "True to size";
  };

  // Record fit feedback
  const recordFitFeedback = useCallback(
    async (product, size, fit) => {
      try {
        const entry = {
          id: Date.now(),
          productId: product.id,
          productName: product.name,
          brand: product.brand,
          category: product.category,
          size,
          fit,
          date: new Date().toISOString().split("T")[0],
        };

        const updated = [entry, ...sizeHistory].slice(0, 50);
        setSizeHistory(updated);

        if (user) {
          localStorage.setItem(
            `size_history_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return entry;
      } catch (err) {
        setError("Failed to record feedback");
        return null;
      }
    },
    [sizeHistory, user],
  );

  // Get size recommendation for brand
  const getBrandSize = useCallback((brand, baseSize) => {
    const sizeMappings = {
      "H&M": { XS: "XS", S: "S", M: "M", L: "L", XL: "XL" },
      Zara: { XS: "XS", S: "S", M: "M", L: "L", XL: "XL" },
      "Levi's": { 28: "28", 30: "30", 32: "32", 34: "34", 36: "36" },
      Bata: { 6: "6", 7: "7", 8: "8", 9: "9", 10: "10" },
    };

    return sizeMappings[brand]?.[baseSize] || baseSize;
  }, []);

  // Get size chart for brand
  const getSizeChart = useCallback((brand, category) => {
    const sizeCharts = {
      "H&M": {
        shirts: [
          { size: "XS", chest: 86, waist: 74, hip: 90 },
          { size: "S", chest: 90, waist: 78, hip: 94 },
          { size: "M", chest: 94, waist: 82, hip: 98 },
          { size: "L", chest: 98, waist: 86, hip: 102 },
          { size: "XL", chest: 102, waist: 90, hip: 106 },
        ],
      },
      "Levi's": {
        jeans: [
          { size: "28", waist: 71, hip: 86 },
          { size: "30", waist: 76, hip: 91 },
          { size: "32", waist: 81, hip: 96 },
          { size: "34", waist: 86, hip: 101 },
          { size: "36", waist: 91, hip: 106 },
        ],
      },
    };

    return sizeCharts[brand]?.[category] || [];
  }, []);

  // Calculate BMI
  const calculateBMI = useCallback(() => {
    if (!measurements?.height || !measurements?.weight) return null;

    const heightInM = measurements.height / 100;
    const bmi = measurements.weight / (heightInM * heightInM);

    return {
      value: bmi.toFixed(1),
      category: getBMICategory(bmi),
    };
  }, [measurements]);

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Overweight";
    return "Obese";
  };

  // Get size statistics
  const getSizeStats = useCallback(() => {
    const perfectFits = sizeHistory.filter((h) => h.fit === "perfect").length;
    const tightFits = sizeHistory.filter((h) => h.fit === "tight").length;
    const looseFits = sizeHistory.filter((h) => h.fit === "loose").length;

    return {
      total: sizeHistory.length,
      perfectFits,
      tightFits,
      looseFits,
      accuracy:
        sizeHistory.length > 0
          ? ((perfectFits / sizeHistory.length) * 100).toFixed(1)
          : 0,
    };
  }, [sizeHistory]);

  return {
    loading,
    error,
    measurements,
    sizeHistory,
    bodyProfile,
    predictions,
    saveMeasurements,
    saveBodyProfile,
    predictSize,
    recordFitFeedback,
    getBrandSize,
    getSizeChart,
    calculateBMI,
    getSizeStats,
  };
};

export default useSizePredictor;
