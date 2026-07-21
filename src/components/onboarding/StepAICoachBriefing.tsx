"use client";

import React, { useState } from "react";
import { Cpu, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

interface StepAICoachBriefingProps {
  userName: string;
  challengeTitle: string;
  onLaunchWorkspace: () => void;
}

export default function StepAICoachBriefing({
  userName,
  challengeTitle,
  onLaunchWorkspace,
}: StepAICoachBriefingProps) {
  const [launching, setLaunching] = useState(false);

  const handleLaunch = () => {
    setLaunching(true);
    setTimeout(() => {
      onLaunchWorkspace();
    }, 1000);
  };

  const displayName = userName.split(" ")[0] || "Sai";

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <span className="inline-flex items-center gap-1 rounded border border-amber-500/20 bg-amber-500/5 px-2.5 py-0.5 text-xs font-mono font-medium text-amber-500">
          <Cpu className="h-3 w-3" /> Senior AI Coach Briefing
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Meet Your AI Coach
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Your personal Socratic engineering mentor for <span className="text-zinc-200 font-semibold">{challengeTitle}</span>.
        </p>
      </div>

      {/* Conversational Card */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-6 max-w-xl mx-auto space-y-4 shadow-xl">
        <div className="flex items-center gap-3 border-b border-zinc-800 pb-3">
          <div className="h-8 w-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-mono font-bold text-amber-500 text-xs">
            AI
          </div>
          <div>
            <h4 className="font-display font-semibold text-zinc-100 text-sm">Senior AI Coach</h4>
            <p className="text-[10px] font-mono text-zinc-500">Socratic Mentor Engine v4.2</p>
          </div>
        </div>

        <div className="space-y-2.5 font-sans text-xs text-zinc-300 leading-relaxed">
          <p className="font-semibold text-zinc-100 text-sm">Hi {displayName} 👋</p>
          <p>I'm your AI Coach.</p>
          
          <div className="space-y-1.5 pt-1 pl-2 border-l-2 border-amber-500/40 text-zinc-350">
            <p>• I won't build your project for you.</p>
            <p>• I'll guide your thinking.</p>
            <p>• I'll review your architecture.</p>
            <p>• I'll help you debug.</p>
            <p>• I'll challenge your decisions.</p>
          </div>

          <p className="pt-2 text-zinc-200">
            You'll make mistakes. That's expected. <span className="text-amber-500 font-semibold">That's how you'll become a better engineer.</span>
          </p>
        </div>
      </div>

      {/* Action */}
      <div className="flex justify-center max-w-xl mx-auto">
        <button
          onClick={handleLaunch}
          disabled={launching}
          className="group flex h-11 w-full items-center justify-center gap-2 rounded bg-zinc-100 text-xs font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none shadow-lg shadow-zinc-100/5 disabled:opacity-50"
        >
          <span>{launching ? "Provisioning Sandbox Workspace..." : "Start Building →"}</span>
          {!launching && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
        </button>
      </div>

    </div>
  );
}
