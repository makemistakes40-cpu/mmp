"use client";

import React from "react";
import { ArrowRight, Target, Code2, Users, LayoutDashboard, Cpu } from "lucide-react";
import { motion } from "framer-motion";

interface StepMeetYourTeamProps {
  onNext: () => void;
}

export default function StepMeetYourTeam({ onNext }: StepMeetYourTeamProps) {
  const teamElements = [
    {
      title: "Product Challenges",
      desc: "Teaches you product thinking, user validation, and feature prioritization.",
      icon: Target,
      color: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    },
    {
      title: "Engineering Missions & Sprints",
      desc: "Hands-on development solving real bugs, writing production code, and shipping features.",
      icon: Code2,
      color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    },
    {
      title: "Builder Network",
      desc: "Collaborate, share code reviews, and build alongside fellow product engineers.",
      icon: Users,
      color: "text-blue-400 border-blue-500/30 bg-blue-500/10",
    },
    {
      title: "BuildOS Workspace",
      desc: "Your permanent engineering operating system and portfolio workspace.",
      icon: LayoutDashboard,
      color: "text-purple-400 border-purple-500/30 bg-purple-500/10",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 max-w-4xl mx-auto py-8 px-4 text-center"
    >
      <div className="space-y-3">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
          Your Engineering Ecosystem
        </h2>
        <p className="text-sm sm:text-base text-zinc-300 font-sans max-w-xl mx-auto">
          Here is the platform tooling supporting your product engineering journey.
        </p>
      </div>

      {/* Grid of Team Components */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
        {teamElements.map((el, idx) => {
          const Icon = el.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx, duration: 0.4 }}
              className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl space-y-3 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-xl border flex items-center justify-center ${el.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-zinc-100">{el.title}</h3>
              </div>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">{el.desc}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="pt-4">
        <button
          onClick={onNext}
          className="group inline-flex h-13 items-center justify-center gap-3 rounded-2xl bg-amber-500 hover:bg-amber-400 px-8 text-sm font-bold text-zinc-950 transition-all cursor-pointer shadow-lg shadow-amber-500/20 border-none font-sans"
        >
          <span>Continue to Product Challenge</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
