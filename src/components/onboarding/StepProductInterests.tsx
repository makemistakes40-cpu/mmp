"use client";

import React, { useState } from "react";
import { Sparkles, Check, ArrowRight, Bot, Tv, Music, Camera, MessageSquare, Utensils, HeartPulse, DollarSign, Plane, ShoppingBag, BookOpen, Terminal, CheckSquare, Video } from "lucide-react";
import { motion } from "framer-motion";
import { StepProductInterestsProps } from "./types";

export default function StepProductInterests({ selectedInterests, onNext }: StepProductInterestsProps) {
  const [selected, setSelected] = useState<string[]>(
    selectedInterests && selectedInterests.length > 0
      ? selectedInterests
      : ["AI SaaS", "Developer Tools", "Productivity"]
  );

  const categories = [
    { id: "AI SaaS", label: "AI SaaS", icon: Bot, color: "text-amber-400" },
    { id: "Netflix", label: "Media & Streaming (Netflix)", icon: Tv, color: "text-red-400" },
    { id: "Spotify", label: "Audio Apps (Spotify)", icon: Music, color: "text-emerald-400" },
    { id: "Instagram", label: "Social Media (Instagram)", icon: Camera, color: "text-pink-400" },
    { id: "WhatsApp", label: "Messaging (WhatsApp)", icon: MessageSquare, color: "text-green-400" },
    { id: "Food Delivery", label: "Food Delivery", icon: Utensils, color: "text-orange-400" },
    { id: "Healthcare", label: "Healthcare Tech", icon: HeartPulse, color: "text-[#00E5FF]" },
    { id: "FinTech", label: "FinTech & Payments", icon: DollarSign, color: "text-emerald-400" },
    { id: "Travel", label: "Travel & Booking", icon: Plane, color: "text-blue-400" },
    { id: "Marketplace", label: "E-Commerce Marketplace", icon: ShoppingBag, color: "text-purple-400" },
    { id: "Education", label: "EdTech Platforms", icon: BookOpen, color: "text-amber-300" },
    { id: "Developer Tools", label: "Developer Tools", icon: Terminal, color: "text-teal-400" },
    { id: "Productivity", label: "Productivity & Workspace", icon: CheckSquare, color: "text-indigo-400" },
    { id: "Creator Platform", label: "Creator Economy", icon: Video, color: "text-rose-400" },
  ];

  const toggleCategory = (id: string) => {
    if (selected.includes(id)) {
      if (selected.length > 1) {
        setSelected(selected.filter((item) => item !== id));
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
      className="space-y-8 max-w-4xl mx-auto py-4 px-4"
    >
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="font-mono text-xs font-semibold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          ACT 2 — DISCOVER
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-50 tracking-tight">
          Which products excite you?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 font-sans max-w-xl mx-auto bg-zinc-900/60 border border-zinc-800 p-3 rounded-xl italic">
          "Used ONLY to personalize examples in your missions. Your engineering foundation remains identical."
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selected.includes(cat.id);

          return (
            <motion.div
              key={cat.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleCategory(cat.id)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                isSelected
                  ? "bg-zinc-900 border-amber-500/80 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/40"
                  : "bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700 hover:bg-zinc-900/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`h-9 w-9 rounded-xl border flex items-center justify-center ${
                    isSelected ? "bg-amber-500/10 border-amber-500/30 text-amber-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isSelected ? "text-amber-400" : cat.color}`} />
                </div>
                {isSelected && <Check className="h-4 w-4 text-amber-400 font-bold" />}
              </div>

              <span className="font-display text-xs font-bold text-zinc-100 leading-snug">
                {cat.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-900">
        <span className="font-mono text-xs text-zinc-500">
          Selected: <strong className="text-amber-400">{selected.join(", ")}</strong>
        </span>
        <button
          onClick={() => onNext(selected)}
          className="w-full sm:w-auto group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-8 text-sm font-bold text-zinc-950 transition-all cursor-pointer border-none font-sans"
        >
          <span>Continue to Act 3</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
