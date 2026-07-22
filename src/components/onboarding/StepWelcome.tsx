"use client";

import React from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Terminal, Cpu, Sparkles, Code2, AlertTriangle, Trophy } from "lucide-react";

interface StepWelcomeProps {
  onNext: () => void;
}

export default function StepWelcome({ onNext }: StepWelcomeProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Badge & Headline */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-medium text-amber-400">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>BUILDER ONBOARDING</span>
        </div>
        
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-50 leading-tight">
          👋 Welcome to MakeMistakes
        </h1>
        
        <p className="text-base sm:text-lg text-zinc-300 font-sans leading-relaxed">
          You're not here to collect certificates. You're here to build real startup software, learn through mistakes, and graduate with a Proof-of-Work portfolio.
        </p>
      </div>

      {/* Builder Journey Diagram / Illustration */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-transparent to-amber-500/5 opacity-50" />
        
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-mono text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              The Builder Journey
            </span>
          </div>
          <span className="font-mono text-xs text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
            Execution &gt; Certificates
          </span>
        </div>

        {/* 4 Steps Journey Flow */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10">
          
          {/* Node 1 */}
          <div className="flex flex-col items-center text-center p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 hover:border-zinc-700 transition-all">
            <div className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-300 font-mono text-xs font-bold mb-3 shadow-inner">
              01
            </div>
            <span className="text-xs font-mono font-bold text-zinc-200 uppercase tracking-wide">
              Registered Student
            </span>
            <p className="text-[11px] text-zinc-400 mt-1">
              Zero fluff. Ready to code.
            </p>
          </div>

          {/* Node 2 */}
          <div className="flex flex-col items-center text-center p-4 rounded-xl bg-zinc-950/80 border border-amber-500/30 hover:border-amber-500/60 transition-all relative">
            <div className="h-10 w-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-mono text-xs font-bold mb-3">
              <Code2 className="h-5 w-5" />
            </div>
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wide">
              Build Real Systems
            </span>
            <p className="text-[11px] text-zinc-400 mt-1">
              Rate Limiters, Auth, Queues.
            </p>
          </div>

          {/* Node 3 */}
          <div className="flex flex-col items-center text-center p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 hover:border-zinc-700 transition-all">
            <div className="h-10 w-10 rounded-lg bg-zinc-800 flex items-center justify-center text-amber-500 font-mono text-xs font-bold mb-3">
              <Cpu className="h-5 w-5 text-amber-400" />
            </div>
            <span className="text-xs font-mono font-bold text-zinc-200 uppercase tracking-wide">
              AI Coaching &amp; Failures
            </span>
            <p className="text-[11px] text-zinc-400 mt-1">
              Learn through real mistakes.
            </p>
          </div>

          {/* Node 4 */}
          <div className="flex flex-col items-center text-center p-4 rounded-xl bg-zinc-950/80 border border-emerald-500/30 hover:border-emerald-500/60 transition-all">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold mb-3">
              <Trophy className="h-5 w-5" />
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wide">
              Proof-of-Work
            </span>
            <p className="text-[11px] text-zinc-400 mt-1">
              Verifiable startup portfolio.
            </p>
          </div>

        </div>

        {/* Highlight points */}
        <div className="mt-6 pt-6 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" />
            <span>No tutorial hell</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" />
            <span>Production system architecture</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Graduate with code recruiters verify</span>
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="flex flex-col items-center gap-3 pt-2">
        <button
          onClick={onNext}
          className="group relative inline-flex h-12 items-center justify-center gap-3 rounded-lg bg-amber-500 px-8 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-98 cursor-pointer shadow-lg shadow-amber-500/20 border-none"
        >
          <span>Continue</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <span className="font-mono text-[11px] text-zinc-500">
          Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">Enter ↵</kbd> to continue
        </span>
      </div>

    </div>
  );
}

