"use client";

import React, { useState } from "react";
import { ArrowRight, Sparkles, CheckCircle2, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

interface StepFirstProductChallengeProps {
  onNext: () => void;
}

export default function StepFirstProductChallenge({ onNext }: StepFirstProductChallengeProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [customText, setCustomText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const options = [
    {
      id: 1,
      title: "Lack of Motivation & Discipline",
      feedback: "Excellent observation. You recognized that without real deadlines, accountability, and purpose, motivation fades quickly.",
    },
    {
      id: 2,
      title: "Flawed Learning Methods (Passive Watching)",
      feedback: "Spot on! Passive watching builds a false sense of security, but true understanding only comes when you get your hands dirty writing code.",
    },
    {
      id: 3,
      title: "Fear of Making Mistakes & Getting Stuck",
      feedback: "Deep insight. Many students fear breaking things or making errors. At MakeMistakes, making errors and debugging them is how we grow.",
    },
    {
      id: 4,
      title: "Lack of Guidance & Real Feedback",
      feedback: "Great engineering insight. Without code reviews and feedback, it's tough to know if you're building production-ready code.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOption !== null || customText.trim().length > 0) {
      setSubmitted(true);
    }
  };

  const currentFeedback =
    selectedOption !== null
      ? options.find((o) => o.id === selectedOption)?.feedback
      : "Interesting perspective! You identified a crucial factor in how builders develop their engineering mindset.";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 max-w-3xl mx-auto py-8 px-4 text-center"
    >
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-mono font-medium text-amber-400">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>Product Thinking Challenge</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
          Let's See How You Think
        </h2>
      </div>

      {/* Challenge Card */}
      <div className="bg-zinc-900/60 border border-zinc-800 p-6 sm:p-8 rounded-3xl text-left space-y-6 shadow-2xl backdrop-blur-xl">
        <div className="space-y-2 border-b border-zinc-800 pb-4">
          <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
            Challenge Question
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-100 leading-snug">
            "Thousands of students finish coding tutorials but never build products people actually use. Why do you think that happens?"
          </h3>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              {options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedOption(opt.id)}
                  className={`w-full p-4 rounded-2xl border text-left font-sans text-sm transition-all cursor-pointer flex items-center justify-between ${
                    selectedOption === opt.id
                      ? "bg-amber-500/10 border-amber-500 text-amber-300 font-semibold ring-1 ring-amber-500/40"
                      : "bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900/80"
                  }`}
                >
                  <span>{opt.title}</span>
                  {selectedOption === opt.id && <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />}
                </button>
              ))}
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-xs font-mono text-zinc-400 block">
                Or share your reasoning in your own words:
              </label>
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Type your thoughts here..."
                rows={2}
                className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-100 font-sans focus:outline-none focus:border-amber-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={selectedOption === null && customText.trim().length === 0}
              className="w-full h-12 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold text-xs font-mono rounded-xl transition-all cursor-pointer border-none shadow-md shadow-amber-500/20"
            >
              Submit Reflection →
            </button>
          </form>
        ) : (
          /* Live Reflection Analysis */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-950 p-6 rounded-2xl border border-amber-500/30 space-y-4"
          >
            <div className="flex items-center gap-3 border-b border-zinc-800 pb-3">
              <div className="h-9 w-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-mono font-bold text-amber-400 text-sm">
                MM
              </div>
              <div>
                <span className="font-display text-sm font-bold text-zinc-100">MakeMistakes Platform Insight</span>
                <span className="text-[10px] font-mono text-emerald-400 block font-bold">Product Builder Perspective</span>
              </div>
            </div>

            <p className="text-sm font-sans text-amber-200 leading-relaxed italic">
              "{currentFeedback}"
            </p>

            <div className="pt-2 border-t border-zinc-800/80 text-xs font-mono text-zinc-400 flex items-center justify-between">
              <span>Product Engineering Mindset: <strong className="text-emerald-400">Validated ✓</strong></span>
              <button
                onClick={onNext}
                className="h-10 px-6 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs rounded-xl transition-all cursor-pointer border-none flex items-center gap-2 font-sans"
              >
                <span>Continue to Personalization</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
