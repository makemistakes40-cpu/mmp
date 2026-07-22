"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Cpu, ShieldCheck, Database, Smartphone, Sparkles, Layers } from "lucide-react";

interface StepArchitectureFlowProps {
  onNext: () => void;
}

export default function StepArchitectureFlow({ onNext }: StepArchitectureFlowProps) {
  const [activeStep, setActiveStep] = useState<number>(0);

  const architectureNodes = [
    {
      id: "user",
      icon: Smartphone,
      title: "1. Mobile / Web App Request",
      summary: "A user opens the mobile app or submits a form.",
      detail: "The client application makes an HTTP GET/POST request over HTTPS to your backend API endpoint.",
    },
    {
      id: "gateway",
      icon: Layers,
      title: "2. API Gateway",
      summary: "Receives incoming network packets.",
      detail: "The edge gateway receives the request headers, extracting client IP addresses or Auth Tokens before forwarding.",
    },
    {
      id: "limiter",
      icon: ShieldCheck,
      title: "3. Rate Limiter Protection Layer",
      summary: "Evaluates request allowance.",
      detail: "Executes token bucket logic to check if this specific user has exceeded their request limit per minute.",
    },
    {
      id: "memory",
      icon: Database,
      title: "4. In-Memory Store (Redis)",
      summary: "Atomic token count check.",
      detail: "Executes a sub-2ms Redis key query. If tokens > 0, decrement by 1 and allow. If 0, reject immediately.",
    },
    {
      id: "response",
      icon: Cpu,
      title: "5. Response Dispatcher",
      summary: "Returns 200 OK or 429 Too Many Requests.",
      detail: "Returns requested data with HTTP 200, or returns HTTP 429 error headers telling the user when to retry.",
    },
  ];

  const currentNode = architectureNodes[activeStep];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-medium text-amber-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>STAGE 7 • ARCHITECTURE VISUALIZATION</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-50 leading-tight">
          How the system fits together
        </h2>

        <p className="text-sm text-zinc-300 font-sans leading-relaxed">
          Click each node in the architectural flow below to explore how request data moves step-by-step.
        </p>
      </div>

      {/* Interactive 5-Step Architecture Visualizer */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 max-w-4xl mx-auto space-y-6 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider">
            Stage 7: Progressive Architecture Explorer
          </span>
          <span className="text-[11px] font-mono text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded">
            Click boxes to inspect
          </span>
        </div>

        {/* 5 Node Flow Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 relative">
          {architectureNodes.map((node, idx) => {
            const Icon = node.icon;
            const isActive = activeStep === idx;
            const isPassed = activeStep > idx;
            return (
              <div
                key={node.id}
                onClick={() => setActiveStep(idx)}
                className={`rounded-xl border p-3.5 cursor-pointer transition-all flex flex-col items-center text-center relative ${
                  isActive
                    ? "border-amber-500 bg-amber-500/10 ring-2 ring-amber-500/40 shadow-lg shadow-amber-500/10 scale-105 z-10"
                    : isPassed
                    ? "border-emerald-500/40 bg-emerald-500/5 text-zinc-300"
                    : "border-zinc-800 bg-zinc-950/80 hover:border-zinc-700"
                }`}
              >
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center mb-2 font-mono text-xs font-bold ${
                  isActive
                    ? "bg-amber-500 text-zinc-950"
                    : isPassed
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "bg-zinc-800 text-zinc-400"
                }`}>
                  <Icon className="h-4 w-4" />
                </div>
                <span className={`text-[11px] font-mono font-bold uppercase tracking-tight ${
                  isActive ? "text-amber-400" : "text-zinc-300"
                }`}>
                  {node.title.split(". ")[1]}
                </span>
              </div>
            );
          })}
        </div>

        {/* Active Node Detail Card */}
        {currentNode && (
          <div className="rounded-xl border border-amber-500/30 bg-zinc-950 p-6 space-y-3 shadow-inner animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
              <span className="font-mono text-xs font-bold text-amber-400 uppercase">
                {currentNode.title}
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                Step {activeStep + 1} of {architectureNodes.length}
              </span>
            </div>

            <p className="text-sm font-semibold text-zinc-100 font-sans">
              {currentNode.summary}
            </p>

            <p className="text-xs text-zinc-300 font-sans leading-relaxed">
              {currentNode.detail}
            </p>
          </div>
        )}
      </div>

      {/* Action CTA */}
      <div className="flex flex-col items-center gap-2 max-w-xl mx-auto pt-2">
        <button
          onClick={onNext}
          className="group relative inline-flex h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-lg bg-amber-500 px-8 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-98 cursor-pointer border-none shadow-lg shadow-amber-500/20"
        >
          <span>Meet the AI Senior Coach</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <span className="font-mono text-[11px] text-zinc-500">
          Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">Enter ↵</kbd> to continue
        </span>
      </div>

    </div>
  );
}
