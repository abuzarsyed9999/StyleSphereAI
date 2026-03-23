// src/pages/ai-stylist/hooks/useOutfitSharing.js
import { useState, useCallback, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useOutfitSharing = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sharedOutfits, setSharedOutfits] = useState([]);
  const [socialPosts, setSocialPosts] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);

  // Load shared outfits
  useEffect(() => {
    if (user) {
      loadSharedOutfits();
      loadSocialPosts();
      loadFollowers();
    }
  }, [user]);

  const loadSharedOutfits = () => {
    try {
      const saved = localStorage.getItem(`shared_outfits_${user?.id}`);
      if (saved) {
        setSharedOutfits(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load shared outfits:", err);
    }
  };

  const loadSocialPosts = () => {
    try {
      const saved = localStorage.getItem(`social_posts_${user?.id}`);
      if (saved) {
        setSocialPosts(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load social posts:", err);
    }
  };

  const loadFollowers = () => {
    try {
      const saved = localStorage.getItem(`followers_${user?.id}`);
      if (saved) {
        setFollowers(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load followers:", err);
    }
  };

  // Share outfit
  const shareOutfit = useCallback(
    async (outfit, platform, caption = "") => {
      setLoading(true);
      try {
        const shareData = {
          id: Date.now(),
          outfit,
          platform,
          caption,
          timestamp: new Date().toISOString(),
          likes: 0,
          comments: 0,
          shares: 0,
        };

        const updated = [shareData, ...sharedOutfits].slice(0, 50);
        setSharedOutfits(updated);

        if (user) {
          localStorage.setItem(
            `shared_outfits_${user.id}`,
            JSON.stringify(updated),
          );
        }

        // Platform-specific sharing
        switch (platform) {
          case "instagram":
            // Handle Instagram sharing
            console.log("Sharing to Instagram:", outfit);
            break;
          case "facebook":
            // Handle Facebook sharing
            window.open(
              `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
              "_blank",
            );
            break;
          case "twitter":
            // Handle Twitter sharing
            window.open(
              `https://twitter.com/intent/tweet?text=${encodeURIComponent(caption)}&url=${encodeURIComponent(window.location.href)}`,
              "_blank",
            );
            break;
          case "whatsapp":
            // Handle WhatsApp sharing
            window.open(
              `https://wa.me/?text=${encodeURIComponent(caption + " " + window.location.href)}`,
              "_blank",
            );
            break;
          case "pinterest":
            // Handle Pinterest sharing
            window.open(
              `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(window.location.href)}&media=${encodeURIComponent(outfit.image)}&description=${encodeURIComponent(caption)}`,
              "_blank",
            );
            break;
          default:
            // Handle copy link
            await navigator.clipboard.writeText(window.location.href);
            break;
        }

        return shareData;
      } catch (err) {
        setError("Failed to share outfit");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [sharedOutfits, user],
  );

  // Create social post
  const createPost = useCallback(
    async (outfit, caption, tags = []) => {
      setLoading(true);
      try {
        const post = {
          id: Date.now(),
          outfit,
          caption,
          tags,
          author: {
            id: user?.id,
            name: user?.name,
            avatar: user?.avatar,
          },
          likes: 0,
          comments: [],
          shares: 0,
          timestamp: new Date().toISOString(),
        };

        const updated = [post, ...socialPosts].slice(0, 50);
        setSocialPosts(updated);

        if (user) {
          localStorage.setItem(
            `social_posts_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return post;
      } catch (err) {
        setError("Failed to create post");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [socialPosts, user],
  );

  // Like post
  const likePost = useCallback(
    async (postId) => {
      try {
        const updated = socialPosts.map((post) =>
          post.id === postId ? { ...post, likes: post.likes + 1 } : post,
        );
        setSocialPosts(updated);

        if (user) {
          localStorage.setItem(
            `social_posts_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to like post");
        return false;
      }
    },
    [socialPosts, user],
  );

  // Comment on post
  const commentOnPost = useCallback(
    async (postId, comment) => {
      try {
        const newComment = {
          id: Date.now(),
          userId: user?.id,
          userName: user?.name,
          userAvatar: user?.avatar,
          text: comment,
          timestamp: new Date().toISOString(),
          likes: 0,
        };

        const updated = socialPosts.map((post) =>
          post.id === postId
            ? { ...post, comments: [...post.comments, newComment] }
            : post,
        );
        setSocialPosts(updated);

        if (user) {
          localStorage.setItem(
            `social_posts_${user.id}`,
            JSON.stringify(updated),
          );
        }

        return newComment;
      } catch (err) {
        setError("Failed to add comment");
        return null;
      }
    },
    [socialPosts, user],
  );

  // Follow user
  const followUser = useCallback(
    async (userId) => {
      try {
        const userToFollow = {
          id: userId,
          followedAt: new Date().toISOString(),
        };

        const updated = [...following, userToFollow];
        setFollowing(updated);

        if (user) {
          localStorage.setItem(`following_${user.id}`, JSON.stringify(updated));
        }

        return true;
      } catch (err) {
        setError("Failed to follow user");
        return false;
      }
    },
    [following, user],
  );

  // Unfollow user
  const unfollowUser = useCallback(
    async (userId) => {
      try {
        const updated = following.filter((f) => f.id !== userId);
        setFollowing(updated);

        if (user) {
          localStorage.setItem(`following_${user.id}`, JSON.stringify(updated));
        }

        return true;
      } catch (err) {
        setError("Failed to unfollow user");
        return false;
      }
    },
    [following, user],
  );

  // Get feed
  const getFeed = useCallback(() => {
    // In production, this would fetch from API
    return socialPosts.sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp),
    );
  }, [socialPosts]);

  // Get user posts
  const getUserPosts = useCallback(
    (userId) => {
      return socialPosts.filter((post) => post.author.id === userId);
    },
    [socialPosts],
  );

  // Get shareable link
  const getShareableLink = useCallback((outfitId) => {
    return `${window.location.origin}/outfit/${outfitId}`;
  }, []);

  // Generate share text
  const generateShareText = useCallback((outfit) => {
    return `Check out this amazing ${outfit.name} outfit on StyleSphere! ${outfit.items?.length} items for just ₹${outfit.totalPrice}. #StyleSphere #FashionAI`;
  }, []);

  return {
    loading,
    error,
    sharedOutfits,
    socialPosts,
    followers,
    following,
    shareOutfit,
    createPost,
    likePost,
    commentOnPost,
    followUser,
    unfollowUser,
    getFeed,
    getUserPosts,
    getShareableLink,
    generateShareText,
  };
};

export default useOutfitSharing;
