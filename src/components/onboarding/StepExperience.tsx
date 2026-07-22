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
      subtitle: "I know the basics.",
      details: "You understand variables, loops, and basic logic. Ready for foundational engineering challenges.",
      keyNum: "1",
    },
    {
      id: "Intermediate",
      icon: "💻",
      title: "Intermediate",
      subtitle: "I've built a few projects.",
      details: "You've built applications before. Ready for rate limiters, auth systems, and notification queues.",
      keyNum: "2",
    },
    {
      id: "Advanced",
      icon: "⚡",
      title: "Advanced",
      subtitle: "I'm comfortable building software.",
      details: "You write production software independently. Ready for payment engines, chat servers, & distributed storage.",
      keyNum: "3",
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(level);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-2 text-center max-w-xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-50">
          How comfortable are you with coding?
        </h2>
        <p className="text-sm text-zinc-400 font-sans leading-relaxed">
          We'll tailor the mission difficulty and AI coaching depth to match your speed.
        </p>
      </div>

      {/* Cards Stack */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto">
        {levels.map((item) => {
          const isSelected = level === item.id;
          return (
            <div
              key={item.id}
              onClick={() => setLevel(item.id)}
              className={`group rounded-xl border p-5 cursor-pointer transition-all relative ${
                isSelected
                  ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/30"
                  : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/80"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-2xl shrink-0">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className={`font-display text-lg font-bold ${isSelected ? "text-amber-400" : "text-zinc-100"}`}>
                        {item.title}
                      </h3>
                      <span className="text-sm font-semibold text-zinc-300">
                        • {item.subtitle}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-3 shrink-0">
                  <span className="font-mono text-[10px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">
                    [{item.keyNum}]
                  </span>
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
                    isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-700 bg-zinc-900"
                  }`}>
                    {isSelected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="flex flex-col items-center gap-2 pt-4">
          <button
            type="submit"
            className="group inline-flex h-11 items-center justify-center gap-2.5 rounded-lg bg-amber-500 px-8 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-98 cursor-pointer border-none shadow-md shadow-amber-500/10"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <span className="font-mono text-[11px] text-zinc-500">
            Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">Enter ↵</kbd> to confirm
          </span>
        </div>

      </form>

    </div>
  );
}

