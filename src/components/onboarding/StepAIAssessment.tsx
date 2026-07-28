"use client";

import React, { useState } from "react";
import { Sparkles, Clock, ArrowRight, CheckCircle2, Target, Code2, Bug, Terminal, Cpu, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { StepAIAssessmentProps } from "./types";

interface QuestionTask {
  id: number;
  typeLabel: string;
  category: string;
  question: string;
  codeSnippet?: string;
  options: { label: string; text: string; insight: string }[];
}

export default function StepAIAssessment({ onNext }: StepAIAssessmentProps) {
  const [phase, setPhase] = useState<"intro" | "interview" | "results">("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeInsight, setActiveInsight] = useState<string | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const tasks: QuestionTask[] = [
    {
      id: 1,
      typeLabel: "Task 1: Understand a Product",
      category: "Product & Architecture",
      question: "A payment gateway sends webhook retries when orders are placed. How do you prevent double-charging users?",
      options: [
        {
          label: "A",
          text: "Enforce Idempotency Keys in database transactions with unique constraints on idempotency_key.",
          insight: "Platform analysis: Strong architectural understanding of idempotent operations.",
        },
        {
          label: "B",
          text: "Check if order status is already 'PAID' in memory before calling payment service.",
          insight: "Platform analysis: Memory checks work locally, but distributed environments need atomic database locks.",
        },
        {
          label: "C",
          text: "Disable webhook retries on the payment gateway provider dashboard.",
          insight: "Platform analysis: Disabling retries risks losing legitimate payment notifications during transient network glitches.",
        },
      ],
    },
    {
      id: 2,
      typeLabel: "Task 2: Explain a Concept",
      category: "System Thinking & Logic",
      question: "Why should background tasks (like sending welcome emails) be offloaded to worker queues rather than processed inside the API request thread?",
      options: [
        {
          label: "A",
          text: "To avoid blocking the main event loop, keep HTTP latency fast, and enable automatic retries.",
          insight: "Platform analysis: Excellent grasp of asynchronous queue patterns and API latency SLAs.",
        },
        {
          label: "B",
          text: "Because Node.js cannot make HTTP calls inside an express route handler.",
          insight: "Platform analysis: Node.js can make HTTP calls, but doing so synchronously degrades response latency.",
        },
      ],
    },
    {
      id: 3,
      typeLabel: "Task 3: Read Code",
      category: "Code Analysis",
      question: "Inspect this async worker queue handler. What issue will occur under heavy burst traffic?",
      codeSnippet: `async function processQueue(jobs) {
  for (const job of jobs) {
    await sendNotification(job); // Blocking sequential execution!
    db.updateJobStatus(job.id, 'done');
  }
}`,
      options: [
        {
          label: "A",
          text: "Sequential await creates a bottleneck; should use Promise.allSettled with worker concurrency pools.",
          insight: "Platform analysis: Great eye for concurrency bottlenecks in backend loops.",
        },
        {
          label: "B",
          text: "The syntax error on line 3 prevents processQueue from compiling.",
          insight: "Platform analysis: The syntax is valid, but the execution pattern limits throughput.",
        },
      ],
    },
    {
      id: 4,
      typeLabel: "Task 4: Find the Bug",
      category: "Debugging & Reliability",
      question: "Users complain their shopping session disappears when refreshing across load balancers. Where is the bug?",
      codeSnippet: `// In-Memory Middleware
const userSession = memoryCache.get(sessionId);
if (!userSession) {
  memoryCache.set(sessionId, newSession, { ttl: 60 });
}`,
      options: [
        {
          label: "A",
          text: "In-memory cache loses state across multi-instance servers; replace with shared Redis session cluster.",
          insight: "Platform analysis: Spot-on debugging! State must be centralized across replicas.",
        },
        {
          label: "B",
          text: "The TTL should be set to 60 milliseconds instead of 60 seconds.",
          insight: "Platform analysis: Milliseconds would make sessions expire instantly, worsening the issue.",
        },
      ],
    },
    {
      id: 5,
      typeLabel: "Task 5: Complete a Function",
      category: "Backend & API Design",
      question: "Complete the Token Bucket rate limiter function logic to evaluate allowed traffic burst.",
      codeSnippet: `function allowRequest(clientKey, limit, windowMs) {
  const now = Date.now();
  const tokens = getTokens(clientKey);
  const refill = Math.floor((now - lastRefill) / windowMs) * limit;
  return ???;
}`,
      options: [
        {
          label: "A",
          text: "Math.min(limit, tokens + refill) >= 1 (allow request and deduct 1 token atomically).",
          insight: "Platform analysis: Atomic token refill calculation verified.",
        },
        {
          label: "B",
          text: "tokens * limit > windowMs ? true : false",
          insight: "Platform analysis: Multiplication doesn't handle time-window refill rates accurately.",
        },
      ],
    },
    {
      id: 6,
      typeLabel: "Task 6: Design a Feature",
      category: "System Architecture",
      question: "How would you design real-time collaborative code editing for multiple users on MakeMistakes?",
      options: [
        {
          label: "A",
          text: "WebSockets with Conflict-Free Replicated Data Types (CRDTs) or Operational Transformation (OT).",
          insight: "Platform analysis: Outstanding system architecture thinking for real-time collaboration.",
        },
        {
          label: "B",
          text: "Poll the database every 100ms from client React components.",
          insight: "Platform analysis: Frequent polling causes severe database CPU starvation during multi-user sessions.",
        },
      ],
    },
    {
      id: 7,
      typeLabel: "Task 7: Solve a Product Problem",
      category: "Product & Scaling",
      question: "During a major release, 10,000 users click 'Submit Mission' simultaneously. How do you prevent database crashes?",
      options: [
        {
          label: "A",
          text: "Use Redis queue buffering (BullMQ) to ingest submissions asynchronously and process in batches.",
          insight: "Platform analysis: Excellent understanding of async queue buffering under peak traffic surges.",
        },
        {
          label: "B",
          text: "Reject 9,000 requests with 500 internal server errors.",
          insight: "Platform analysis: 500 errors ruin user experience; buffering is the correct engineering approach.",
        },
      ],
    },
    {
      id: 8,
      typeLabel: "Task 8: Explain Your Decision",
      category: "Engineering Trade-offs",
      question: "When should you choose PostgreSQL over MongoDB for a core product feature?",
      options: [
        {
          label: "A",
          text: "When data relations (users, submissions, feedback, rankings) require strict ACID guarantees and foreign key integrity.",
          insight: "Platform analysis: Fundamental understanding of relational consistency vs document stores.",
        },
        {
          label: "B",
          text: "Always use MongoDB because JSON documents don't require schema definitions.",
          insight: "Platform analysis: Schemaless databases can lead to data inconsistency without strong application guards.",
        },
      ],
    },
  ];

  const handleStart = () => {
    setPhase("interview");
  };

  const handleSelectOption = (option: { label: string; text: string; insight: string }) => {
    setIsEvaluating(true);
    setActiveInsight(option.insight);

    setTimeout(() => {
      setIsEvaluating(false);
      if (currentIndex < tasks.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setPhase("results");
      }
    }, 400);
  };

  const currentTask = tasks[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 max-w-4xl mx-auto py-4 px-4"
    >
      {/* PHASE 1: INTRO VIEW (Exact Spec Copy) */}
      {phase === "intro" && (
        <div className="space-y-8 text-center max-w-2xl mx-auto py-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-mono font-medium text-amber-400">
            <Target className="h-4 w-4 text-amber-400" />
            <span>Engineering Assessment</span>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-50 tracking-tight">
              Let's understand how you think.
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-sans leading-relaxed bg-zinc-900/60 border border-zinc-800 p-5 rounded-2xl">
              This assessment helps us understand how you solve problems, make decisions, and approach engineering challenges. Your responses will be used to personalize your learning journey. There are no grades. There are no pass or fail results. We're simply understanding where to start.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-xl space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold">
                <Clock className="h-4 w-4" />
                <span>Estimated: 5 Minutes</span>
              </div>
              <span className="font-mono text-xs text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                8 Product Tasks
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-sans text-zinc-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Understand a product</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Explain a concept</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Read &amp; debug code</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Design &amp; solve problems</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleStart}
            className="group relative inline-flex h-13 items-center justify-center gap-3 rounded-xl bg-amber-500 hover:bg-amber-400 px-9 text-sm font-bold text-zinc-950 transition-all cursor-pointer shadow-xl shadow-amber-500/20 border-none font-sans"
          >
            <span>Begin Assessment</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      )}

      {/* PHASE 2: ASSESSMENT TASKS */}
      {phase === "interview" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
                <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {currentTask.typeLabel}
                </span>
              </div>
              <span className="font-mono text-xs text-zinc-400">
                Task {currentIndex + 1} of {tasks.length}
              </span>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
                  {currentTask.category}
                </span>
                <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  Engineering Calibration
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-100 leading-snug">
                {currentTask.question}
              </h3>

              {currentTask.codeSnippet && (
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs text-amber-200 overflow-x-auto">
                  <pre className="text-[11px] leading-relaxed whitespace-pre-wrap">{currentTask.codeSnippet}</pre>
                </div>
              )}

              <div className="space-y-3 pt-2">
                {currentTask.options.map((opt, idx) => (
                  <button
                    key={idx}
                    disabled={isEvaluating}
                    onClick={() => handleSelectOption(opt)}
                    className="w-full text-left p-4 rounded-xl border border-zinc-800 bg-zinc-950/60 hover:bg-zinc-850 hover:border-amber-500/50 transition-all cursor-pointer space-y-1 group border-none text-zinc-200 flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 shrink-0">
                      {opt.label}
                    </span>
                    <span className="text-xs sm:text-sm font-sans text-zinc-200 group-hover:text-zinc-50 leading-relaxed">
                      {opt.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Platform Feedback */}
          <div className="lg:col-span-4 rounded-2xl border border-amber-500/30 bg-zinc-900/60 p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
              <Target className="h-4 w-4 text-amber-400" />
              <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-wider">
                Engineering Insight
              </span>
            </div>

            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
              <span className="text-[10px] font-mono text-zinc-500 uppercase block">Platform Evaluation</span>
              <p className="text-xs font-sans text-amber-200 italic leading-relaxed">
                {activeInsight || "Evaluating your engineering rationale..."}
              </p>
            </div>

            <div className="space-y-2 text-xs font-sans text-zinc-400 pt-2 border-t border-zinc-800">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-[11px]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Strengths Mapped</span>
              </div>
              <p className="text-[11px] text-zinc-400">Calibrating your initial Sprint 1 tasks.</p>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: EVALUATION RESULTS SUMMARY */}
      {phase === "results" && (
        <div className="space-y-8 text-center max-w-2xl mx-auto py-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-mono font-medium text-emerald-400">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Assessment Complete</span>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-50 tracking-tight">
              Assessment Complete
            </h2>
            <p className="text-sm text-zinc-300 font-sans max-w-md mx-auto">
              Your responses have been used to personalize your upcoming Sprint roadmap. No grades or ranks—just a clear engineering path forward.
            </p>
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800 p-6 rounded-2xl text-left space-y-4">
            <h4 className="font-display text-sm font-bold text-amber-400 uppercase tracking-wider">
              Summary:
            </h4>
            <ul className="space-y-2 text-xs font-sans text-zinc-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Strong problem discovery &amp; product architecture fundamentals.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Ready to start Sprint 1: Problem Discovery.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Position: <strong className="text-zinc-50 font-bold">Founding Engineer Candidate</strong>.</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => onNext({ problemSolving: 85, debugging: 80, frontend: 82, backend: 85, databases: 78, apiDesign: 88, systemThinking: 84, communication: 90 })}
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-8 text-sm font-bold text-zinc-950 transition-all cursor-pointer border-none font-sans"
          >
            <span>Build Your Journey</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      )}
    </motion.div>
  );
}
