"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface StepExperienceProps {
  selectedLevel: string;
  onNext: (level: string) => void;
}

export default function StepExperience({ selectedLevel, onNext }: StepExperienceProps) {
  const [level, setLevel] = useState(selectedLevel || "Intermediate");

  const levels = [
    {
      id: "Beginner",
      icon: "🌱",
      title: "Beginner",
      description: "I know programming basics.",
      details: "You understand variables, loops, and functions. Ready for foundational engineering specs."
    },
    {
      id: "Intermediate",
      icon: "💻",
      title: "Intermediate",
      description: "I've built a few projects.",
      details: "You've written basic applications. Ready for rate limiters, payment retries, & queues."
    },
    {
      id: "Advanced",
      icon: "⚡",
      title: "Advanced",
      description: "I'm comfortable building software independently.",
      details: "You write production code. Ready for consensus engines, distributed storage, & high concurrency."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(level);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          How comfortable are you with coding?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Choose the option that best matches your current experience.
        </p>
      </div>

      {/* Cards Grid */}
      <form onSubmit={handleSubmit} className="space-y-3 max-w-md mx-auto">
        {levels.map((item) => {
          const isSelected = level === item.id;
          return (
            <div
              key={item.id}
              onClick={() => setLevel(item.id)}
              className={`group rounded-xl border p-4 cursor-pointer transition-all ${
                isSelected
                  ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30"
                  : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="text-2xl">{item.icon}</span>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-base font-semibold text-zinc-100">
                        {item.title}
                      </h4>
                      {isSelected && (
                        <span className="text-[10px] font-mono text-amber-500 bg-amber-500/20 px-1.5 py-0.5 rounded">
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-zinc-300 font-sans">
                      {item.description}
                    </p>
                    <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </div>

                <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                  isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-750 bg-zinc-900"
                }`}>
                  {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="submit"
          className="group flex h-10 w-full items-center justify-center gap-1.5 rounded bg-zinc-100 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none mt-4"
        >
          <span>Continue</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>

      </form>

    </div>
  );
}
