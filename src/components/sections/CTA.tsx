"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="relative bg-zinc-950 py-24 border-b border-zinc-900 overflow-hidden">
      {/* Background Radial Ambient Glow */}
      <div className="absolute left-1/2 top-1/2 h-[350px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.02] blur-[100px]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        {/* Title */}
        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-zinc-50 sm:text-5xl font-display mb-6">
          Ready to build something worth showing?
        </h2>
        <p className="mx-auto max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed mb-10 font-sans">
          Start your first startup challenge today and graduate with a portfolio built through execution—not certificates.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col items-center gap-4">
          <Link
            href="/auth"
            className="group flex h-11 items-center justify-center gap-2 rounded bg-zinc-100 px-8 text-xs font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-95 no-underline"
          >
            <span>Start Building Free</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-2 text-[11px] text-zinc-550 font-mono">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>No Credit Card</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>Instant Local Workspace Setup</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
