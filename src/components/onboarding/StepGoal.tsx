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
    },
    {
      id: "🤖 Become an AI Engineer",
      title: "🤖 Become an AI Engineer",
      desc: "Master LLMs, RAG pipelines, and AI agent architectures.",
    },
    {
      id: "💼 Build My Startup",
      title: "💼 Build My Startup",
      desc: "Gain the execution speed needed to launch real startup products.",
    },
    {
      id: "💰 Start Freelancing",
      title: "💰 Start Freelancing",
      desc: "Show clients production-grade proof of capability.",
    },
    {
      id: "📚 Learn by Building",
      title: "📚 Learn by Building",
      desc: "Stop watching videos. Write actual production software code.",
    },
    {
      id: "🌍 Just Exploring",
      title: "🌍 Just Exploring",
      desc: "Explore modern startup engineering teams and production problems.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(goal);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Why are you here today?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          We'll personalize your builder journey based on your goal.
        </p>
      </div>

      {/* Grid */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {goals.map((item) => {
            const isSelected = goal === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setGoal(item.id)}
                className={`group rounded-xl border p-4 cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30"
                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className={`text-sm font-semibold font-display ${isSelected ? "text-amber-500" : "text-zinc-100"}`}>
                    {item.title}
                  </h4>
                  <div className={`h-4 w-4 rounded-full flex items-center justify-center border ${
                    isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-750 bg-zinc-900"
                  }`}>
                    {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </div>
                </div>
                <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          className="group flex h-10 w-full items-center justify-center gap-1.5 rounded bg-zinc-100 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none"
        >
          <span>Continue</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </form>

    </div>
  );
}
