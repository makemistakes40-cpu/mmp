"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface StepGoalProps {
  selectedGoal: string;
  onNext: (goal: string) => void;
}

export default function StepGoal({ selectedGoal, onNext }: StepGoalProps) {
  const [goal, setGoal] = useState(selectedGoal || "🚀 Get a Software Job");

  const goals = [
    {
      id: "🚀 Get a Software Job",
      title: "🚀 Get a Software Job",
      desc: "Graduate with verified engineering proof recruiters actually trust.",
      keyNum: "1",
    },
    {
      id: "🤖 Become an AI Engineer",
      title: "🤖 Become an AI Engineer",
      desc: "Master LLMs, RAG pipelines, and AI agent architectures.",
      keyNum: "2",
    },
    {
      id: "💼 Build My Startup",
      title: "💼 Build My Startup",
      desc: "Gain execution speed needed to launch real startup products.",
      keyNum: "3",
    },
    {
      id: "💰 Become a Freelancer",
      title: "💰 Become a Freelancer",
      desc: "Show high-ticket clients production-grade proof of capability.",
      keyNum: "4",
    },
    {
      id: "📚 Learn by Building",
      title: "📚 Learn by Building",
      desc: "Stop watching video courses. Build production software system by system.",
      keyNum: "5",
    },
    {
      id: "🌍 Just Exploring",
      title: "🌍 Just Exploring",
      desc: "Explore modern startup engineering paths and production challenges.",
      keyNum: "6",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(goal);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-2 text-center max-w-xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-50">
          Why are you here?
        </h2>
        <p className="text-sm text-zinc-400 font-sans leading-relaxed">
          We'll personalize your builder journey.
        </p>
      </div>

      {/* Grid Cards */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {goals.map((item) => {
            const isSelected = goal === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setGoal(item.id)}
                className={`group rounded-xl border p-4.5 cursor-pointer transition-all flex flex-col justify-between relative ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/30"
                    : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/80"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-base font-semibold font-display flex items-center gap-2 ${isSelected ? "text-amber-400" : "text-zinc-100"}`}>
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">
                      [{item.keyNum}]
                    </span>
                    <div className={`h-5 w-5 rounded-full flex items-center justify-center border transition-colors ${
                      isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-700 bg-zinc-900"
                    }`}>
                      {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-2 pt-2">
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

