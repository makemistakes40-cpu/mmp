"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";

interface StepDirectionSelectProps {
  selectedDirection: string;
  onNext: (direction: string) => void;
}

export default function StepDirectionSelect({ selectedDirection, onNext }: StepDirectionSelectProps) {
  const [direction, setDirection] = useState(selectedDirection || "backend");

  const directions = [
    {
      id: "frontend",
      icon: "🎨",
      title: "Frontend Journey",
      subtitle: "I enjoy building beautiful interfaces",
      desc: "Master design systems, real-time UI state sync, and web client performance.",
    },
    {
      id: "backend",
      icon: "⚙️",
      title: "Backend Journey",
      subtitle: "I enjoy APIs and backend systems",
      desc: "Master rate limiters, caching layers, atomic transactions, and system SLAs.",
    },
    {
      id: "ai",
      icon: "🤖",
      title: "AI Journey",
      subtitle: "I enjoy AI and Machine Learning",
      desc: "Master LLMs, vector search, RAG retrieval, and AI agent execution loops.",
    },
    {
      id: "exploring",
      icon: "💡",
      title: "Help me choose",
      subtitle: "I'm still exploring",
      desc: "We'll recommend foundational engineering missions to help you discover your path.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(direction);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Where would you like to begin?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Don't worry. You're not locking yourself into one path. You can explore everything later.
        </p>
      </div>

      {/* Cards */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {directions.map((item) => {
            const isSelected = direction === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setDirection(item.id)}
                className={`group rounded-xl border p-4 cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30"
                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{item.icon}</span>
                    <div className={`h-4 w-4 rounded-full flex items-center justify-center border ${
                      isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-750 bg-zinc-900"
                    }`}>
                      {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                    </div>
                  </div>

                  <div>
                    <h3 className={`font-display text-base font-semibold ${isSelected ? "text-amber-500" : "text-zinc-100"}`}>
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-zinc-300 font-sans">{item.subtitle}</p>
                  </div>

                  <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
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
