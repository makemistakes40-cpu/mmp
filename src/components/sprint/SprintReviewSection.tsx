"use client";

import React, { useState } from "react";
import { Award, CheckCircle2, AlertCircle, Lightbulb, GitPullRequest, ArrowRight, ShieldCheck, ThumbsUp, XCircle } from "lucide-react";
import { motion } from "framer-motion";

interface SprintReviewSectionProps {
  hasSubmitted?: boolean;
  onProceedToShip?: () => void;
}

export default function SprintReviewSection({
  hasSubmitted = true,
  onProceedToShip,
}: SprintReviewSectionProps) {
  const [prApproved, setPrApproved] = useState(false);

  const reviewData = {
    prNumber: "#002",
    title: "PR #002: System Topology & Database Schema Implementation",
    author: "Sai (Associate Product Engineer)",
    overallScore: 8.6,
    maxScore: 10,
    strengths: [
      "Good separation of modules between Client UI, API routes, and database layer",
      "Clear API RESTful structure for submission processing",
      "Valid atomic token bucket rationale for Redis rate limiting",
    ],
    issues: [
      "Authentication flow needs explicit JWT token expiration verification",
      "Database schema normalization can be enhanced for sprint_submissions foreign keys",
    ],
    suggestions: [
      "Reduce duplicate status endpoints across /api/user and /api/sprints",
      "Improve naming consistency in database migration constraints",
    ],
  };

  if (!hasSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-6 max-w-3xl mx-auto py-8 text-center font-sans"
      >
        <div className="bg-zinc-900/60 border border-zinc-800 p-8 rounded-3xl space-y-4">
          <div className="h-12 w-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto font-mono font-bold">
            PR
          </div>
          <h2 className="font-display text-2xl font-bold text-zinc-100">Review Pending</h2>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            Complete your task in the Build workspace and submit it to generate your Pull Request Code Review.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-4xl mx-auto py-4 font-sans text-left"
    >
      {/* PR Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
              <GitPullRequest className="h-3.5 w-3.5" />
              {reviewData.prNumber} • Open
            </span>
            <span className="text-zinc-400">Author: <strong className="text-zinc-200">{reviewData.author}</strong></span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-zinc-100 mt-1">
            {reviewData.title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-2xl text-center">
            <span className="text-[10px] font-mono text-zinc-500 uppercase block">Engineering Score</span>
            <span className="font-mono text-lg font-bold text-amber-400">{reviewData.overallScore} / 10</span>
          </div>
        </div>
      </div>

      {/* PR Feedback Card */}
      <div className="bg-zinc-900/80 border border-zinc-800 p-6 rounded-3xl space-y-6 shadow-xl">
        {/* Strengths */}
        <div className="space-y-2">
          <span className="font-mono text-xs font-bold text-emerald-400 flex items-center gap-1.5 uppercase">
            <CheckCircle2 className="h-4 w-4" /> STRENGTHS
          </span>
          <ul className="space-y-1.5 text-xs text-zinc-200">
            {reviewData.strengths.map((str, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Issues Found */}
        <div className="space-y-2 border-t border-zinc-800 pt-4">
          <span className="font-mono text-xs font-bold text-rose-400 flex items-center gap-1.5 uppercase">
            <AlertCircle className="h-4 w-4" /> ISSUES FOUND
          </span>
          <ul className="space-y-1.5 text-xs text-zinc-200">
            {reviewData.issues.map((iss, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-rose-400 font-bold">•</span>
                <span>{iss}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Suggestions */}
        <div className="space-y-2 border-t border-zinc-800 pt-4">
          <span className="font-mono text-xs font-bold text-blue-400 flex items-center gap-1.5 uppercase">
            <Lightbulb className="h-4 w-4" /> SUGGESTIONS
          </span>
          <ul className="space-y-1.5 text-xs text-zinc-200">
            {reviewData.suggestions.map((sug, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">→</span>
                <span>{sug}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions Bar */}
        <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
          <span className="font-mono text-xs text-emerald-400 flex items-center gap-1 font-bold">
            <ShieldCheck className="h-4 w-4" /> Senior Review Status: Verified
          </span>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onProceedToShip && onProceedToShip()}
              className="h-12 px-6 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs font-sans rounded-xl transition-all cursor-pointer border-none flex items-center gap-2"
            >
              <span>Approve PR &amp; Proceed to Ship →</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
