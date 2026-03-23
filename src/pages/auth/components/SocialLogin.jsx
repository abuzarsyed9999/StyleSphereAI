// src/pages/auth/components/SocialLogin.jsx
import { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";

// Social Icons as Components
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="currentColor"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="currentColor"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="currentColor"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.67-1.48 3.676-2.948 1.158-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.69 3.56-1.702z" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.104c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.716-4.978 13.95 13.95 0 001.548-5.956c0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
  </svg>
);

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.39-1.335-1.76-1.335-1.76-1.09-.746.082-.73.082-.73 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.3-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.876.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

// Provider configuration
const PROVIDERS = {
  google: {
    name: "Google",
    icon: GoogleIcon,
    color: "#4285F4",
    hoverColor: "#357ABD",
    textColor: "#fff",
  },
  facebook: {
    name: "Facebook",
    icon: FacebookIcon,
    color: "#1877F2",
    hoverColor: "#1665D9",
    textColor: "#fff",
  },
  apple: {
    name: "Apple",
    icon: AppleIcon,
    color: "#000000",
    hoverColor: "#333333",
    textColor: "#fff",
  },
  twitter: {
    name: "Twitter",
    icon: TwitterIcon,
    color: "#1DA1F2",
    hoverColor: "#1A91DA",
    textColor: "#fff",
  },
  github: {
    name: "GitHub",
    icon: GithubIcon,
    color: "#24292e",
    hoverColor: "#1B1F23",
    textColor: "#fff",
  },
};

export default function SocialLogin({
  providers = ["google", "facebook", "apple"],
  layout = "row", // row, column
  size = "md", // sm, md, lg
  showLabels = true,
  rounded = true,
  onSuccess,
  onError,
  isLoading: externalLoading,
}) {
  const { isDark } = useTheme();
  const [loadingProvider, setLoadingProvider] = useState(null);
  const [hoveredProvider, setHoveredProvider] = useState(null);

  // Size configurations
  const sizes = {
    sm: {
      height: 40,
      fontSize: "0.8rem",
      iconSize: 18,
      padding: "0 16px",
      gap: 8,
    },
    md: {
      height: 48,
      fontSize: "0.9rem",
      iconSize: 20,
      padding: "0 20px",
      gap: 10,
    },
    lg: {
      height: 56,
      fontSize: "1rem",
      iconSize: 22,
      padding: "0 24px",
      gap: 12,
    },
  };

  const config = sizes[size] || sizes.md;

  const handleSocialLogin = async (provider) => {
    if (externalLoading || loadingProvider) return;

    setLoadingProvider(provider);
    try {
      // Simulate OAuth flow (replace with actual OAuth)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock success response
      const userData = {
        provider,
        email: `user@${provider}.com`,
        name: `${PROVIDERS[provider].name} User`,
        id: `${provider}_${Date.now()}`,
      };

      onSuccess?.(userData);
    } catch (error) {
      onError?.(error);
    } finally {
      setLoadingProvider(null);
    }
  };

  const getProviderStyle = (providerKey) => {
    const provider = PROVIDERS[providerKey];
    const isLoading = loadingProvider === providerKey;
    const isHovered = hoveredProvider === providerKey;

    if (isDark && providerKey === "apple") {
      // In dark mode, Apple button should be light
      return {
        background: isHovered ? "#3A3A3A" : "#2C2C2C",
        color: "#FFFFFF",
      };
    }

    if (isDark && providerKey === "github") {
      return {
        background: isHovered ? "#3D3D3D" : "#2D2D2D",
        color: "#FFFFFF",
      };
    }

    return {
      background: isHovered ? provider.hoverColor : provider.color,
      color: provider.textColor,
    };
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: layout === "column" ? "column" : "row",
        gap: layout === "column" ? 12 : 10,
        width: "100%",
        flexWrap: layout === "row" ? "wrap" : "nowrap",
      }}
    >
      {providers.map((providerKey) => {
        const provider = PROVIDERS[providerKey];
        if (!provider) return null;

        const isLoading = loadingProvider === providerKey;
        const isHovered = hoveredProvider === providerKey;
        const style = getProviderStyle(providerKey);

        return (
          <button
            key={providerKey}
            onClick={() => handleSocialLogin(providerKey)}
            onMouseEnter={() => setHoveredProvider(providerKey)}
            onMouseLeave={() => setHoveredProvider(null)}
            disabled={externalLoading || loadingProvider}
            style={{
              flex: layout === "row" ? 1 : "none",
              width: layout === "column" ? "100%" : "auto",
              height: config.height,
              padding: config.padding,
              background: style.background,
              color: style.color,
              border: "none",
              borderRadius: rounded ? 30 : 10,
              cursor:
                externalLoading || loadingProvider ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: config.gap,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: config.fontSize,
              fontWeight: 500,
              transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
              position: "relative",
              overflow: "hidden",
              opacity:
                externalLoading || (loadingProvider && !isLoading) ? 0.6 : 1,
              transform:
                isHovered && !isLoading ? "translateY(-2px)" : "translateY(0)",
              boxShadow:
                isHovered && !isLoading
                  ? `0 8px 16px ${style.background}40`
                  : "none",
            }}
          >
            {/* Loading Spinner */}
            {isLoading && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "inherit",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  animation: "fadeIn 0.2s ease",
                }}
              >
                <div
                  style={{
                    width: config.iconSize,
                    height: config.iconSize,
                    border: `2px solid ${style.color}`,
                    borderTopColor: "transparent",
                    borderRadius: "50%",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
              </div>
            )}

            {/* Icon */}
            <div
              style={{
                opacity: isLoading ? 0 : 1,
                transition: "opacity 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <provider.icon />
            </div>

            {/* Label */}
            {showLabels && (
              <span
                style={{
                  opacity: isLoading ? 0 : 1,
                  transition: "opacity 0.2s ease",
                }}
              >
                {layout === "row"
                  ? provider.name
                  : `Continue with ${provider.name}`}
              </span>
            )}

            {/* Ripple Effect */}
            {isHovered && !isLoading && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: 200,
                  height: 200,
                  background: `radial-gradient(circle, ${style.color}40 0%, transparent 70%)`,
                  transform: "translate(-50%, -50%) scale(1)",
                  borderRadius: "50%",
                  animation: "ripple 1.5s ease-out infinite",
                  pointerEvents: "none",
                }}
              />
            )}
          </button>
        );
      })}

      {/* Global Styles */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes ripple {
          0% {
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0.5;
          }
          100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
          }
        }

        @media (max-width: 640px) {
          div[style*="flex-direction: row"] {
            flex-direction: column !important;
          }
          button[style*="flex: 1"] {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
