"use client";

import React, { useState } from "react";
import { ArrowRight, HelpCircle, AlertCircle, ArrowDown, Users, Car, PhoneCall, Sparkles } from "lucide-react";

interface StepProblemAndAnalogyProps {
  onNext: () => void;
}

export default function StepProblemAndAnalogy({ onNext }: StepProblemAndAnalogyProps) {
  const [selectedAnalogy, setSelectedAnalogy] = useState<number | null>(0);

  const analogies = [
    {
      icon: Users,
      title: "Stadium Entrance",
      question: "If 50,000 sports fans arrive at a stadium with 2 narrow turnstiles...",
      answer: "The turnstiles get jammed, people get crushed, and security shuts down the gates.",
      engineeringInsight: "Your web server has a maximum number of requests it can handle concurrently before memory fills up.",
    },
    {
      icon: Car,
      title: "Highway Toll Booth",
      question: "If 10,000 commuters rush onto a 1-lane bridge at 8:00 AM...",
      answer: "Traffic grinds to a complete halt for miles, even though the bridge itself is intact.",
      engineeringInsight: "Unrestricted user requests fill up the web server network backlog, creating huge latency bottlenecks.",
    },
    {
      icon: PhoneCall,
      title: "Call Center Bottleneck",
      question: "If 1,000 customers call a support line with 3 representatives simultaneously...",
      answer: "Callers get busy signals, calls drop, and the representatives burn out.",
      engineeringInsight: "Without a gatekeeper, incoming traffic overpowers your application thread pool.",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-medium text-amber-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>STAGE 3 &amp; 4 • PROBLEM &amp; MENTAL MODELS</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-50 leading-tight">
          What actually went wrong?
        </h2>

        <p className="text-sm text-zinc-300 font-sans leading-relaxed">
          Before writing any code or introducing technical terms, let's understand how real-world systems handle sudden surges.
        </p>
      </div>

      {/* Stage 3: Visual Problem Diagram (Zero Jargon) */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 max-w-3xl mx-auto space-y-6 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider">
            Stage 3: The System Bottleneck Visualized
          </span>
          <span className="text-[10px] font-mono text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded">
            Zero Jargon
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center font-sans">
          
          {/* Box 1 */}
          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col items-center">
            <span className="text-2xl mb-2">👥👥👥</span>
            <span className="text-xs font-bold text-zinc-200 uppercase font-mono">100,000 Users</span>
            <p className="text-[11px] text-zinc-400 mt-1">Simultaneous requests hitting your app</p>
          </div>

          <div className="flex justify-center text-amber-500 font-mono text-xs">
            ➔ Surge Traffic ➔
          </div>

          {/* Box 2 */}
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex flex-col items-center">
            <span className="text-2xl mb-2">💥 SERVER CRASH</span>
            <span className="text-xs font-bold text-red-400 uppercase font-mono">Out of Memory</span>
            <p className="text-[11px] text-zinc-400 mt-1">CPU spikes to 100%, app turns off</p>
          </div>

        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 font-sans leading-relaxed">
          <span className="font-bold text-amber-400 font-mono block mb-1">Key Insight:</span>
          Servers don't crash because they are broken. Servers crash because they try to process too many things at the exact same instant.
        </div>
      </div>

      {/* Stage 4: Real World Analogies (Thinking Like an Engineer) */}
      <div className="space-y-4 max-w-3xl mx-auto">
        <div className="text-center space-y-1">
          <h3 className="font-display text-xl font-bold text-zinc-100">
            Stage 4: How would an engineer think about this?
          </h3>
          <p className="text-xs text-zinc-400">
            Click each real-world scenario below to reveal the mental model.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {analogies.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = selectedAnalogy === idx;
            return (
              <div
                key={idx}
                onClick={() => setSelectedAnalogy(idx)}
                className={`rounded-xl border p-4 cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/30"
                    : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-amber-400" />
                    <span className="font-mono text-[10px] text-zinc-500">Analogy #{idx + 1}</span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-zinc-100">{item.title}</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">{item.question}</p>
                </div>

                {isSelected && (
                  <div className="mt-3 pt-3 border-t border-zinc-800 text-[11px] font-sans text-amber-300 leading-relaxed animate-in fade-in">
                    <span className="font-mono text-[10px] text-amber-400 font-bold block uppercase mb-0.5">Analogy Solution:</span>
                    {item.answer}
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
          <span>Continue to Solution Concept</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <span className="font-mono text-[11px] text-zinc-500">
          Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">Enter ↵</kbd> to continue
        </span>
      </div>

    </div>
  );
}
