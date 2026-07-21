"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface OnboardingHeaderProps {
  currentStep: number;
  totalSteps?: number;
  onBack?: () => void;
}

export default function OnboardingHeader({
  currentStep,
  totalSteps = 6,
  onBack,
}: OnboardingHeaderProps) {
  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  return (
    <header className="w-full border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40">
      <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
        
        {/* Left: Back Button or Logo */}
        <div className="flex items-center gap-3">
          {currentStep > 1 && onBack ? (
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <Link href="/" className="flex items-center gap-2 no-underline">
              <div className="flex h-6 w-6 items-center justify-center rounded border border-amber-500 bg-amber-500/10 font-mono font-bold text-amber-500 text-[10px]">
                MM
              </div>
              <span className="font-semibold text-sm text-zinc-100 tracking-tight font-display">
                MakeMistakes
              </span>
            </Link>
          )}
        </div>

        {/* Center: Step Indicator */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-zinc-400">
            Step <span className="text-amber-500 font-bold">{currentStep}</span> of {totalSteps}
          </span>
        </div>

        {/* Right: Exit / Workspace Link */}
        <div>
          <Link href="/workspace" className="text-xs font-mono text-zinc-500 hover:text-zinc-300 no-underline">
            Skip to Workspace
          </Link>
        </div>

      </div>

      {/* Progress Bar Line */}
      <div className="w-full bg-zinc-900 h-1">
        <div
          className="bg-amber-500 h-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}
