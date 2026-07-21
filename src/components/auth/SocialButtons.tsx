"use client";

import React, { useState } from "react";

interface SocialButtonsProps {
  label?: string;
  onClick?: () => void;
}

export default function SocialButtons({
  label = "Continue with Google",
  onClick,
}: SocialButtonsProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    if (onClick) onClick();
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="w-full space-y-3">
      <div className="relative flex items-center justify-center">
        <div className="w-full border-t border-zinc-850" />
        <span className="bg-zinc-950 px-3 text-[11px] font-mono text-zinc-500 uppercase shrink-0">
          Or
        </span>
      </div>

      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="flex h-10 w-full items-center justify-center gap-2.5 rounded border border-zinc-800 bg-zinc-900/50 px-4 text-xs font-semibold text-zinc-200 transition-all hover:bg-zinc-850 hover:text-zinc-50 active:scale-[0.99] cursor-pointer"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24">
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
