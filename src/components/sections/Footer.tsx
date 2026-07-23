"use client";

import React from "react";
import { Cpu } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-zinc-950/40 py-12 select-none">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Logo & Status */}
          <div className="col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md border border-amber-500 bg-amber-500/10 font-bold text-amber-500 text-xs tracking-tighter">
                MM
              </div>
              <span className="font-semibold text-sm text-zinc-50 tracking-tight font-display">
                MakeMistakes
              </span>
            </div>
            <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">
              Verifiable proof of engineering capability for self-taught builders and system developers.
            </p>
            {/* System Status Indicators */}
            <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900/60 border border-zinc-800/40 px-3 py-1 self-start">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-zinc-400">Sandbox System Status: ONLINE</span>
            </div>
          </div>

          {/* Links column 1 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">
              Workspace
            </span>
            <span className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer">
              Active Specs
            </span>
            <span className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer">
              Socratic Coach
            </span>
            <span className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer">
              Plagiarism Shield
            </span>
          </div>

          {/* Links column 2 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">
              Recruiters
            </span>
            <span className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer">
              Candidate Pipelines
            </span>
            <span className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer">
              SLA Simulations
            </span>
            <span className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer">
              Enterprise Search
            </span>
          </div>

          {/* Links column 3 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest font-mono">
              Legal
            </span>
            <span className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer">
              Terms of Challenge
            </span>
            <span className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer">
              Security Disclosures
            </span>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p suppressHydrationWarning>© {new Date().getFullYear()} MakeMistakes. All specs and logs simulated.</p>
          <p className="flex items-center gap-1">
            <Cpu className="h-3.5 w-3.5" />
            <span>Built by Gemini 3.5 & Antigravity</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
