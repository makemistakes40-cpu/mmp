"use client";

import React from "react";
import {
  Play,
  ArrowRight,
  Clock,
  CheckCircle2,
  Sparkles,
  Target,
  FileCode2,
  Calendar,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";

interface SprintOverviewSectionProps {
  sprintNumber?: number;
  sprintTitle?: string;
  progressPercent?: number;
  currentTaskTitle?: string;
  estimatedTime?: string;
  deadline?: string;
  onResume: () => void;
}

export default function SprintOverviewSection({
  sprintNumber = 2,
  sprintTitle = "Solution Design & Architecture",
  progressPercent = 25,
  currentTaskTitle = "Design System Architecture",
  estimatedTime = "45 Minutes Remaining",
  deadline = "Today",
  onResume,
}: SprintOverviewSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-4xl mx-auto py-4 font-sans text-left"
    >
      {/* Hero Overview Card */}
      <div className="rounded-3xl border border-amber-500/30 bg-zinc-900/80 p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Sprint {sprintNumber} Landing
            </span>
            <span className="text-zinc-400">Status: <strong className="text-emerald-400">In Progress</strong></span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 font-bold">
            <Clock className="h-3.5 w-3.5" />
            <span>{estimatedTime}</span>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
            Sprint {sprintNumber}: {sprintTitle}
          </h1>
          <p className="text-sm text-zinc-300 font-sans leading-relaxed">
            Transform validated customer problems into robust system architectures, API endpoints, and database schemas.
          </p>
        </div>

        {/* Sprint Overview Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs pt-2">
          <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase block">Progress</span>
            <span className="text-base font-bold text-amber-400">{progressPercent}%</span>
          </div>

          <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase block">Current Task</span>
            <span className="text-xs font-bold text-zinc-100 truncate block">{currentTaskTitle}</span>
          </div>

          <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase block">Estimated Time</span>
            <span className="text-xs font-bold text-emerald-400 block">{estimatedTime}</span>
          </div>

          <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase block">Deadline</span>
            <span className="text-xs font-bold text-zinc-200 block">{deadline}</span>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-800/80">
          <div className="text-xs font-mono text-zinc-400">
            <span>Next Task: <strong className="text-zinc-100">Task 2 • {currentTaskTitle}</strong></span>
          </div>

          <button
            onClick={onResume}
            className="group relative inline-flex h-13 w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-amber-500 hover:bg-amber-400 px-8 text-sm font-bold text-zinc-950 transition-all cursor-pointer shadow-xl shadow-amber-500/20 border-none font-sans"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Resume Sprint</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
