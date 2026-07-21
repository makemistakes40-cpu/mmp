"use client";

import React, { useState } from "react";
import { ArrowRight, ShieldCheck, CheckCircle2, Cpu, Terminal, Clock, Sparkles } from "lucide-react";
import { ProductionMissionItem } from "./StepMissionsZero";

interface StepMissionBriefProps {
  mission: ProductionMissionItem;
  onBeginBuilding: () => void;
}

export default function StepMissionBrief({ mission, onBeginBuilding }: StepMissionBriefProps) {
  const [loading, setLoading] = useState(false);

  const handleBegin = () => {
    setLoading(true);
    setTimeout(() => {
      onBeginBuilding();
    }, 1000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <span className="inline-flex items-center gap-1 rounded border border-amber-500/20 bg-amber-500/5 px-2.5 py-0.5 text-xs font-mono font-medium text-amber-500">
          Mission Briefing
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          {mission.title}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          {mission.stars} {mission.difficulty} • Est. {mission.duration}
        </p>
      </div>

      {/* Main Mission Briefing Card */}
      <div className="rounded-xl border border-zinc-850 bg-zinc-900/30 p-6 max-w-xl mx-auto space-y-5 shadow-xl">
        
        {/* Used By Companies */}
        <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">Startup Architectural Context</span>
          <div className="flex items-center gap-1.5">
            {mission.companies.map((c, idx) => (
              <span key={idx} className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* The Problem */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono text-amber-500 uppercase font-bold">The Problem</span>
          <p className="text-xs sm:text-sm text-zinc-200 font-sans leading-relaxed bg-zinc-950 p-3.5 rounded border border-zinc-850">
            {mission.problem}
          </p>
        </div>

        {/* You'll Learn */}
        <div className="space-y-2">
          <span className="text-[10px] font-mono text-zinc-500 uppercase">You'll Learn</span>
          <div className="flex flex-wrap gap-1.5">
            {mission.skills.map((skill, idx) => (
              <span key={idx} className="text-xs font-mono bg-zinc-950 text-zinc-300 border border-zinc-850 px-2.5 py-1 rounded">
                ✓ {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Reward */}
        <div className="space-y-2 border-t border-zinc-850 pt-3">
          <span className="text-[10px] font-mono text-emerald-500 uppercase">Reward</span>
          <div className="grid grid-cols-2 gap-2 text-xs font-sans text-zinc-300">
            <div className="flex items-center gap-2 bg-zinc-950 p-2 rounded border border-zinc-850">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>Verified Proof of Work</span>
            </div>
            <div className="flex items-center gap-2 bg-zinc-950 p-2 rounded border border-zinc-850">
              <Terminal className="h-3.5 w-3.5 text-emerald-500" />
              <span>Performance Report</span>
            </div>
            <div className="flex items-center gap-2 bg-zinc-950 p-2 rounded border border-zinc-850">
              <Cpu className="h-3.5 w-3.5 text-emerald-500" />
              <span>AI Code Review</span>
            </div>
            <div className="flex items-center gap-2 bg-zinc-950 p-2 rounded border border-zinc-850">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>Recruiter Portfolio</span>
            </div>
          </div>
        </div>

      </div>

      {/* Action */}
      <div className="flex justify-center max-w-xl mx-auto">
        <button
          onClick={handleBegin}
          disabled={loading}
          className="group flex h-11 w-full items-center justify-center gap-2 rounded bg-zinc-100 text-xs font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none shadow-lg shadow-zinc-100/5 disabled:opacity-50"
        >
          <span>{loading ? "Initializing Progressive Sandbox..." : "Begin Building →"}</span>
          {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
        </button>
      </div>

    </div>
  );
}
