// src/pages/ai-stylist/hooks/useStyleQuiz.js
import { useState, useCallback, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useStyleQuiz = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [quizComplete, setQuizComplete] = useState(false);

  // Load saved quiz state
  useEffect(() => {
    if (user) {
      loadQuizState();
    }
  }, [user]);

  const loadQuizState = () => {
    try {
      const saved = localStorage.getItem(`style_quiz_${user?.id}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        setAnswers(parsed.answers || {});
        setCurrentStep(parsed.currentStep || 1);
        setQuizComplete(parsed.quizComplete || false);
        setResults(parsed.results || null);
      }
    } catch (err) {
      console.error("Failed to load quiz state:", err);
    }
  };

  const saveQuizState = useCallback(
    (state) => {
      if (!user) return;

      try {
        localStorage.setItem(`style_quiz_${user.id}`, JSON.stringify(state));
      } catch (err) {
        console.error("Failed to save quiz state:", err);
      }
    },
    [user],
  );

  // Update answer for a question
  const updateAnswer = useCallback(
    (questionId, answer) => {
      setAnswers((prev) => {
        const updated = { ...prev, [questionId]: answer };

        // Auto-save
        saveQuizState({
          answers: updated,
          currentStep,
          quizComplete,
          results,
        });

        return updated;
      });
    },
    [currentStep, quizComplete, results, saveQuizState],
  );

  // Go to next step
  const nextStep = useCallback(() => {
    setCurrentStep((prev) => {
      const next = prev + 1;

      saveQuizState({
        answers,
        currentStep: next,
        quizComplete,
        results,
      });

      return next;
    });
  }, [answers, quizComplete, results, saveQuizState]);

  // Go to previous step
  const prevStep = useCallback(() => {
    setCurrentStep((prev) => {
      const next = Math.max(1, prev - 1);

      saveQuizState({
        answers,
        currentStep: next,
        quizComplete,
        results,
      });

      return next;
    });
  }, [answers, quizComplete, results, saveQuizState]);

  // Submit quiz and get results
  const submitQuiz = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Simulate AI analysis
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock results based on answers
      const analysis = {
        styleProfile: {
          primary: answers.style_preference?.[0] || "casual",
          secondary: answers.style_preference?.[1] || "modern",
          avoided: answers.style_avoid || [],
        },
        recommendations: [
          "You'll love our Ethnic Fusion collection",
          "Try pastel colors for summer events",
          "Cotton and linen fabrics suit your climate",
        ],
        suggestedBrands: ["Manyavar", "FabIndia", "H&M"],
        styleScore: Math.floor(Math.random() * 30) + 70,
        confidence: Math.floor(Math.random() * 20) + 80,
        colorPalette: ["#ec4899", "#3b82f6", "#10b981"],
        bodyType: answers.body_type || "average",
        fitPreference: answers.fit_preference || "regular",
        priceRange: answers.price_range || "moderate",
      };

      setResults(analysis);
      setQuizComplete(true);

      // Save results
      saveQuizState({
        answers,
        currentStep,
        quizComplete: true,
        results: analysis,
      });

      return analysis;
    } catch (err) {
      setError(err.message || "Failed to analyze style");
      return null;
    } finally {
      setLoading(false);
    }
  }, [answers, currentStep, saveQuizState]);

  // Reset quiz
  const resetQuiz = useCallback(() => {
    setAnswers({});
    setCurrentStep(1);
    setQuizComplete(false);
    setResults(null);

    if (user) {
      localStorage.removeItem(`style_quiz_${user.id}`);
    }
  }, [user]);

  // Get summary of answers
  const getSummary = useCallback(() => {
    return {
      totalQuestions: Object.keys(answers).length,
      completedSections: currentStep - 1,
      remainingSections: 5 - (currentStep - 1),
      progress: ((currentStep - 1) / 5) * 100,
    };
  }, [answers, currentStep]);

  return {
    loading,
    error,
    currentStep,
    answers,
    results,
    quizComplete,
    updateAnswer,
    nextStep,
    prevStep,
    submitQuiz,
    resetQuiz,
    getSummary,
  };
};

export default useStyleQuiz;
