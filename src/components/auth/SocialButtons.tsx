"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, X } from "lucide-react";

interface SocialButtonsProps {
  label?: string;
  onClick?: () => void;
  callbackUrl?: string;
}

export default function SocialButtons({
  label = "Continue with Google",
  onClick,
  callbackUrl = "/onboarding",
}: SocialButtonsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Auto-dismiss toast after 6 seconds
  useEffect(() => {
    if (errorMessage) {
      const timer = setTimeout(() => {
        setErrorMessage(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [errorMessage]);

  const handleClick = async () => {
    setErrorMessage(null);
    setLoading(true);

    try {
      // 1. Custom onClick override if passed
      if (onClick) {
        await onClick();
        setLoading(false);
        return;
      }

      // 2. Network connection check
      if (typeof window !== "undefined" && !navigator.onLine) {
        const netErr = "Network error: Please check your internet connection and try again.";
        console.error("Google OAuth Network Error:", netErr);
        setErrorMessage(netErr);
        setLoading(false);
        return;
      }

      // 3. Verify environment configuration
      const googleClientId =
        process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
        process.env.GOOGLE_CLIENT_ID;

      if (!googleClientId) {
        const configErr =
          "Google OAuth Configuration Error: Missing NEXT_PUBLIC_GOOGLE_CLIENT_ID environment variable in .env.local.";
        console.error(configErr);
        
        // Show user-friendly toast error notification and stop loading (do NOT redirect to dashboard)
        setErrorMessage(
          "Google Auth is not configured. Please define NEXT_PUBLIC_GOOGLE_CLIENT_ID in your .env.local file to initiate Google OAuth."
        );
        setLoading(false);
        return;
      }

      // 4. Initiate Google OAuth Flow if client ID is configured
      const redirectUri = encodeURIComponent(
        `${window.location.origin}${callbackUrl}`
      );
      const googleOAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(
        googleClientId
      )}&redirect_uri=${redirectUri}&response_type=code&scope=openid%20profile%20email&prompt=select_account`;

      // Redirect immediately to Google Auth
      window.location.href = googleOAuthUrl;
    } catch (err: any) {
      console.error("Google OAuth execution failed:", err);
      const msg =
        err?.message || "Failed to launch Google Sign-In. Please try again.";
      setErrorMessage(msg);
      setLoading(false);
    }
  };

  return (
    <div className="w-full space-y-3">
      {/* Centered OR Divider */}
      <div className="flex items-center my-3 w-full" aria-hidden="true">
        <div className="flex-1 border-t border-zinc-850" />
        <span className="px-3 text-[11px] font-mono text-zinc-500 uppercase shrink-0">
          OR
        </span>
        <div className="flex-1 border-t border-zinc-850" />
      </div>

      {/* Toast Notification Error Banner */}
      {errorMessage && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start justify-between gap-2.5 rounded border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200 animate-in fade-in slide-in-from-top-1 duration-200"
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            <span className="leading-relaxed font-sans">{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            className="text-amber-400 hover:text-amber-200 shrink-0 p-0.5 bg-transparent border-none cursor-pointer"
            aria-label="Dismiss error notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Google Sign-In / Sign-Up Button */}
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        aria-label={label}
        className="flex h-10 w-full items-center justify-center gap-2.5 rounded border border-zinc-800 bg-zinc-900/50 px-4 text-xs font-semibold text-zinc-200 transition-all hover:bg-zinc-850 hover:text-zinc-50 active:scale-[0.99] cursor-pointer disabled:opacity-60"
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
          <path
            fill="#EA4335"
            d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
          />
          <path
            fill="#4285F4"
            d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
          />
          <path
            fill="#FBBC05"
            d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9c-.8-.7-1.4-1.6-1.8-2.6z"
          />
          <path
            fill="#34A853"
            d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
          />
        </svg>
        <span>{loading ? "Redirecting..." : label}</span>
      </button>
    </div>
  );
}

