"use client";

import React from "react";
import {
  ArrowRight,
  Sparkles,
  Wrench,
  Bot,
  Target,
  TrendingUp,
  Trophy,
  CheckCircle2,
  Terminal,
  Zap,
  Rocket,
  RefreshCw,
  BookOpen,
} from "lucide-react";
import { motion } from "framer-motion";

interface StepWelcomeProps {
  onNext: () => void;
}

export default function StepWelcome({ onNext }: StepWelcomeProps) {
  const journeySteps = [
    { label: "Learn", icon: BookOpen, color: "text-amber-400" },
    { label: "Build", icon: Terminal, color: "text-blue-400" },
    { label: "Feedback", icon: Bot, color: "text-purple-400" },
    { label: "Improve", icon: RefreshCw, color: "text-emerald-400" },
    { label: "Launch", icon: Rocket, color: "text-amber-400" },
  ];

  const valuePoints = [
    {
      title: "Real Production Sandbox",
      desc: "Solve actual engineering challenges, not artificial multiple-choice quizzes.",
      icon: Terminal,
      iconBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    {
      title: "Instant AI Mentorship",
      desc: "Receive real-time architectural feedback as you inspect, write, and refine code.",
      icon: Bot,
      iconBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    {
      title: "Portfolio Proof of Work",
      desc: "Graduate with production-ready projects and verifiable recruiter proof of skill.",
      icon: Trophy,
      iconBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-10 max-w-4xl mx-auto py-2"
    >
      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-medium text-amber-400 shadow-sm shadow-amber-500/10">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>WELCOME TO MAKEMISTAKES</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-50 leading-[1.1]">
          Learn by Building. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
            Grow by Making Mistakes.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 font-sans leading-relaxed">
          An AI-powered learning environment where practice replaces theory.
          You don't just watch videos—you solve real product challenges with live feedback.
        </p>
      </div>

      {/* Hero Feature Block: Single Showcase Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="relative rounded-2xl border border-amber-500/25 bg-gradient-to-b from-zinc-900/90 via-zinc-950/80 to-zinc-950 p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-amber-500/5 overflow-hidden"
      >
        {/* Subtle Ambient Glow Effect */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Column: Core Value Callout */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-400 font-semibold uppercase tracking-wider">
              <Zap className="h-4 w-4" />
              <span>Interactive Learning Core</span>
            </div>

            <h2 className="font-display text-2xl font-bold text-zinc-100 leading-snug">
              The AI Feedback Loop Built for Engineers
            </h2>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
              Mistakes are not failures—they are signals. MakeMistakes guides you to analyze system behavior, diagnose bugs, and iterate under real conditions.
            </p>

            <div className="pt-2 space-y-2">
              <div className="flex items-center gap-2.5 text-xs text-zinc-300 font-sans">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Zero pre-recorded video lectures</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-300 font-sans">
                <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                <span>24/7 AI mentor attached to your code</span>
              </div>
            </div>
          </div>

          {/* Right Column: Mini Interactive Sandbox Mock */}
          <div className="lg:col-span-7 rounded-xl border border-zinc-800 bg-zinc-950/90 p-4 font-mono text-xs shadow-inner space-y-3">
            {/* Mock Editor Header */}
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5 text-[11px] text-zinc-500">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-zinc-400">rate_limiter.ts</span>
              </div>
              <span className="text-amber-400 font-semibold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                LIVE SANDBOX
              </span>
            </div>

            {/* Code Snippet */}
            <div className="text-zinc-300 space-y-1 leading-relaxed text-[11px] sm:text-xs overflow-x-auto">
              <p><span className="text-purple-400">function</span> <span className="text-blue-400">handleApiRequest</span>(req) &#123;</p>
              <p className="pl-4 text-zinc-500">// AI Mentor detected potential burst traffic bug</p>
              <p className="pl-4"><span className="text-purple-400">if</span> (req.rate &gt; maxLimit) &#123;</p>
              <p className="pl-8 text-amber-300 bg-amber-500/10 border-l-2 border-amber-400 pl-2 py-0.5 my-1 rounded-r">
                <span className="text-rose-400">return</span> response.status(<span className="text-amber-400">429</span>).json(&#123; error: <span className="text-emerald-300">"Too Many Requests"</span> &#125;);
              </p>
              <p className="pl-4">&#125;</p>
              <p>&#125;</p>
            </div>

            {/* AI Feedback Callout Card inside Showcase */}
            <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 p-3 text-[11px] text-blue-200 flex items-start gap-2.5">
              <Bot className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-bold text-blue-300 font-mono">AI Mentor Feedback:</span>
                <p className="font-sans leading-relaxed text-zinc-300">
                  "Spot on! Returning status 429 protects the database cluster from cascading failures during traffic spikes."
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Visual Journey Flow Component: Learn → Build → Feedback → Improve → Launch */}
      <div className="space-y-3 pt-2">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold text-zinc-400 uppercase tracking-widest">
            The MakeMistakes Student Journey
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-4 sm:p-6 backdrop-blur-sm">
          {journeySteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <React.Fragment key={step.label}>
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl border border-zinc-800 bg-zinc-950 flex items-center justify-center shadow-sm">
                    <Icon className={`h-4.5 w-4.5 ${step.color}`} />
                  </div>
                  <span className="font-display text-sm font-bold text-zinc-200">
                    {step.label}
                  </span>
                </div>

                {idx < journeySteps.length - 1 && (
                  <div className="hidden sm:flex items-center text-zinc-700 font-mono text-xs px-1">
                    <ArrowRight className="h-3.5 w-3.5 text-zinc-600" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Supporting Feature List: Borderless & Typography-First */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {valuePoints.map((pt, idx) => {
          const Icon = pt.icon;
          return (
            <div key={idx} className="space-y-2.5">
              <div className={`h-9 w-9 rounded-lg border flex items-center justify-center ${pt.iconBg}`}>
                <Icon className="h-4.5 w-4.5" />
              </div>
              <h3 className="font-display text-base font-bold text-zinc-100">
                {pt.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                {pt.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Action CTA */}
      <div className="flex flex-col items-center gap-3 pt-4">
        <button
          onClick={onNext}
          className="group relative inline-flex h-13 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-9 text-sm font-bold text-zinc-950 transition-all hover:from-amber-400 hover:to-amber-300 active:scale-98 cursor-pointer shadow-xl shadow-amber-500/20 border-none"
        >
          <span>Start My Journey</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <span className="font-mono text-xs text-zinc-500">
          Takes under 3 minutes to set up
        </span>
      </div>
    </motion.div>
  );
}
