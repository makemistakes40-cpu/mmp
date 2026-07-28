"use client";

import React from "react";
import { ArrowRight, Sparkles, Target, Zap, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface StepWhyMakeMistakesExistsProps {
  onNext: () => void;
}

export default function StepWhyMakeMistakesExists({ onNext }: StepWhyMakeMistakesExistsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 max-w-3xl mx-auto py-8 px-4 text-center"
    >
      {/* Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-mono font-medium text-amber-400">
        <Target className="h-3.5 w-3.5" />
        <span>ACT 1 — BELIEVE</span>
      </div>

      {/* Main Title */}
      <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-50 tracking-tight leading-tight">
        Why MakeMistakes Exists
      </h2>

      {/* Core Message Card */}
      <div className="bg-zinc-900/60 border border-zinc-800 p-8 rounded-3xl text-left space-y-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <p className="text-zinc-400 font-mono text-xs uppercase tracking-wider font-bold">
          The Problem With Learning Code Today
        </p>

        <div className="space-y-4 text-base sm:text-lg text-zinc-300 font-sans leading-relaxed">
          <p>
            Most students spend years <strong className="text-amber-400 font-bold">watching tutorials</strong>, copying projects line by line, memorizing syntax, and still struggle when asked to build a real application from scratch.
          </p>
          <p>
            We created <strong className="text-zinc-50 font-bold">MakeMistakes</strong> to change that forever.
          </p>
          <p className="text-zinc-200">
            Here, you won't memorize technology stack definitions. You'll build products, make mistakes, debug production failures, and improve as an engineer every single day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-zinc-800/80 text-xs font-mono">
          <div className="bg-zinc-950/60 p-3 rounded-xl border border-zinc-800 flex items-center gap-2 text-zinc-300">
            <Zap className="h-4 w-4 text-amber-400 shrink-0" />
            <span>Zero Tutorial Hell</span>
          </div>
          <div className="bg-zinc-950/60 p-3 rounded-xl border border-zinc-800 flex items-center gap-2 text-zinc-300">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Real Software Products</span>
          </div>
          <div className="bg-zinc-950/60 p-3 rounded-xl border border-zinc-800 flex items-center gap-2 text-zinc-300">
            <Sparkles className="h-4 w-4 text-amber-400 shrink-0" />
            <span>Senior AI Mentorship</span>
          </div>
        </div>
      </div>

      {/* Primary Action Button */}
      <div className="pt-2">
        <button
          onClick={onNext}
          className="group inline-flex h-13 items-center justify-center gap-3 rounded-2xl bg-amber-500 hover:bg-amber-400 px-8 text-sm font-bold text-zinc-950 transition-all cursor-pointer shadow-lg shadow-amber-500/20 border-none font-sans"
        >
          <span>Continue</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
