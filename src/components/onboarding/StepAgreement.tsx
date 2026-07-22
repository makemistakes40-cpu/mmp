"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, AlertCircle, Terminal } from "lucide-react";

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
      setError("Please check the box to confirm you understand and are ready to build.");
      return;
    }
    setError("");
    setEntering(true);
    setTimeout(() => {
      onEnterWorkspace();
    }, 800);
  };

  const principles = [
    "AI guides your thinking.",
    "AI will never build your project.",
    "Mistakes are expected.",
    "Every challenge contributes to your Proof-of-Work portfolio.",
    "Progress matters more than perfection.",
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-2 text-center max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-mono font-medium text-amber-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>THE BUILDER AGREEMENT</span>
        </div>
        
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-50 leading-snug">
          Learn by Building. <br />
          <span className="text-amber-400">Grow by Making Mistakes.</span>
        </h2>
      </div>

      {/* Cards List */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 max-w-xl mx-auto space-y-5 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3.5">
          <span className="font-mono text-xs text-zinc-400 font-bold uppercase tracking-wider">
            Engineering Code of Conduct
          </span>
          <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
            Mission: {missionTitle}
          </span>
        </div>

        <div className="space-y-3">
          {principles.map((p, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3.5 bg-zinc-950/80 p-3.5 rounded-xl border border-zinc-800/80 hover:border-zinc-700 transition-colors"
            >
              <CheckCircle2 className="h-5 w-5 text-amber-500 shrink-0" />
              <span className="text-sm font-medium text-zinc-200 font-sans">{p}</span>
            </div>
          ))}
        </div>

        {/* Mandatory Checkbox */}
        <div className="pt-2">
          <label className="flex items-center gap-3 text-sm text-zinc-200 font-sans cursor-pointer select-none p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/40 transition-colors">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (e.target.checked) setError("");
              }}
              className="rounded border-zinc-700 bg-zinc-900 text-amber-500 focus:ring-0 h-4 w-4 shrink-0 cursor-pointer accent-amber-500"
            />
            <span className="font-bold text-zinc-100">I understand and I'm ready to build.</span>
          </label>

          {error && (
            <div className="flex items-center gap-2 text-xs text-red-400 mt-2 font-mono">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Action CTA */}
      <div className="flex flex-col items-center gap-2 max-w-xl mx-auto">
        <button
          onClick={handleEnter}
          disabled={entering}
          className={`group relative inline-flex h-12 w-full items-center justify-center gap-3 rounded-lg text-sm font-bold transition-all cursor-pointer border-none shadow-lg ${
            agreed
              ? "bg-amber-500 text-zinc-950 hover:bg-amber-400 active:scale-98 shadow-amber-500/20"
              : "bg-zinc-800 text-zinc-400 cursor-not-allowed opacity-80"
          }`}
        >
          {entering ? (
            <div className="flex items-center gap-2 font-mono">
              <Terminal className="h-4 w-4 animate-spin text-zinc-950" />
              <span>Initializing Sandbox & Workspace...</span>
            </div>
          ) : (
            <>
              <span>Enter Workspace</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
        <span className="font-mono text-[11px] text-zinc-500">
          Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">Enter ↵</kbd> to enter builder environment
        </span>
      </div>

    </div>
  );
}

