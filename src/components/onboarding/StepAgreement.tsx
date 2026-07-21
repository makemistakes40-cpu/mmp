"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

interface StepAgreementProps {
  missionTitle: string;
  onEnterWorkspace: () => void;
}

export default function StepAgreement({ missionTitle, onEnterWorkspace }: StepAgreementProps) {
  const [agreed, setAgreed] = useState(false);
  const [entering, setEntering] = useState(false);
  const [error, setError] = useState("");

  const handleEnter = () => {
    if (!agreed) {
      setError("Please check the box to confirm you are ready to build.");
      return;
    }
    setError("");
    setEntering(true);
    setTimeout(() => {
      onEnterWorkspace();
    }, 1000);
  };

  const principles = [
    "AI guides your thinking.",
    "AI will never build your project.",
    "Mistakes are expected.",
    "Every project becomes Proof-of-Work.",
    "Progress matters more than perfection.",
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <span className="inline-flex items-center gap-1 rounded border border-amber-500/20 bg-amber-500/5 px-2.5 py-0.5 text-xs font-mono font-medium text-amber-500">
          The Builder Agreement
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Learn by Building.
        </h2>
        <p className="text-sm font-semibold text-amber-500 font-display">
          Grow by Making Mistakes.
        </p>
      </div>

      {/* Cards List */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-6 max-w-xl mx-auto space-y-3.5 shadow-xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">Engineering Contract</span>
          <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
            Mission: {missionTitle}
          </span>
        </div>

        <div className="space-y-2.5">
          {principles.map((p, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-zinc-950 p-3 rounded border border-zinc-850">
              <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" />
              <span className="text-xs font-medium text-zinc-200 font-sans">{p}</span>
            </div>
          ))}
        </div>

        {/* Checkbox */}
        <div className="pt-2">
          <label className="flex items-center gap-2.5 text-xs text-zinc-300 font-sans cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (e.target.checked) setError("");
              }}
              className="rounded border-zinc-800 bg-zinc-900 text-amber-500 focus:ring-0 h-4 w-4 shrink-0"
            />
            <span className="font-semibold text-zinc-100">I understand and I'm ready to build.</span>
          </label>
          {error && <p className="text-[11px] text-red-400 mt-1">{error}</p>}
        </div>
      </div>

      {/* Action */}
      <div className="flex justify-center max-w-xl mx-auto">
        <button
          onClick={handleEnter}
          disabled={entering}
          className="group flex h-11 w-full items-center justify-center gap-2 rounded bg-zinc-100 text-xs font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none shadow-lg shadow-zinc-100/5 disabled:opacity-50"
        >
          <span>{entering ? "Provisioning Production Sandbox..." : "Enter Workspace →"}</span>
          {!entering && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
        </button>
      </div>

    </div>
  );
}
