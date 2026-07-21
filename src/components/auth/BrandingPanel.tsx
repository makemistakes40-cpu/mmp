"use client";

import React from "react";
import Link from "next/link";
import { Check, ShieldCheck, Terminal, Cpu, Activity } from "lucide-react";

export default function BrandingPanel() {
  const benefits = [
    "Real startup challenges",
    "Senior AI coaching",
    "Verified Proof-of-Work"
  ];

  return (
    <div className="hidden lg:flex flex-col justify-between p-10 lg:p-12 bg-zinc-950 border-r border-zinc-900 relative overflow-hidden h-full">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.03),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(39,39,42,0.4),transparent_50%)]" />

      {/* Top Header & Logo */}
      <div className="relative z-10 space-y-8">
        <Link href="/" className="inline-flex items-center gap-2.5 no-underline">
          <div className="flex h-8 w-8 items-center justify-center rounded border border-amber-500 bg-amber-500/10 font-mono font-bold text-amber-500 text-xs">
            MM
          </div>
          <span className="font-semibold text-lg text-zinc-100 tracking-tight font-display">
            MakeMistakes
          </span>
        </Link>

        <div className="space-y-4 max-w-md pt-4">
          <span className="inline-flex items-center rounded border border-amber-500/20 bg-amber-500/5 px-2.5 py-0.5 text-xs font-mono font-medium text-amber-500">
            Builder Platform
          </span>
          <h1 className="font-display text-3xl xl:text-4xl font-bold tracking-tight text-zinc-50 leading-tight">
            Build real startup products with AI coaching.
          </h1>
          <p className="text-zinc-400 font-sans text-xs sm:text-sm leading-relaxed">
            Graduate with a verified Proof-of-Work portfolio recruiters can actually evaluate—not certificates.
          </p>
        </div>

        {/* Benefits List */}
        <div className="space-y-3 pt-2">
          {benefits.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2.5">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                <Check className="h-3 w-3" />
              </div>
              <span className="text-xs font-medium text-zinc-300 font-sans">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Product Telemetry Preview Mockup */}
      <div className="relative z-10 pt-8">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-1 backdrop-blur-sm shadow-xl max-w-md">
          <div className="flex items-center justify-between px-3.5 py-2 border-b border-zinc-800/80 bg-zinc-950/40">
            <div className="flex items-center gap-2">
              <Activity className="h-3.5 w-3.5 text-emerald-500" />
              <span className="font-mono text-[10px] text-zinc-400">TELEMETRY VERIFIED</span>
            </div>
            <span className="text-[9px] font-mono text-zinc-500">ID: #MM-9021</span>
          </div>

          <div className="p-3.5 space-y-2 font-mono text-[11px] bg-zinc-950">
            <div className="flex justify-between items-center text-zinc-400">
              <span>Token Bucket Proxy</span>
              <span className="text-emerald-500 font-bold">10,400 req/s</span>
            </div>
            <div className="flex justify-between items-center text-zinc-500 text-[10px]">
              <span>P99 SLA Response:</span>
              <span className="text-zinc-300">1.2ms (Passed)</span>
            </div>
            <div className="border border-zinc-850 bg-zinc-900/60 p-2 rounded text-[10px] text-zinc-400 flex items-center justify-between mt-2 font-sans">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
                <span>Verified Raw Commits</span>
              </span>
              <span className="font-mono text-amber-500">AUTHENTIC</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Branding Statement */}
      <div className="relative z-10 pt-6 border-t border-zinc-900/80 text-[11px] text-zinc-550 font-sans flex justify-between items-center">
        <span>© MakeMistakes</span>
        <span>Evidence Over Credentials</span>
      </div>
    </div>
  );
}
