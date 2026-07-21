"use client";

import React, { useState } from "react";
import { ArrowRight, Clock, Star, Code, Check } from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  difficulty: string;
  stars: string;
  time: string;
  skills: string[];
  description: string;
}

interface StepChallengeSelectProps {
  selectedChallengeId: string;
  onNext: (challenge: Challenge) => void;
}

export default function StepChallengeSelect({ selectedChallengeId, onNext }: StepChallengeSelectProps) {
  const challenges: Challenge[] = [
    {
      id: "ai-expense-tracker",
      title: "AI Expense Tracker",
      difficulty: "Beginner",
      stars: "⭐⭐",
      time: "6-8 Hours",
      skills: ["React", "Node.js", "PostgreSQL", "OpenAI"],
      description: "Build an AI-powered expense tracker with receipt OCR parsing, JWT authentication, and spend analytics.",
    },
    {
      id: "token-bucket-limiter",
      title: "Token Bucket Rate Limiter",
      difficulty: "Intermediate",
      stars: "⭐⭐⭐",
      time: "8-10 Hours",
      skills: ["Go", "Redis", "Docker", "SLA Testing"],
      description: "Build a high-throughput reverse proxy rate limiter that blocks requests exceeding client SLA thresholds.",
    },
    {
      id: "distributed-cache",
      title: "Distributed Cache Replicator",
      difficulty: "Advanced",
      stars: "⭐⭐⭐⭐",
      time: "12-15 Hours",
      skills: ["Rust", "Raft Consensus", "gRPC", "Multi-threading"],
      description: "Build a sub-10ms in-memory cache with Raft cluster key replication and concurrency lock protection.",
    },
  ];

  const [selectedId, setSelectedId] = useState(selectedChallengeId || "ai-expense-tracker");

  const activeChallenge = challenges.find((c) => c.id === selectedId) || challenges[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(activeChallenge);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Choose Your First Challenge
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Select one of the 3 recommended startup challenges to start building.
        </p>
      </div>

      {/* Cards Grid */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {challenges.map((c) => {
            const isSelected = selectedId === c.id;
            return (
              <div
                key={c.id}
                onClick={() => setSelectedId(c.id)}
                className={`group rounded-xl border p-4 cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30"
                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-amber-500">
                      {c.stars} {c.difficulty}
                    </span>
                    <div className={`h-4 w-4 rounded-full flex items-center justify-center border ${
                      isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-750 bg-zinc-900"
                    }`}>
                      {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                    </div>
                  </div>

                  <h3 className="font-display text-base font-semibold text-zinc-100 group-hover:text-amber-500 transition-colors">
                    {c.title}
                  </h3>

                  <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                    {c.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 space-y-2 mt-4">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-500">
                    <Clock className="h-3 w-3 text-zinc-400" />
                    <span>Est. {c.time}</span>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1">
                    {c.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-950 text-zinc-400 border border-zinc-850"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          className="group flex h-11 w-full items-center justify-center gap-2 rounded bg-zinc-100 text-xs font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none shadow-lg shadow-zinc-100/5"
        >
          <span>Start This Challenge</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>

      </form>

    </div>
  );
}
