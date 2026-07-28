"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Lock, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

interface StepEngineeringRoadmapMonthsProps {
  onNext: () => void;
}

export default function StepEngineeringRoadmapMonths({ onNext }: StepEngineeringRoadmapMonthsProps) {
  const sprintStages = [
    {
      sprint: "Sprint 1",
      title: "Problem Discovery",
      desc: "Understand users, validate pain points, define target personas, and frame problem statements.",
      skills: ["User Interviews", "Assumption Mapping", "PRD Framing", "Problem Validation"],
      promotion: "Founding Engineer Candidate → Associate Product Engineer",
      status: "current",
    },
    {
      sprint: "Sprint 2",
      title: "Solution Design",
      desc: "Design system architecture, wireframe user flows, schema modeling, and API endpoints.",
      skills: ["System Architecture", "API Design", "PostgreSQL Schemas", "Wireframing"],
      promotion: "Associate Product Engineer",
      status: "locked",
    },
    {
      sprint: "Sprint 3",
      title: "Build MVP",
      desc: "Develop full-stack authentication, database integration, serverless APIs, and core features.",
      skills: ["Next.js App Router", "Node.js", "Redis Caching", "Tailwind CSS"],
      promotion: "Product Engineer",
      status: "locked",
    },
    {
      sprint: "Sprint 4",
      title: "User Testing & Feedback",
      desc: "Instrument event analytics, handle bug reports, refine UI micro-interactions, and optimize latency.",
      skills: ["Analytics Ingestion", "Error Tracking", "Performance Tuning", "UI Polish"],
      promotion: "Senior Product Engineer",
      status: "locked",
    },
    {
      sprint: "Sprint 5",
      title: "Production Ready",
      desc: "Setup CI/CD pipelines, Docker containerization, security headers, and rate limiting.",
      skills: ["Docker", "GitHub Actions", "Redis Token Buckets", "Security Auditing"],
      promotion: "Tech Lead",
      status: "locked",
    },
    {
      sprint: "Sprint 6",
      title: "Launch Product",
      desc: "Deploy live to global production infrastructure, handle traffic surges, and monitor health logs.",
      skills: ["Vercel/AWS Cloud", "Load Balancing", "Live Log Monitoring", "Incident Response"],
      promotion: "Principal Engineer",
      status: "locked",
    },
    {
      sprint: "Sprint 7",
      title: "Scale Infrastructure",
      desc: "Implement database sharding, vector embeddings, multi-agent AI assistants, and enterprise queues.",
      skills: ["Vector Search", "BullMQ Queues", "Read Replicas", "Microservices"],
      promotion: "Architect",
      status: "locked",
    },
    {
      sprint: "Sprint 8",
      title: "Growth & Enterprise",
      desc: "Build payment subscription tiers, team workspaces, multi-tenancy, and public APIs.",
      skills: ["Stripe Subscriptions", "Multi-Tenancy", "Developer SDKs", "Product Growth"],
      promotion: "Founding Engineer",
      status: "locked",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 max-w-4xl mx-auto py-6 px-4 text-center"
    >
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-mono font-medium text-amber-400">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>ACT 3 — PREPARE • Sprint Progression</span>
        </div>

        <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-50 tracking-tight">
          Your Product Engineering Sprint Roadmap
        </h2>
        <p className="text-sm text-zinc-400 font-sans max-w-xl mx-auto">
          Career progression inside MakeMistakes. Each sprint builds upon the previous one.
        </p>
      </div>

      {/* Stages Timeline Grid */}
      <div className="space-y-4 text-left">
        {sprintStages.map((stg, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-2xl border transition-all ${
              stg.status === "current"
                ? "bg-zinc-900 border-amber-500/60 ring-1 ring-amber-500/30 shadow-xl shadow-amber-500/10"
                : "bg-zinc-950/60 border-zinc-800/80 opacity-70"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800/80 pb-3">
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono text-xs font-bold px-3 py-1 rounded-full border ${
                    stg.status === "current"
                      ? "bg-amber-500/10 border-amber-500/40 text-amber-400"
                      : "bg-zinc-900 border-zinc-800 text-zinc-500"
                  }`}
                >
                  {stg.sprint}
                </span>

                <h3 className="font-display text-lg font-bold text-zinc-100">{stg.title}</h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20 font-bold">
                  {stg.promotion}
                </span>
                {stg.status === "current" ? (
                  <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-purple-400/60" />
                )}
              </div>
            </div>

            <p className="text-xs font-sans text-zinc-300 mt-3 leading-relaxed">{stg.desc}</p>

            <div className="flex flex-wrap gap-2 pt-3">
              {stg.skills.map((sk, i) => (
                <span key={i} className="text-[10px] font-mono text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4">
        <button
          onClick={onNext}
          className="group inline-flex h-13 items-center justify-center gap-3 rounded-2xl bg-amber-500 hover:bg-amber-400 px-9 text-sm font-bold text-zinc-950 transition-all cursor-pointer shadow-xl shadow-amber-500/20 border-none font-sans"
        >
          <span>Begin Sprint 1</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
