"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
  icon?: React.ComponentType<any>;
}

export default function AuthInput({
  label,
  error,
  helperText,
  icon: Icon,
  type = "text",
  className = "",
  ...props
}: AuthInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === "password";

  const inputType = isPasswordType ? (showPassword ? "text" : "password") : type;

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <div className="flex justify-between items-center">
          <label className="block text-xs font-semibold text-zinc-300 font-sans">
            {label} {props.required && <span className="text-amber-500">*</span>}
          </label>
        </div>
      )}

      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 text-zinc-500 pointer-events-none">
            <Icon className="h-4 w-4" />
          </div>
        )}

        <input
          type={inputType}
          className={`w-full rounded border bg-zinc-900/60 px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none transition-all ${
            Icon ? "pl-9" : ""
          } ${isPasswordType ? "pr-10" : ""} ${
            error
              ? "border-red-500/60 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
              : "border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20"
          } ${className}`}
          {...props}
        />

        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 text-zinc-500 hover:text-zinc-300 focus:outline-none bg-transparent border-none cursor-pointer p-0"
            tabIndex={-1}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>

      {error && <p className="text-[11px] text-red-400 font-sans mt-1">{error}</p>}
      {!error && helperText && <p className="text-[11px] text-zinc-500 font-sans mt-1">{helperText}</p>}
    </div>
  );
}
