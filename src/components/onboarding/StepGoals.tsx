"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface StepGoalsProps {
  selectedGoal: string;
  onNext: (goal: string) => void;
}

export default function StepGoals({ selectedGoal, onNext }: StepGoalsProps) {
  const [goal, setGoal] = useState(selectedGoal || "Build a Strong Portfolio");

  const goals = [
    { id: "Get a Job", icon: "💼", title: "Get a Job", desc: "Graduate with proof recruiters actually trust." },
    { id: "Build a Strong Portfolio", icon: "🚀", title: "Build a Strong Portfolio", desc: "Create a verifiable Proof-of-Work portfolio." },
    { id: "Prepare for Interviews", icon: "🎯", title: "Prepare for Interviews", desc: "Master system design & debugging triage." },
    { id: "Learn by Building", icon: "🛠️", title: "Learn by Building", desc: "Stop watching videos. Write actual code." },
    { id: "Build Startup Products", icon: "⚡", title: "Build Startup Products", desc: "Implement real startup feature specifications." },
    { id: "Become a Better Engineer", icon: "🧠", title: "Become a Better Engineer", desc: "Understand concurrency, SLAs, & design." },
    { id: "Start Freelancing", icon: "🌐", title: "Start Freelancing", desc: "Show client-ready proof of capability." },
    { id: "Launch My Startup", icon: "🔥", title: "Launch My Startup", desc: "Gain execution speed to ship products." },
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
          Why did you join MakeMistakes?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Select your primary goal so we can calibrate your challenge path.
        </p>
      </div>

      {/* Single Select Grid */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {goals.map((item) => {
            const isSelected = goal === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setGoal(item.id)}
                className={`group rounded-lg border p-3.5 cursor-pointer transition-all flex items-start gap-3 ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10"
                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
                }`}
              >
                <span className="text-2xl shrink-0 mt-0.5">{item.icon}</span>
                <div className="space-y-0.5 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-xs font-semibold font-display ${isSelected ? "text-amber-500" : "text-zinc-200"}`}>
                      {item.title}
                    </h4>
                    {isSelected && (
                      <div className="h-4 w-4 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </div>
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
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
