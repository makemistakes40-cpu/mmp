"use client";

import React from "react";
import { Check, X } from "lucide-react";

interface PasswordStrengthProps {
  password: string;
}

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  if (!password) return null;

  const checks = {
    length: password.length >= 8,
    number: /\d/.test(password),
    uppercase: /[A-Z]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  const getLabel = () => {
    switch (score) {
      case 0:
      case 1:
        return { text: "Weak", color: "text-red-400", bg: "bg-red-500" };
      case 2:
        return { text: "Fair", color: "text-amber-400", bg: "bg-amber-500" };
      case 3:
        return { text: "Good", color: "text-emerald-400", bg: "bg-emerald-400" };
      case 4:
        return { text: "Strong", color: "text-emerald-500", bg: "bg-emerald-500" };
      default:
        return { text: "Weak", color: "text-zinc-500", bg: "bg-zinc-800" };
    }
  };

  const strength = getLabel();

  return (
    <div className="space-y-2.5 pt-1">
      {/* 4 Segment Bars */}
      <div className="flex items-center justify-between gap-1.5">
        {[1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
              score >= level ? strength.bg : "bg-zinc-800"
            }`}
          />
        ))}
        <span className={`text-[11px] font-mono font-semibold ml-2 ${strength.color}`}>
          {strength.text}
        </span>
      </div>

      {/* Checklist */}
      <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px] font-sans">
        <div className={`flex items-center gap-1 ${checks.length ? "text-emerald-400" : "text-zinc-500"}`}>
          {checks.length ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
          <span>8+ characters</span>
        </div>
        <div className={`flex items-center gap-1 ${checks.number ? "text-emerald-400" : "text-zinc-500"}`}>
          {checks.number ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
          <span>At least 1 number</span>
        </div>
        <div className={`flex items-center gap-1 ${checks.uppercase ? "text-emerald-400" : "text-zinc-500"}`}>
          {checks.uppercase ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
          <span>1 uppercase letter</span>
        </div>
        <div className={`flex items-center gap-1 ${checks.special ? "text-emerald-400" : "text-zinc-500"}`}>
          {checks.special ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
          <span>1 special character</span>
        </div>
      </div>
    </div>
  );
}
