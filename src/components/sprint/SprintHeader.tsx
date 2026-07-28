"use client";

import React from "react";
import Link from "next/link";
import {
  Play,
  Search,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Command,
  Flame,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";

interface SprintHeaderProps {
  sprintNumber?: number;
  sprintTitle?: string;
  activeSection: string;
  progressPercent: number;
  onResume: () => void;
  onOpenSearch?: () => void;
}

export default function SprintHeader({
  sprintNumber = 2,
  sprintTitle = "Solution Design & Architecture",
  activeSection,
  progressPercent,
  onResume,
  onOpenSearch,
}: SprintHeaderProps) {
  return (
    <header className="h-16 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between shrink-0 sticky top-0 z-40">
      {/* Left: Brand & Sprint Selector */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="flex items-center gap-2.5 no-underline group">
          <div className="h-7 w-7 rounded-lg bg-amber-500 flex items-center justify-center text-zinc-950 font-black text-xs font-mono shadow-sm shadow-amber-500/20 group-hover:scale-105 transition-transform">
            MM
          </div>
          <span className="font-display text-sm font-bold text-zinc-100 tracking-tight hidden sm:inline">
            MakeMistakes
          </span>
        </Link>

        <div className="h-4 w-px bg-zinc-800 hidden sm:block" />

        {/* Sprint Selector Dropdown Badge */}
        <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800/80 px-3 py-1.5 rounded-xl text-xs font-mono">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-zinc-400">Sprint {sprintNumber}:</span>
          <span className="font-bold text-zinc-100 truncate max-w-[180px] sm:max-w-[240px]">
            {sprintTitle}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-zinc-500" />
        </div>
      </div>

      {/* Center: Search Trigger (Cmd+K) */}
      <div className="hidden md:flex items-center">
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-3 bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/80 px-3.5 py-1.5 rounded-xl text-xs font-mono text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer w-64 justify-between"
        >
          <div className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-zinc-500" />
            <span>Search workspace &amp; docs...</span>
          </div>
          <kbd className="bg-zinc-950 border border-zinc-800 text-[10px] px-1.5 py-0.5 rounded font-mono text-zinc-500 flex items-center gap-0.5">
            <Command className="h-2.5 w-2.5" /> K
          </kbd>
        </button>
      </div>

      {/* Right: Progress & Resume Sprint CTA */}
      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-3 bg-zinc-900/50 border border-zinc-800/60 px-3 py-1.5 rounded-xl text-xs font-mono">
          <span className="text-zinc-400">Progress:</span>
          <div className="w-16 h-1.5 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="font-bold text-amber-400">{progressPercent}%</span>
        </div>

        {/* Primary Resume Sprint Button */}
        <button
          onClick={onResume}
          className="group relative inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 text-xs font-bold text-zinc-950 font-sans transition-all cursor-pointer shadow-md shadow-amber-500/15 border-none"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Resume Sprint</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </header>
  );
}
