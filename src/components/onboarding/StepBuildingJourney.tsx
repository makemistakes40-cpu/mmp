"use client";

import React, { useState, useEffect, useRef } from "react";
import { Check, Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { StepRoadmapGenProps } from "./types";

export default function StepBuildingJourney({ onNext }: StepRoadmapGenProps) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [progressPercent, setProgressPercent] = useState(0);
  const [statusText, setStatusText] = useState("Initializing your engineering profile...");
  const [isReady, setIsReady] = useState(false);
  const [showFallbackButton, setShowFallbackButton] = useState(false);
  const hasNavigated = useRef(false);

  const checklistItems = [
    { label: "Goals analyzed", status: "Analyzing your responses..." },
    { label: "Engineering profile created", status: "Finding your strengths..." },
    { label: "Learning path personalized", status: "Creating your first Sprint..." },
    { label: "Sprint roadmap generated", status: "Preparing your engineering workspace..." },
    { label: "BuildOS initialized", status: "Almost ready..." },
  ];

  const handleCompleteAndNavigate = () => {
    if (hasNavigated.current) return;
    hasNavigated.current = true;
    onNext();
  };

  useEffect(() => {
    // Timeline sequence (0s -> 2.5s)
    const timers: NodeJS.Timeout[] = [];

    // Step 1 at 0.5s (20%)
    timers.push(
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 0]);
        setProgressPercent(20);
        setStatusText("Finding your strengths...");
      }, 500)
    );

    // Step 2 at 1.0s (40%)
    timers.push(
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 1]);
        setProgressPercent(40);
        setStatusText("Creating your first Sprint...");
      }, 1000)
    );

    // Step 3 at 1.5s (60%)
    timers.push(
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 2]);
        setProgressPercent(60);
        setStatusText("Preparing your engineering workspace...");
      }, 1500)
    );

    // Step 4 at 2.0s (80%)
    timers.push(
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 3]);
        setProgressPercent(80);
        setStatusText("Almost ready...");
      }, 2000)
    );

    // Step 5 at 2.5s (100%) - Everything is ready
    timers.push(
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, 4]);
        setProgressPercent(100);
        setStatusText("Everything is ready.");
        setIsReady(true);
      }, 2500)
    );

    // Automatic transition at 3.0s (500ms pause after ready)
    timers.push(
      setTimeout(() => {
        handleCompleteAndNavigate();
      }, 3000)
    );

    // Fallback button if initialization delays beyond 3.2s
    timers.push(
      setTimeout(() => {
        setShowFallbackButton(true);
      }, 3200)
    );

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 max-w-2xl mx-auto py-8 px-4 text-center select-none"
    >
      {/* Top Eyebrow */}
      <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-mono font-medium text-amber-400 backdrop-blur-md shadow-lg shadow-amber-500/10">
        <Sparkles className="h-3.5 w-3.5 animate-pulse text-amber-400" />
        <span>Configuring Workspace</span>
      </div>

      {/* Main Title & Subtitle */}
      <div className="space-y-3">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
          Building your engineering workspace...
        </h2>
        <p className="text-sm text-zinc-400 font-sans max-w-lg mx-auto">
          We're creating your personalized learning path based on everything you've shared.
        </p>
      </div>

      {/* Progress Card Container */}
      <div className="bg-zinc-900/70 border border-zinc-800 p-6 sm:p-8 rounded-3xl text-left space-y-6 shadow-2xl backdrop-blur-xl max-w-md mx-auto relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Real Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-semibold flex items-center gap-2">
              {!isReady && <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-400" />}
              <span>{statusText}</span>
            </span>
            <span className="text-zinc-400 font-bold">{progressPercent}%</span>
          </div>

          <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Timeline Checklist */}
        <div className="space-y-3 pt-2">
          {checklistItems.map((item, idx) => {
            const isDone = completedSteps.includes(idx);
            const isCurrent = completedSteps.length === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`flex items-center justify-between p-3.5 rounded-xl transition-all border ${
                  isDone
                    ? "bg-zinc-950/80 border-emerald-500/30 text-zinc-100"
                    : isCurrent
                    ? "bg-zinc-950/90 border-amber-500/40 text-amber-300 ring-1 ring-amber-500/20"
                    : "bg-zinc-950/40 border-zinc-800/60 text-zinc-600"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs">
                    {isDone ? (
                      <span className="text-emerald-400 font-bold">✓</span>
                    ) : isCurrent ? (
                      <span className="text-amber-400 font-bold animate-pulse">•</span>
                    ) : (
                      <span className="text-zinc-600">•</span>
                    )}
                  </span>
                  <span className="text-xs font-mono font-medium">{item.label}</span>
                </div>

                <div
                  className={`h-5 w-5 rounded-full flex items-center justify-center transition-all ${
                    isDone
                      ? "bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20"
                      : "border border-zinc-800 bg-zinc-900"
                  }`}
                >
                  {isDone && <Check className="h-3 w-3 stroke-[3]" />}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Success Completion Toast Notice */}
        <AnimatePresence>
          {isReady && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs text-center space-y-1"
            >
              <span className="font-bold block">Everything is ready.</span>
              <span className="text-zinc-300 text-[11px] block">Welcome to your engineering journey...</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fallback button if initialization exceeds expected duration */}
      {showFallbackButton && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pt-2 space-y-2 max-w-md mx-auto"
        >
          <p className="text-xs font-mono text-zinc-500">
            Still preparing your workspace... This is taking a little longer than expected.
          </p>
          <button
            onClick={handleCompleteAndNavigate}
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-6 text-xs font-bold text-zinc-950 transition-all cursor-pointer border-none font-sans"
          >
            <span>Continue</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
