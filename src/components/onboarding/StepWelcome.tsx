"use client";

import React from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, Terminal } from "lucide-react";

interface StepWelcomeProps {
  onNext: () => void;
}

export default function StepWelcome({ onNext }: StepWelcomeProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-3 text-center max-w-xl mx-auto">
        <span className="inline-flex items-center rounded border border-amber-500/20 bg-amber-500/5 px-2.5 py-0.5 text-xs font-mono font-medium text-amber-500">
          MakeMistakes Briefing
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
          Welcome to MakeMistakes
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
          You're not here to collect certificates. You're here to build software that real startups build.
        </p>
      </div>

      {/* Small Card */}
      <div className="rounded-xl border border-zinc-850 bg-zinc-900/30 p-6 space-y-4 max-w-md mx-auto shadow-xl">
        <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">What You'll Do Here</span>
          <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">Proof of Work</span>
        </div>

        <div className="space-y-3 font-sans text-xs text-zinc-300">
          <div className="flex items-center gap-3 bg-zinc-950 p-3 rounded border border-zinc-850">
            <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" />
            <span>Build production systems</span>
          </div>

          <div className="flex items-center gap-3 bg-zinc-950 p-3 rounded border border-zinc-850">
            <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" />
            <span>Learn with AI coaching</span>
          </div>

          <div className="flex items-center gap-3 bg-zinc-950 p-3 rounded border border-zinc-850">
            <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" />
            <span>Solve real engineering problems</span>
          </div>

          <div className="flex items-center gap-3 bg-zinc-950 p-3 rounded border border-zinc-850">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span className="text-emerald-400 font-semibold">Graduate with Proof of Work</span>
          </div>
        </div>
      </div>

      {/* Action */}
      <div className="flex justify-center pt-2">
        <button
          onClick={onNext}
          className="group flex h-11 items-center justify-center gap-2 rounded bg-zinc-100 px-8 text-xs font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-95 cursor-pointer border-none shadow-lg shadow-zinc-100/5"
        >
          <span>Start Mission</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

    </div>
  );
}
