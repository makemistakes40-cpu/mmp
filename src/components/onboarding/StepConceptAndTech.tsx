"use client";

import React, { useState } from "react";
import { ArrowRight, ShieldCheck, Zap, Database, Cpu, ChevronDown, ChevronUp, Sparkles, BookOpen } from "lucide-react";

interface StepConceptAndTechProps {
  onNext: () => void;
}

export default function StepConceptAndTech({ onNext }: StepConceptAndTechProps) {
  const [expandedTech, setExpandedTech] = useState<string | null>(null);

  const technologies = [
    {
      id: "fast_memory",
      techName: "Redis",
      plainLanguage: "Fast In-Memory Store",
      oneSentence: "A super-fast memory database that reads and writes data in under 2 milliseconds.",
      analogy: "Like a sticky note on your computer screen versus searching a 500-page book stored in a basement file cabinet.",
      whyNeeded: "A standard database takes 50ms+ to query disk. Redis stays in RAM, returning token counts in sub-2ms.",
    },
    {
      id: "concurrency",
      techName: "Concurrency",
      plainLanguage: "Handling Multiple Users Simultaneously",
      oneSentence: "The ability of a system to safely process thousands of requests at the exact same time without data corruption.",
      analogy: "Like a bank teller managing 10 customers in alternating turns without losing count of account balances.",
      whyNeeded: "Prevents race conditions where two simultaneous requests deduct the same token twice.",
    },
    {
      id: "caching",
      techName: "Caching",
      plainLanguage: "Temporary High-Speed Storage",
      oneSentence: "Saving calculated results in memory so future requests don't re-calculate expensive work.",
      analogy: "Like keeping your car keys on your entryway hook instead of searching your whole house every morning.",
      whyNeeded: "Keeps system throughput high during heavy viral traffic bursts.",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Stage 5: Solution Concept First */}
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-medium text-amber-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>STAGE 5 &amp; 6 • CONCEPT &amp; TECHNOLOGY UNLOCK</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-50 leading-tight">
          The Solution Concept: <span className="text-amber-400">Rate Limiting</span>
        </h2>

        <p className="text-sm text-zinc-300 font-sans leading-relaxed">
          Before engineers pick any tool, they establish the core concept: <strong>Rate Limiting</strong>. It acts as an intelligent bouncer at the door of your API, allowing legitimate traffic while throttling abusive bursts.
        </p>
      </div>

      {/* Stage 5 Concept Card */}
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 max-w-3xl mx-auto space-y-3 shadow-xl">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="h-4 w-4" />
          Stage 5: How Rate Limiting Works
        </div>

        <p className="text-xs sm:text-sm text-zinc-200 font-sans leading-relaxed">
          Every user receives a virtual bucket with request tokens. When they make an API request, 1 token is consumed. If their bucket becomes empty, the system politely responds: <code className="bg-zinc-950 px-2 py-0.5 rounded text-amber-400 font-mono">HTTP 429 Too Many Requests</code> until tokens refill.
        </p>
      </div>

      {/* Stage 6: Progressive Technology Unlock */}
      <div className="space-y-4 max-w-3xl mx-auto">
        <div className="text-center space-y-1">
          <h3 className="font-display text-xl font-bold text-zinc-100">
            Stage 6: Now Meet the Engineering Tools
          </h3>
          <p className="text-xs text-zinc-400">
            Technology is revealed only after the problem and concept are understood. Click a tool to learn more.
          </p>
        </div>

        <div className="space-y-3">
          {technologies.map((t) => {
            const isExpanded = expandedTech === t.id;
            return (
              <div
                key={t.id}
                onClick={() => setExpandedTech(isExpanded ? null : t.id)}
                className={`rounded-2xl border p-5 cursor-pointer transition-all ${
                  isExpanded
                    ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/10"
                    : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-amber-400 font-bold px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800">
                        {t.techName}
                      </span>
                      <h4 className="font-display text-base font-bold text-zinc-100">
                        {t.plainLanguage}
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-300 font-sans mt-1">
                      {t.oneSentence}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-4">
                    <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2 py-1 rounded hidden sm:inline">
                      Learn More
                    </span>
                    {isExpanded ? <ChevronUp className="h-4 w-4 text-amber-400" /> : <ChevronDown className="h-4 w-4 text-zinc-500" />}
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans animate-in fade-in">
                    <div className="space-y-1 bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="font-mono text-[10px] text-amber-400 uppercase font-bold block">Analogy</span>
                      <p className="text-zinc-300 leading-relaxed">{t.analogy}</p>
                    </div>

                    <div className="space-y-1 bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                      <span className="font-mono text-[10px] text-amber-400 uppercase font-bold block">Why We Need It</span>
                      <p className="text-zinc-300 leading-relaxed">{t.whyNeeded}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action CTA */}
      <div className="flex flex-col items-center gap-2 max-w-xl mx-auto pt-2">
        <button
          onClick={onNext}
          className="group relative inline-flex h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-lg bg-amber-500 px-8 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-98 cursor-pointer border-none shadow-lg shadow-amber-500/20"
        >
          <span>Continue to Architecture Flow</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <span className="font-mono text-[11px] text-zinc-500">
          Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">Enter ↵</kbd> to continue
        </span>
      </div>

    </div>
  );
}
