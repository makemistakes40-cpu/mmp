"use client";

import React from "react";
import { Trophy, Sparkles, ShieldCheck, ArrowRight, Bot, Flame } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CelebrationModalProps } from "./types";

export default function CelebrationModal({
  isOpen,
  onContinue,
  promotionRank = "Associate Product Engineer",
  reputationEarned = 150,
  streakCount = 1,
}: CelebrationModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xl bg-zinc-900 border border-emerald-500/40 p-8 rounded-3xl text-center space-y-6 shadow-2xl relative overflow-hidden"
        >
          {/* Backdrop Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Trophy Icon */}
          <div className="relative h-20 w-20 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl animate-pulse" />
            <div className="h-16 w-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-xl relative z-10">
              <Trophy className="h-8 w-8 animate-bounce text-emerald-400" />
            </div>
          </div>

          {/* Title & Celebration Header */}
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              🎉 SPRINT 1 COMPLETED
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
              Congratulations!
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 font-sans">
              You've successfully completed Sprint 1: Problem Discovery.
            </p>
          </div>

          {/* Promotion & Metrics Grid */}
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-left">
            <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1">
              <span className="font-mono text-[9px] text-zinc-500 uppercase block">Promotion Earned</span>
              <span className="font-display text-xs font-bold text-amber-400 leading-tight block">
                {promotionRank}
              </span>
            </div>

            <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1">
              <span className="font-mono text-[9px] text-zinc-500 uppercase block">Reputation</span>
              <span className="font-mono text-base font-bold text-emerald-400 block">
                +{reputationEarned}
              </span>
            </div>

            <div className="bg-zinc-950 p-3.5 rounded-2xl border border-zinc-800 space-y-1">
              <span className="font-mono text-[9px] text-zinc-500 uppercase block">Sprint Streak</span>
              <span className="font-mono text-base font-bold text-amber-400 flex items-center gap-1">
                <Flame className="h-4 w-4 fill-amber-500/20 text-amber-500" /> {streakCount} Day
              </span>
            </div>
          </div>

          {/* NOVA REVEAL CARD (Perfect Moment Introduction) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-zinc-950/90 border border-amber-500/40 p-5 rounded-2xl text-left space-y-3 relative overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="h-9 w-9 rounded-xl bg-amber-500/10 border border-amber-500/40 flex items-center justify-center font-mono font-bold text-amber-400 text-sm">
                    Nova
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-zinc-950 animate-pulse" />
                </div>
                <div>
                  <span className="font-display text-xs font-bold text-zinc-100 block">
                    Engineering Mentor Connected
                  </span>
                  <span className="font-mono text-[10px] text-emerald-400 block">🟢 ONLINE</span>
                </div>
              </div>
              <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">
                NEW MESSAGE
              </span>
            </div>

            <p className="text-xs font-sans text-amber-200 leading-relaxed italic">
              "Hi, I'm Nova. I'll be your Senior Product Engineering Mentor. I won't build products for you. I'll challenge your thinking, review your work, and help you become a better engineer. Tomorrow we'll begin Sprint 2 together. Welcome to the team."
            </p>
          </motion.div>

          {/* Primary CTA */}
          <div className="pt-2">
            <button
              onClick={onContinue}
              className="w-full group inline-flex h-13 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-zinc-950 font-bold text-sm font-sans transition-all cursor-pointer shadow-xl shadow-amber-500/20 border-none"
            >
              <span>Enter BuildOS</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
