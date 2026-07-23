"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Check, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface OnboardingHeaderProps {
  currentStep: number;
  totalSteps?: number;
  onBack?: () => void;
}

export default function OnboardingHeader({
  currentStep,
  totalSteps = 5,
  onBack,
}: OnboardingHeaderProps) {
  const steps = [
    { num: 1, label: "Welcome" },
    { num: 2, label: "Learning Path" },
    { num: 3, label: "Discovery" },
    { num: 4, label: "Journey" },
    { num: 5, label: "Mission 0" },
  ];

  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  return (
    <header className="w-full border-b border-zinc-900/60 bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-40 transition-colors">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Brand Logo & Back Button */}
        <div className="flex items-center gap-4 min-w-[140px]">
          {currentStep > 1 && onBack ? (
            <button
              onClick={onBack}
              className="group flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Back</span>
            </button>
          ) : (
            <Link href="/" className="flex items-center gap-2.5 no-underline group">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 font-mono font-bold text-amber-400 text-xs shadow-sm shadow-amber-500/10 group-hover:border-amber-400 transition-colors">
                MM
              </div>
              <span className="font-semibold text-sm text-zinc-100 tracking-tight font-display">
                MakeMistakes
              </span>
            </Link>
          )}
        </div>

        {/* Center: Breadcrumb Step Progress Indicator */}
        <div className="hidden md:flex items-center gap-2 bg-zinc-900/40 border border-zinc-800/50 rounded-full px-4 py-1.5 backdrop-blur-sm">
          {steps.map((s, idx) => {
            const isCurrent = currentStep === s.num;
            const isCompleted = currentStep > s.num;

            return (
              <React.Fragment key={s.num}>
                <div className="flex items-center gap-2">
                  <div
                    className={`h-5 w-5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold transition-all ${
                      isCurrent
                        ? "bg-amber-500 text-zinc-950 ring-2 ring-amber-500/30 shadow-md shadow-amber-500/20"
                        : isCompleted
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                        : "bg-zinc-900/80 text-zinc-600 border border-zinc-800"
                    }`}
                  >
                    {isCompleted ? <Check className="h-3 w-3 stroke-[3]" /> : s.num}
                  </div>
                  <span
                    className={`font-mono text-xs transition-colors ${
                      isCurrent
                        ? "text-amber-400 font-medium"
                        : isCompleted
                        ? "text-zinc-300"
                        : "text-zinc-600"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>

                {idx < steps.length - 1 && (
                  <div className="w-3 h-px bg-zinc-800/80 mx-0.5" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Right: Mobile Step Count & Desktop Step Indicator */}
        <div className="flex items-center gap-2 min-w-[140px] justify-end">
          <span className="font-mono text-xs text-zinc-400 bg-zinc-900/60 border border-zinc-800/60 px-3 py-1 rounded-full flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>Step {currentStep} of {totalSteps}</span>
          </span>
        </div>
      </div>

      {/* Smooth Progress Bar Line */}
      <div className="w-full bg-zinc-900/40 h-0.5 relative overflow-hidden">
        <motion.div
          className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 h-full shadow-[0_0_8px_rgba(245,158,11,0.5)]"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </header>
  );
}
