// src/pages/ai-stylist/hooks/useCoupleSync.js
import { useState, useCallback, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useCoupleSync = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [connections, setConnections] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [activeConnection, setActiveConnection] = useState(null);
  const [syncPreferences, setSyncPreferences] = useState({});
  const [messages, setMessages] = useState([]);

  // Load connections
  useEffect(() => {
    if (user) {
      loadConnections();
      loadPendingRequests();
      loadMessages();
    }
  }, [user]);

  const loadConnections = () => {
    try {
      const saved = localStorage.getItem(`couple_connections_${user?.id}`);
      if (saved) {
        setConnections(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load connections:", err);
    }
  };

  const loadPendingRequests = () => {
    try {
      const saved = localStorage.getItem(`couple_requests_${user?.id}`);
      if (saved) {
        setPendingRequests(JSON.parse(saved));
      } else {
        // Sample pending requests for demo
        const sample = [
          {
            id: 1001,
            from: "Priya Sharma",
            fromId: 201,
            type: "couple",
            time: "5 min ago",
            status: "pending",
            image:
              "https://images.unsplash.com/photo-1494790108755-27193f5e1d35?w=100",
          },
          {
            id: 1002,
            from: "Amit Patel",
            fromId: 202,
            type: "friend",
            time: "1 hour ago",
            status: "pending",
            image:
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
          },
        ];
        setPendingRequests(sample);
      }
    } catch (err) {
      console.error("Failed to load requests:", err);
    }
  };

  const loadMessages = () => {
    try {
      const saved = localStorage.getItem(`couple_messages_${user?.id}`);
      if (saved) {
        setMessages(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load messages:", err);
    }
  };

  // Send connection request
  const sendRequest = useCallback(
    async (userId, type = "couple") => {
      setLoading(true);
      try {
        const request = {
          id: Date.now(),
          to: userId,
          from: user?.id,
          fromName: user?.name,
          type,
          status: "pending",
          timestamp: new Date().toISOString(),
        };

        // In production, send to backend
        console.log("Sending request:", request);

        return true;
      } catch (err) {
        setError("Failed to send request");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [user],
  );

  // Accept connection request
  const acceptRequest = useCallback(
    async (requestId) => {
      setLoading(true);
      try {
        const request = pendingRequests.find((r) => r.id === requestId);
        if (!request) throw new Error("Request not found");

        const newConnection = {
          id: Date.now(),
          userId: request.fromId,
          name: request.from,
          type: request.type,
          connectedSince: new Date().toISOString(),
          image: request.image,
        };

        const updatedConnections = [...connections, newConnection];
        setConnections(updatedConnections);

        const updatedRequests = pendingRequests.filter(
          (r) => r.id !== requestId,
        );
        setPendingRequests(updatedRequests);

        if (user) {
          localStorage.setItem(
            `couple_connections_${user.id}`,
            JSON.stringify(updatedConnections),
          );
          localStorage.setItem(
            `couple_requests_${user.id}`,
            JSON.stringify(updatedRequests),
          );
        }

        setActiveConnection(newConnection);
        return true;
      } catch (err) {
        setError("Failed to accept request");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [pendingRequests, connections, user],
  );

  // Decline connection request
  const declineRequest = useCallback(
    async (requestId) => {
      setLoading(true);
      try {
        const updated = pendingRequests.filter((r) => r.id !== requestId);
        setPendingRequests(updated);

        if (user) {
          localStorage.setItem(
            `couple_requests_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to decline request");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [pendingRequests, user],
  );

  // Remove connection
  const removeConnection = useCallback(
    async (connectionId) => {
      setLoading(true);
      try {
        const updated = connections.filter((c) => c.id !== connectionId);
        setConnections(updated);

        if (user) {
          localStorage.setItem(
            `couple_connections_${user.id}`,
            JSON.stringify(updated),
          );
        }

        if (activeConnection?.id === connectionId) {
          setActiveConnection(null);
        }

        return true;
      } catch (err) {
        setError("Failed to remove connection");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [connections, activeConnection, user],
  );

  // Update sync preferences
  const updateSyncPreferences = useCallback(
    async (preferences) => {
      setLoading(true);
      try {
        const updated = { ...syncPreferences, ...preferences };
        setSyncPreferences(updated);

        if (user) {
          localStorage.setItem(
            `couple_prefs_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to update preferences");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [syncPreferences, user],
  );

  // Send message
  const sendMessage = useCallback(
    async (connectionId, text) => {
      setLoading(true);
      try {
        const message = {
          id: Date.now(),
          connectionId,
          text,
          sender: user?.id,
          timestamp: new Date().toISOString(),
          read: false,
        };

        const updated = [...messages, message];
        setMessages(updated);

        if (user) {
          localStorage.setItem(
            `couple_messages_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return message;
      } catch (err) {
        setError("Failed to send message");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [messages, user],
  );

  // Get messages for connection
  const getMessages = useCallback(
    (connectionId) => {
      return messages.filter((m) => m.connectionId === connectionId);
    },
    [messages],
  );

  // Mark messages as read
  const markAsRead = useCallback(
    (connectionId) => {
      const updated = messages.map((m) =>
        m.connectionId === connectionId ? { ...m, read: true } : m,
      );
      setMessages(updated);

      if (user) {
        localStorage.setItem(
          `couple_messages_${user.id}`,
          JSON.stringify(updated),
        );
      }
    },
    [messages, user],
  );

  // Get connection by ID
  const getConnection = useCallback(
    (connectionId) => {
      return connections.find((c) => c.id === connectionId);
    },
    [connections],
  );

  // Get unread count
  const getUnreadCount = useCallback(() => {
    return messages.filter((m) => !m.read && m.sender !== user?.id).length;
  }, [messages, user]);

  return {
    loading,
    error,
    connections,
    pendingRequests,
    activeConnection,
    syncPreferences,
    messages,
    setActiveConnection,
    sendRequest,
    acceptRequest,
    declineRequest,
    removeConnection,
    updateSyncPreferences,
    sendMessage,
    getMessages,
    markAsRead,
    getConnection,
    getUnreadCount,
  };
};

export default useCoupleSync;
