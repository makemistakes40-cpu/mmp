"use client";

import React from "react";
import { motion } from "framer-motion";
import { XCircle, CheckCircle2, ArrowRight } from "lucide-react";

export default function Problem() {
  const tutorialHellSteps = [
    { title: "Watch Video Tutorials", desc: "Passively watching someone else build a finished product." },
    { title: "Collect Certificates", desc: "A PDF that proves you completed a video timeline, not that you can write code." },
    { title: "Copy-Paste Snippets", desc: "StackOverflow and ChatGPT writing the code while your brain goes on autopilot." },
    { title: "The Result: Panic", desc: "Failing technical interviews and feeling unable to start an empty project from scratch." }
  ];

  const buildLoopSteps = [
    { title: "Choose a Spec", desc: "Select a startup-inspired problem spec (e.g. Rate Limiter, Event Queue)." },
    { title: "Write Code & Fail", desc: "Develop locally in Go/Rust/Node. Push your code. Watch tests fail under simulated load." },
    { title: "AI Senior Coach", desc: "The AI reviews your concurrency or architecture and asks leading debugging questions." },
    { title: "The Result: Confidence", desc: "A verified Proof-of-Work portfolio showing real system performance and design decisions." }
  ];

  return (
    <section id="problem" className="bg-zinc-950 py-24 relative overflow-hidden border-b border-zinc-900">
      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
            You've learned enough. Now build something that matters.
          </h2>
          <p className="text-zinc-400 font-sans text-sm sm:text-base leading-relaxed">
            Stop collecting credentials that recruiters ignore. The only way to prove you are a builder is by writing code that survives real-world failures.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Panel: Tutorial Hell */}
          <div className="lg:col-span-6 rounded-xl border border-zinc-900 bg-zinc-900/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-red-500 font-mono text-xs uppercase tracking-wider mb-6">
                <XCircle className="h-4.5 w-4.5" />
                <span>The Traditional Loop (Tutorial Hell)</span>
              </div>
              <div className="space-y-6">
                {tutorialHellSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-4 relative">
                    {idx < tutorialHellSteps.length - 1 && (
                      <div className="absolute left-2.5 top-5 bottom-0 w-px bg-zinc-900" />
                    )}
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-500">
                      {idx + 1}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-zinc-300 font-display">{step.title}</h4>
                      <p className="text-xs text-zinc-500 font-sans leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 border-t border-zinc-900 pt-6">
              <span className="text-xs font-mono text-red-500/80 uppercase">Outcome: Under-prepared & Credential Rich</span>
            </div>
          </div>

          {/* Right Panel: The Build Loop */}
          <div className="lg:col-span-6 rounded-xl border border-amber-500/10 bg-amber-500/[0.01] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.02),transparent_40%)]" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-amber-500 font-mono text-xs uppercase tracking-wider mb-6">
                <CheckCircle2 className="h-4.5 w-4.5" />
                <span>The MakeMistakes Loop (Execution)</span>
              </div>
              <div className="space-y-6">
                {buildLoopSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-4 relative">
                    {idx < buildLoopSteps.length - 1 && (
                      <div className="absolute left-2.5 top-5 bottom-0 w-px bg-amber-500/10" />
                    )}
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono text-amber-500">
                      {idx + 1}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-zinc-200 font-display">{step.title}</h4>
                      <p className="text-xs text-zinc-400 font-sans leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 border-t border-zinc-800/40 pt-6 relative z-10">
              <span className="text-xs font-mono text-amber-500 uppercase">Outcome: Verifiable Proof of Skill</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
