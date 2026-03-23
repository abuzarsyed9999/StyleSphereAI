// src/pages/account/hooks/useProfile.js
import { useState, useCallback } from "react";
import { useAccount } from "../context/AccountContext";

export const useProfile = () => {
  const { user, updateProfile, isLoading, error } = useAccount();
  const [isEditing, setIsEditing] = useState(false);

  const startEditing = useCallback(() => setIsEditing(true), []);
  const cancelEditing = useCallback(() => setIsEditing(false), []);

  const saveProfile = useCallback(
    async (profileData) => {
      const result = await updateProfile(profileData);
      if (result.success) {
        setIsEditing(false);
      }
      return result;
    },
    [updateProfile],
  );

  return {
    user,
    isLoading,
    error,
    isEditing,
    startEditing,
    cancelEditing,
    saveProfile,
  };
};
