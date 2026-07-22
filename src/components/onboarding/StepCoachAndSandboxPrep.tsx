"use client";

import React, { useState } from "react";
import { ArrowRight, Bot, Cpu, Terminal, Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";

interface StepCoachAndSandboxPrepProps {
  onEnterWorkspace: () => void;
}

export default function StepCoachAndSandboxPrep({ onEnterWorkspace }: StepCoachAndSandboxPrepProps) {
  const [isPreparing, setIsPreparing] = useState(false);
  const [prepStep, setPrepStep] = useState(0);

  const prepStatuses = [
    "Preparing your Engineering Sandbox...",
    "Creating Redis & System Project...",
    "Connecting Socratic AI Coach...",
    "Preparing Local Environment...",
    "Loading Jest Test Runner...",
    "Almost Ready...",
  ];

  const handleLaunch = () => {
    setIsPreparing(true);
    setPrepStep(0);

    const interval = setInterval(() => {
      setPrepStep((prev) => {
        if (prev >= prepStatuses.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            onEnterWorkspace();
          }, 600);
          return prev;
        }
        return prev + 1;
      });
    }, 600);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header Stage 8 */}
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-medium text-amber-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>STAGE 8 &amp; 9 • MEET AI COACH &amp; SANDBOX PREP</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-50 leading-tight">
          Meet Your Senior AI Engineering Coach
        </h2>

        <p className="text-sm text-zinc-300 font-sans leading-relaxed">
          Your coach is here to guide your thinking—not to do the work for you.
        </p>
      </div>

      {/* Stage 8: AI Coach Dialog Card */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8 max-w-2xl mx-auto space-y-5 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        <div className="flex items-center gap-3.5 border-b border-zinc-800 pb-4">
          <div className="h-12 w-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-zinc-100 flex items-center gap-2">
              <span>MakeMistakes AI Coach</span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Online
              </span>
            </h3>
            <p className="text-xs text-zinc-400 font-sans">
              Senior Systems Engineer Mentor
            </p>
          </div>
        </div>

        {/* Coach Speech */}
        <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850 space-y-3 text-sm text-zinc-200 font-sans leading-relaxed">
          <p className="font-bold text-amber-400">
            Hi 👋 Welcome to your first engineering mission!
          </p>
          <p>
            Today we'll solve a real production problem. Don't worry if you've never built anything like this before.
          </p>
          <p className="text-amber-300 font-mono text-xs p-2.5 rounded bg-amber-500/10 border border-amber-500/20">
            "I'll never write your code. Instead, I'll help you think like an engineer. Whenever you're stuck, ask me WHY, not just HOW."
          </p>
        </div>

        {/* Learning Rules */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-zinc-300 font-sans">
          <div className="flex items-center gap-2 bg-zinc-950 p-3 rounded-lg border border-zinc-850">
            <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
            <span>AI guides reasoning</span>
          </div>
          <div className="flex items-center gap-2 bg-zinc-950 p-3 rounded-lg border border-zinc-850">
            <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
            <span>Mistakes are expected</span>
          </div>
          <div className="flex items-center gap-2 bg-zinc-950 p-3 rounded-lg border border-zinc-850">
            <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
            <span>Proof of Work portfolio</span>
          </div>
        </div>
      </div>

      {/* Stage 9: Environmental Setup Shimmer */}
      {isPreparing && (
        <div className="rounded-2xl border border-amber-500/40 bg-zinc-950 p-6 max-w-xl mx-auto text-center space-y-4 animate-in fade-in duration-200">
          <div className="flex justify-center">
            <Terminal className="h-8 w-8 text-amber-400 animate-spin" />
          </div>
          <div className="space-y-1">
            <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider block">
              Stage 9: Workspace Preparation
            </span>
            <p className="font-mono text-sm text-zinc-100 font-semibold">
              {prepStatuses[prepStep]}
            </p>
          </div>
          <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
            <div
              className="bg-amber-500 h-full transition-all duration-300 ease-out"
              style={{ width: `${((prepStep + 1) / prepStatuses.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Action CTA */}
      {!isPreparing && (
        <div className="flex flex-col items-center gap-2 max-w-xl mx-auto pt-2">
          <button
            onClick={handleLaunch}
            className="group relative inline-flex h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-lg bg-amber-500 px-8 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-98 cursor-pointer border-none shadow-lg shadow-amber-500/20"
          >
            <span>Enter Guided Workspace (Stage 10)</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <span className="font-mono text-[11px] text-zinc-500">
            Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">Enter ↵</kbd> to launch sandbox
          </span>
        </div>
      )}

    </div>
  );
}
