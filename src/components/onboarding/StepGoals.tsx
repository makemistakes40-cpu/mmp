"use client";

import React, { useState } from "react";
import { Target, Check, ArrowRight, Briefcase, Cpu, Rocket, Sparkles, FolderCode, Users, Globe, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import { StepGoalsProps } from "./types";

export default function StepGoals({ selectedGoals, onNext }: StepGoalsProps) {
  const [selected, setSelected] = useState<string[]>(
    selectedGoals && selectedGoals.length > 0
      ? selectedGoals
      : ["Get My First Job", "Build Products Used By Thousands"]
  );

  const goalOptions = [
    { id: "Get My First Job", label: "Get My First Job", icon: Briefcase, color: "text-amber-400" },
    { id: "Become Full Stack Engineer", label: "Become Full Stack Engineer", icon: Cpu, color: "text-blue-400" },
    { id: "Build My Startup", label: "Build My Startup", icon: Rocket, color: "text-purple-400" },
    { id: "Become AI Engineer", label: "Become AI Engineer", icon: Sparkles, color: "text-emerald-400" },
    { id: "Launch My First SaaS", label: "Launch My First SaaS", icon: Globe, color: "text-rose-400" },
    { id: "Improve My Portfolio", label: "Improve My Portfolio", icon: FolderCode, color: "text-teal-400" },
    { id: "Become Technical Founder", label: "Become Technical Founder", icon: Terminal, color: "text-amber-300" },
    { id: "Build Products Used By Thousands", label: "Build Products Used By Thousands", icon: Users, color: "text-indigo-400" },
  ];

  const toggleGoal = (id: string) => {
    if (selected.includes(id)) {
      if (selected.length > 1) {
        setSelected(selected.filter((g) => g !== id));
      }
    } else {
      setSelected([...selected, id]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 max-w-3xl mx-auto py-4 px-4"
    >
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="font-mono text-xs font-semibold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          ACT 2 — DISCOVER
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-50 tracking-tight">
          What brought you here today?
        </h2>
        <p className="text-sm text-zinc-300 font-sans max-w-lg mx-auto bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl italic">
          "What are you aiming to build or achieve?"
        </p>
      </div>

      {/* Multi-select Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {goalOptions.map((goal) => {
          const Icon = goal.icon;
          const isSelected = selected.includes(goal.id);

          return (
            <motion.div
              key={goal.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => toggleGoal(goal.id)}
              className={`relative rounded-2xl p-4.5 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                isSelected
                  ? "bg-zinc-900 border-amber-500/80 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/40"
                  : "bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${
                    isSelected
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                      : "bg-zinc-900 border-zinc-800 text-zinc-400"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isSelected ? "text-amber-400" : goal.color}`} />
                </div>
                <span className="font-display text-sm font-bold text-zinc-100">{goal.label}</span>
              </div>

              <div
                className={`h-5 w-5 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                  isSelected
                    ? "bg-amber-500 border-amber-400 text-zinc-950"
                    : "border-zinc-800 bg-zinc-900 text-transparent"
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[3]" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Selection Status & Footer CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-900">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span>
            <strong className="text-amber-400">{selected.length}</strong> goal{selected.length > 1 ? "s" : ""} selected
          </span>
        </div>

        <button
          onClick={() => onNext(selected)}
          className="w-full sm:w-auto group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-8 text-sm font-bold text-zinc-950 transition-all cursor-pointer border-none"
        >
          <span>Continue</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
