// src/components/ux/hooks/useNotification.js
import { useNotification as useNotificationContext } from "../context/NotificationContext";

export const useNotification = () => {
  return useNotificationContext();
};
