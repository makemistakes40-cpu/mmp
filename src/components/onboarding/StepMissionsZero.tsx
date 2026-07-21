"use client";

import React, { useState } from "react";
import { ArrowRight, Clock, Star, Check, ShieldCheck } from "lucide-react";

export interface ProductionMissionItem {
  id: string;
  title: string;
  difficulty: string;
  stars: string;
  duration: string;
  companies: string[];
  skills: string[];
  tech: string[];
  recruiterVerification: string;
  problem: string;
}

interface StepMissionsZeroProps {
  selectedMissionId: string;
  onNext: (mission: ProductionMissionItem) => void;
}

export default function StepMissionsZero({ selectedMissionId, onNext }: StepMissionsZeroProps) {
  const missions: ProductionMissionItem[] = [
    {
      id: "api-rate-limiter",
      title: "API Rate Limiter",
      difficulty: "Foundational",
      stars: "★",
      duration: "4-6 Hours",
      companies: ["Stripe", "Cloudflare", "GitHub"],
      skills: ["Redis", "Concurrency", "Caching"],
      tech: ["Go / Node.js", "Redis", "System Design"],
      recruiterVerification: "Verifies sliding-window concurrency handling & sub-5ms P99 rate limiting.",
      problem: "Millions of requests hit an API every minute. Without protection, servers crash and customers experience downtime. Your job: Build a system that decides who gets access, who waits, and who gets blocked.",
    },
    {
      id: "distributed-file-upload",
      title: "Distributed File Upload Service",
      difficulty: "Intermediate",
      stars: "★★",
      duration: "6-8 Hours",
      companies: ["Dropbox", "Google Drive", "Vercel"],
      skills: ["Storage", "Queues", "Chunk Upload", "Retry Logic"],
      tech: ["TypeScript", "S3 Storage", "BullMQ", "PostgreSQL"],
      recruiterVerification: "Verifies chunked multipart uploads, resumable state, & async queue retries.",
      problem: "Users upload multi-gigabyte files over unstable networks. Your job: Build a chunked upload service that seamlessly resumes failed uploads without corrupting data.",
    },
    {
      id: "notification-system",
      title: "Notification Delivery System",
      difficulty: "Intermediate",
      stars: "★★",
      duration: "6-8 Hours",
      companies: ["Swiggy", "Uber", "WhatsApp"],
      skills: ["Queues", "Retries", "Scalability"],
      tech: ["Python", "RabbitMQ", "Redis", "FastAPI"],
      recruiterVerification: "Verifies idempotent push/email dispatch, dead-letter queues, & rate limits.",
      problem: "Millions of alerts must reach users instantly across SMS, Email, and Push notifications. Your job: Build a reliable queue dispatcher with retry logic.",
    },
    {
      id: "realtime-chat-engine",
      title: "Real-Time Chat Engine",
      difficulty: "Advanced",
      stars: "★★★",
      duration: "8-10 Hours",
      companies: ["Slack", "Discord", "Teams"],
      skills: ["WebSockets", "State Sync", "Presence"],
      tech: ["TypeScript", "WebSockets", "Redis Pub/Sub", "React"],
      recruiterVerification: "Verifies socket connection heartbeat, message order guarantees, & presence sync.",
      problem: "Thousands of active users send real-time messages simultaneously. Your job: Build a WebSocket sync engine with presence indicators.",
    },
    {
      id: "recommendation-engine",
      title: "Recommendation Engine",
      difficulty: "Advanced",
      stars: "★★★",
      duration: "8-10 Hours",
      companies: ["Netflix", "Amazon", "Spotify"],
      skills: ["Ranking", "Embeddings", "Retrieval"],
      tech: ["Python", "Vector DB", "OpenAI", "FastAPI"],
      recruiterVerification: "Verifies vector similarity indexing, semantic search, & sub-50ms ranking.",
      problem: "Users expect personalized item recommendations in real time. Your job: Build a vector retrieval engine using embeddings.",
    },
    {
      id: "fraud-detection-pipeline",
      title: "Fraud Detection Pipeline",
      difficulty: "Expert",
      stars: "★★★★",
      duration: "10-12 Hours",
      companies: ["Razorpay", "Stripe", "PayPal"],
      skills: ["ML", "Rules Engine", "Events"],
      tech: ["Go / Python", "Kafka", "ClickHouse", "System Design"],
      recruiterVerification: "Verifies high-throughput stream evaluation, suspicious rule triggers, & audit logs.",
      problem: "Scammers execute fake transactions every second. Your job: Build a stream processor that flags suspicious transactions under 10ms.",
    },
  ];

  const [selectedId, setSelectedId] = useState(selectedMissionId || "api-rate-limiter");
  const activeMission = missions.find((m) => m.id === selectedId) || missions[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(activeMission);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Production Engineering Missions
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          No tutorial CRUD apps. Select a mission built by real startup engineering teams.
        </p>
      </div>

      {/* Grid */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {missions.map((m) => {
            const isSelected = selectedId === m.id;
            return (
              <div
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                className={`group rounded-xl border p-4 cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30"
                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-amber-500">
                      {m.stars} {m.difficulty}
                    </span>
                    <div className={`h-4 w-4 rounded-full flex items-center justify-center border ${
                      isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-750 bg-zinc-900"
                    }`}>
                      {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                    </div>
                  </div>

                  <h3 className="font-display text-base font-semibold text-zinc-100 group-hover:text-amber-500 transition-colors">
                    {m.title}
                  </h3>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Used By</span>
                    <div className="flex flex-wrap gap-1">
                      {m.companies.map((c, cIdx) => (
                        <span key={cIdx} className="text-[9px] font-mono bg-zinc-950 text-amber-500/90 border border-zinc-850 px-1.5 py-0.5 rounded">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Learn</span>
                    <p className="text-xs text-zinc-300 font-sans">{m.skills.join(" • ")}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-850 space-y-1.5 mt-3">
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-amber-500" /> Est. {m.duration}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          className="group flex h-11 w-full items-center justify-center gap-2 rounded bg-zinc-100 text-xs font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none shadow-lg shadow-zinc-100/5"
        >
          <span>Start Mission</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>

      </form>

    </div>
  );
}
