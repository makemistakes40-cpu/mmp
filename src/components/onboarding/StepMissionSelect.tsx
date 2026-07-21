"use client";

import React, { useState } from "react";
import { ArrowRight, Clock, ShieldCheck, Check, RotateCcw } from "lucide-react";

export interface ProductionMission {
  id: string;
  title: string;
  difficulty: string;
  stars: string;
  duration: string;
  startupContext: string;
  whyItMatters: string;
  technologies: string[];
}

interface StepMissionSelectProps {
  selectedMissionId: string;
  onNext: (mission: ProductionMission) => void;
}

export default function StepMissionSelect({ selectedMissionId, onNext }: StepMissionSelectProps) {
  const missions: ProductionMission[] = [
    {
      id: "api-rate-limiter",
      title: "Token Bucket API Rate Limiter",
      difficulty: "Intermediate",
      stars: "⭐⭐⭐",
      duration: "6-8 Hours",
      startupContext: "Used by Stripe, GitHub, and Cloudflare to enforce API rate limits and prevent DDoS infrastructure crashes.",
      whyItMatters: "Teaches memory-efficient atomic concurrency locks, Redis key expiration, and HTTP 429 header handling.",
      technologies: ["Go / Node.js", "Redis", "Docker", "System Design"],
    },
    {
      id: "payment-retry-engine",
      title: "Idempotent Payment Retry Engine",
      difficulty: "Advanced",
      stars: "⭐⭐⭐⭐",
      duration: "8-10 Hours",
      startupContext: "Used by Stripe, Shopify, and Razorpay to process millions in transactions safely without double-charging clients during network drops.",
      whyItMatters: "Teaches idempotency keys, exponential backoff with jitter, dead letter queues, and PostgreSQL ACID transactions.",
      technologies: ["TypeScript", "Node.js", "PostgreSQL", "BullMQ"],
    },
    {
      id: "notification-queue",
      title: "High-Throughput Notification Queue",
      difficulty: "Advanced",
      stars: "⭐⭐⭐⭐",
      duration: "10-12 Hours",
      startupContext: "Used by Uber, Airbnb, and Netflix to dispatch instant multi-channel push, SMS, and email alerts reliably under heavy load.",
      whyItMatters: "Teaches publisher-subscriber models, worker thread pool distribution, and third-party rate limit management.",
      technologies: ["Python", "RabbitMQ", "Redis", "FastAPI"],
    },
  ];

  const [selectedId, setSelectedId] = useState(selectedMissionId || "api-rate-limiter");
  const [activeMissions, setActiveMissions] = useState(missions);

  const activeMission = activeMissions.find((m) => m.id === selectedId) || activeMissions[0];

  const handleShuffle = () => {
    // Shuffle alternative production missions
    const alternativeMissions: ProductionMission[] = [
      {
        id: "feature-flag-engine",
        title: "Distributed Feature Flag Engine",
        difficulty: "Intermediate",
        stars: "⭐⭐⭐",
        duration: "6-8 Hours",
        startupContext: "Used by LaunchDarkly, Vercel, and Meta to roll out canary deployments without downtime.",
        whyItMatters: "Teaches fast in-memory evaluation, WebSocket rule propagation, and zero-latency user targeting.",
        technologies: ["TypeScript", "WebSockets", "Redis", "React"],
      },
      {
        id: "realtime-event-streamer",
        title: "Real-time Event Log Streamer",
        difficulty: "Advanced",
        stars: "⭐⭐⭐⭐",
        duration: "8-10 Hours",
        startupContext: "Used by Datadog, Segment, and Mixpanel to ingest millions of telemetry events per second.",
        whyItMatters: "Teaches write-ahead logs, stream chunking, buffer flushing, and sub-10ms P99 SLAs.",
        technologies: ["Go", "Kafka", "ClickHouse", "gRPC"],
      },
      {
        id: "auth-token-revocation",
        title: "JWT Token Revocation Service",
        difficulty: "Intermediate",
        stars: "⭐⭐⭐",
        duration: "6-8 Hours",
        startupContext: "Used by Notion, Linear, and Figma to invalidate compromised sessions globally in real-time.",
        whyItMatters: "Teaches stateless authentication, distributed bloom filters, and instant security revocation.",
        technologies: ["Node.js", "Redis Bloom", "PostgreSQL", "JWT"],
      },
    ];
    setActiveMissions(alternativeMissions);
    setSelectedId(alternativeMissions[0].id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(activeMission);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Your First Engineering Mission
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Based on your Builder Setup, we've selected a mission that reflects real engineering problems solved inside modern startups.
        </p>
      </div>

      {/* Cards Grid */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {activeMissions.map((m) => {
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
                <div className="space-y-3">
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

                  <div className="space-y-1.5 text-[11px] font-sans">
                    <div>
                      <span className="text-zinc-500 block font-mono text-[9px] uppercase">Where Startups Use It</span>
                      <p className="text-zinc-300 leading-relaxed">{m.startupContext}</p>
                    </div>
                    <div>
                      <span className="text-zinc-500 block font-mono text-[9px] uppercase">Why Engineers Build It</span>
                      <p className="text-zinc-400 leading-relaxed">{m.whyItMatters}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-800/80 space-y-2 mt-4">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-400">
                    <Clock className="h-3 w-3 text-amber-500" />
                    <span>Est. {m.duration}</span>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1">
                    {m.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-950 text-zinc-400 border border-zinc-850"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Buttons Row */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            type="submit"
            className="group flex h-11 w-full sm:w-2/3 items-center justify-center gap-2 rounded bg-zinc-100 text-xs font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none shadow-lg shadow-zinc-100/5"
          >
            <span>Start This Mission</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={handleShuffle}
            className="flex h-11 w-full sm:w-1/3 items-center justify-center gap-1.5 rounded border border-zinc-800 bg-zinc-900/60 px-4 text-xs font-mono text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Show Other Missions</span>
          </button>
        </div>

      </form>

    </div>
  );
}
