"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

interface StepTimelineProps {
  onNext: () => void;
}

export default function StepTimeline({ onNext }: StepTimelineProps) {
  const steps = [
    { num: 1, title: "Choose a real startup engineering challenge." },
    { num: 2, title: "Understand the system." },
    { num: 3, title: "Build locally." },
    { num: 4, title: "Run production simulations." },
    { num: 5, title: "Receive AI coaching." },
    { num: 6, title: "Publish Proof of Work." },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          How MakeMistakes Works
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          From first commit to recruiter-verified Proof of Work.
        </p>
      </div>

      {/* Vertical Timeline Card */}
      <div className="rounded-xl border border-zinc-850 bg-zinc-900/30 p-6 max-w-lg mx-auto space-y-4 shadow-xl">
        <div className="space-y-3 relative font-sans text-xs">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-3.5 top-3 bottom-3 w-px bg-zinc-800 z-0" />

          {steps.map((s, idx) => (
            <div key={idx} className="relative z-10 flex items-center gap-3 bg-zinc-950 p-3 rounded border border-zinc-850">
              <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono font-bold text-xs ${
                idx === 5 ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400" : "bg-amber-500/10 border border-amber-500/30 text-amber-500"
              }`}>
                {s.num}
              </div>
              <span className={`font-medium ${idx === 5 ? "text-emerald-400 font-semibold" : "text-zinc-200"}`}>
                {s.title}
              </span>
            </div>
          ))}

        </div>

        {/* Bottom Callout */}
        <div className="pt-2 border-t border-zinc-850 flex items-center gap-2 text-xs text-zinc-400 font-sans">
          <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
          <span>Every builder starts here. Nobody is expected to know everything.</span>
        </div>
      </div>

      {/* Action */}
      <div className="flex justify-center max-w-lg mx-auto">
        <button
          onClick={onNext}
          className="group flex h-10 w-full items-center justify-center gap-1.5 rounded bg-zinc-100 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none"
        >
          <span>Continue</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

    </div>
  );
}
