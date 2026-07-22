"use client";

import React, { useState } from "react";
import { ArrowRight, Clock, Check, Sparkles, Filter, Info, ShieldCheck, ChevronRight, Layers } from "lucide-react";

export interface RealStartupMission {
  id: string;
  title: string;
  difficulty: "Foundational" | "Intermediate" | "Advanced";
  difficultyBadge: "🟢 Foundational" | "🟡 Intermediate" | "🔴 Advanced";
  difficultyColor: "emerald" | "amber" | "red";
  duration: string;
  coreSkills: string[];
  description: string;
  whyLearningThis: string;
  whereStartupsUseIt: string;
  whatSkillsGained: string[];
  targetFiles: string[];
}

interface StepMissionsZeroProps {
  selectedMissionId: string;
  userRole?: string;
  onNext: (mission: RealStartupMission) => void;
}

export const ALL_STARTUP_MISSIONS: RealStartupMission[] = [
  {
    id: "api-rate-limiter",
    title: "API Rate Limiter",
    difficulty: "Intermediate",
    difficultyBadge: "🟡 Intermediate",
    difficultyColor: "amber",
    duration: "4-6 Hours",
    coreSkills: ["Redis", "Concurrency", "Token Bucket", "Sliding Window"],
    description: "Build the service protecting thousands of requests every second using Token Bucket or Sliding Window algorithms.",
    whyLearningThis: "Protects backend APIs from crashing during viral traffic spikes, brute-force attacks, and abusive DDoS bot requests.",
    whereStartupsUseIt: "Stripe, Cloudflare, GitHub, OpenAI, Vercel",
    whatSkillsGained: [
      "Sub-5ms Redis key evaluation & atomic Lua scripts",
      "Token Bucket and Sliding Window Counter algorithm implementations",
      "HTTP 429 Too Many Requests response headers & client throttling"
    ],
    targetFiles: ["redis.ts", "limiter.ts", "middleware.ts", "docker-compose.yml"]
  },
  {
    id: "authentication-service",
    title: "Authentication Service",
    difficulty: "Foundational",
    difficultyBadge: "🟢 Foundational",
    difficultyColor: "emerald",
    duration: "3-4 Hours",
    coreSkills: ["JWT", "Refresh Tokens", "Password Hashing", "RBAC"],
    description: "Design a secure authentication system using JWT, refresh tokens, password hashing, and role-based access.",
    whyLearningThis: "Authentication is the security perimeter for 100% of production web applications and APIs.",
    whereStartupsUseIt: "Stripe, Clerk, Auth0, Supabase, Linear",
    whatSkillsGained: [
      "Cryptographic password hashing using Argon2/Bcrypt",
      "Short-lived Access JWTs and secure HttpOnly Refresh Token rotation",
      "Role-Based Access Control (RBAC) middleware authorization"
    ],
    targetFiles: ["auth.ts", "jwt.ts", "tokens.ts", "middleware.ts"]
  },
  {
    id: "notification-queue",
    title: "Notification Queue",
    difficulty: "Intermediate",
    difficultyBadge: "🟡 Intermediate",
    difficultyColor: "amber",
    duration: "5-7 Hours",
    coreSkills: ["BullMQ", "Redis", "Retries", "Dead-Letter Queues"],
    description: "Design an asynchronous email and push notification processing service.",
    whyLearningThis: "Offloads heavy network calls from main application threads so API responses stay sub-50ms.",
    whereStartupsUseIt: "Uber, Swiggy, Airbnb, DoorDash, WhatsApp",
    whatSkillsGained: [
      "Asynchronous worker queues using BullMQ & Redis",
      "Exponential backoff retry policies & Dead-Letter Queue (DLQ) isolation",
      "Idempotent notification dispatching across Email, SMS, and Push"
    ],
    targetFiles: ["queue.ts", "worker.ts", "dispatcher.ts", "retry.ts"]
  },
  {
    id: "payment-retry-engine",
    title: "Payment Retry Engine",
    difficulty: "Advanced",
    difficultyBadge: "🔴 Advanced",
    difficultyColor: "red",
    duration: "6-8 Hours",
    coreSkills: ["Idempotency Keys", "State Machine", "Webhooks", "Retry Policies"],
    description: "Handle failed payments using retry policies and idempotency.",
    whyLearningThis: "Prevents subscription revenue loss caused by transient bank network failures and card decline glitches.",
    whereStartupsUseIt: "Stripe, Razorpay, Paddle, Brex, Substack",
    whatSkillsGained: [
      "Idempotency key enforcement to prevent double-charging",
      "Exponential & smart retry schedule algorithms",
      "Webhook event-driven payment reconciliation state machine"
    ],
    targetFiles: ["payment.ts", "idempotency.ts", "retry_engine.ts", "webhook.ts"]
  },
  {
    id: "realtime-chat-server",
    title: "Real-time Chat Server",
    difficulty: "Advanced",
    difficultyBadge: "🔴 Advanced",
    difficultyColor: "red",
    duration: "8-10 Hours",
    coreSkills: ["WebSockets", "Presence Tracking", "Redis Pub/Sub", "State Sync"],
    description: "Implement WebSockets, presence tracking, and message delivery.",
    whyLearningThis: "Powers instant collaborative experiences and multiplayer features across modern team software.",
    whereStartupsUseIt: "Slack, Discord, Linear, Figma, Notion",
    whatSkillsGained: [
      "Full-duplex WebSocket connection heartbeat & lifecycle management",
      "Redis Pub/Sub multi-node scaling across server clusters",
      "Real-time user presence (Online/Idle) state sync"
    ],
    targetFiles: ["socket.ts", "presence.ts", "pubsub.ts", "messages.ts"]
  },
  {
    id: "recommendation-engine",
    title: "Recommendation Engine",
    difficulty: "Advanced",
    difficultyBadge: "🔴 Advanced",
    difficultyColor: "red",
    duration: "8-10 Hours",
    coreSkills: ["Embeddings", "Similarity Search", "Vector Indexing", "Python"],
    description: "Build a recommendation pipeline using embeddings and similarity search.",
    whyLearningThis: "Drives user discovery and engagement retention by surfacing contextually relevant items.",
    whereStartupsUseIt: "Netflix, Spotify, Amazon, TikTok, Pinterest",
    whatSkillsGained: [
      "Generating text/image vector embeddings using LLM models",
      "HNSW vector index query execution & Cosine Similarity search",
      "Sub-50ms real-time personalized feed ranking"
    ],
    targetFiles: ["embeddings.ts", "vector_db.ts", "ranking.ts", "pipeline.ts"]
  },
  {
    id: "file-storage-service",
    title: "File Storage Service",
    difficulty: "Advanced",
    difficultyBadge: "🔴 Advanced",
    difficultyColor: "red",
    duration: "6-8 Hours",
    coreSkills: ["S3 Presigned URLs", "Chunked Uploads", "Background Storage", "Signed Links"],
    description: "Design uploads, storage management, signed URLs, and background processing.",
    whyLearningThis: "Enables secure, scalable user media uploads without saturating main backend web servers.",
    whereStartupsUseIt: "Dropbox, Google Drive, Vercel, Figma, Loom",
    whatSkillsGained: [
      "AWS S3 / R2 presigned upload URL generation & validation",
      "Resumable multipart chunked file upload pipelines",
      "Background media processing & thumbnail generation queues"
    ],
    targetFiles: ["storage.ts", "presigned.ts", "multipart.ts", "processor.ts"]
  }
];

export default function StepMissionsZero({ selectedMissionId, userRole, onNext }: StepMissionsZeroProps) {
  const [activeId, setActiveId] = useState<string>(selectedMissionId || "api-rate-limiter");
  const [showAllModal, setShowAllModal] = useState<boolean>(false);

  // Recommendations: Highlight 3 top choices based on role or default top 3
  const topRecommendations = ALL_STARTUP_MISSIONS.slice(0, 3);
  const selectedMission = ALL_STARTUP_MISSIONS.find((m) => m.id === activeId) || ALL_STARTUP_MISSIONS[0];

  const handleConfirmMission = () => {
    onNext(selectedMission);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-2 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-medium text-amber-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>NO TUTORIAL CRUD APPS • REAL STARTUP SYSTEMS</span>
        </div>
        
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-50">
          Select Your First Engineering Mission
        </h2>
        
        <p className="text-sm text-zinc-400 font-sans leading-relaxed">
          We've recommended three startup missions based on your profile. You'll build production code that recruiters actually verify.
        </p>
      </div>

      {/* 3 Top Recommended Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {topRecommendations.map((m, idx) => {
          const isSelected = activeId === m.id;
          return (
            <div
              key={m.id}
              onClick={() => setActiveId(m.id)}
              className={`rounded-2xl border p-5 cursor-pointer transition-all flex flex-col justify-between relative group ${
                isSelected
                  ? "border-amber-500 bg-amber-500/10 shadow-xl shadow-amber-500/10 ring-1 ring-amber-500/30"
                  : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/80"
              }`}
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${
                    m.difficultyColor === "emerald"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : m.difficultyColor === "amber"
                      ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                      : "bg-red-500/10 text-red-400 border-red-500/20"
                  }`}>
                    {m.difficultyBadge}
                  </span>
                  
                  <div className={`h-5 w-5 rounded-full flex items-center justify-center border transition-colors ${
                    isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-700 bg-zinc-900"
                  }`}>
                    {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                </div>

                <h3 className={`font-display text-lg font-bold mb-2 group-hover:text-amber-400 transition-colors ${isSelected ? "text-amber-400" : "text-zinc-100"}`}>
                  {m.title}
                </h3>

                <p className="text-xs text-zinc-300 font-sans leading-relaxed mb-4">
                  {m.description}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-zinc-800/80">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span className="flex items-center gap-1.5 text-zinc-300">
                    <Clock className="h-3.5 w-3.5 text-amber-500" />
                    <span>Est. {m.duration}</span>
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">
                    [{idx + 1}]
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {m.coreSkills.slice(0, 3).map((skill, sIdx) => (
                    <span key={sIdx} className="text-[10px] font-mono bg-zinc-950 text-amber-400/90 border border-zinc-800 px-2 py-0.5 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Mission Deep Dive Specs */}
      {selectedMission && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 max-w-4xl mx-auto space-y-4 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 pb-4 gap-2">
            <div>
              <span className="font-mono text-xs text-amber-500 uppercase tracking-wider block mb-1">
                Selected Engineering Mission Breakdown
              </span>
              <h4 className="font-display text-xl font-bold text-zinc-100 flex items-center gap-2">
                <span>{selectedMission.title}</span>
                <span className="text-xs font-mono text-zinc-400">({selectedMission.difficultyBadge})</span>
              </h4>
            </div>
            
            <button
              onClick={() => setShowAllModal(true)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Show All 7 Missions</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
            <div className="space-y-1.5 bg-zinc-950/80 p-3.5 rounded-xl border border-zinc-800/80">
              <span className="font-mono text-[10px] uppercase text-zinc-500 tracking-wider block">
                Why You're Learning This
              </span>
              <p className="text-zinc-300 leading-relaxed">
                {selectedMission.whyLearningThis}
              </p>
            </div>

            <div className="space-y-1.5 bg-zinc-950/80 p-3.5 rounded-xl border border-zinc-800/80">
              <span className="font-mono text-[10px] uppercase text-zinc-500 tracking-wider block">
                Where Startups Use It
              </span>
              <p className="text-amber-400 font-mono text-[11px] leading-relaxed">
                {selectedMission.whereStartupsUseIt}
              </p>
            </div>

            <div className="space-y-1.5 bg-zinc-950/80 p-3.5 rounded-xl border border-zinc-800/80">
              <span className="font-mono text-[10px] uppercase text-zinc-500 tracking-wider block">
                What Skills You'll Gain
              </span>
              <ul className="text-zinc-300 space-y-1 pl-1">
                {selectedMission.whatSkillsGained.map((sk, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-500 shrink-0">✓</span>
                    <span>{sk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 max-w-xl mx-auto">
        <button
          onClick={handleConfirmMission}
          className="group relative inline-flex h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-lg bg-amber-500 px-8 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-98 cursor-pointer border-none shadow-lg shadow-amber-500/20"
        >
          <span>Start This Mission</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>

        <button
          onClick={() => setShowAllModal(true)}
          className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-zinc-900 border border-zinc-800 px-6 text-xs font-mono font-semibold text-zinc-300 transition-all hover:bg-zinc-800 hover:text-zinc-100 cursor-pointer"
        >
          <span>Show More Missions</span>
          <ChevronRight className="h-4 w-4 text-zinc-500" />
        </button>
      </div>

      {/* Modal / Drawer for All 7 Missions */}
      {showAllModal && (
        <div className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-50">
                  All 7 Real Startup Missions
                </h3>
                <p className="text-xs text-zinc-400 font-sans mt-0.5">
                  Pick any engineering system mission to begin your builder portfolio.
                </p>
              </div>
              <button
                onClick={() => setShowAllModal(false)}
                className="h-8 w-8 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100 flex items-center justify-center cursor-pointer border-none font-mono text-sm"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-3 flex-1">
              {ALL_STARTUP_MISSIONS.map((m) => {
                const isSelected = activeId === m.id;
                return (
                  <div
                    key={m.id}
                    onClick={() => {
                      setActiveId(m.id);
                      setShowAllModal(false);
                    }}
                    className={`rounded-xl border p-4 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSelected
                        ? "border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/30"
                        : "border-zinc-800 bg-zinc-950/60 hover:border-zinc-700 hover:bg-zinc-950"
                    }`}
                  >
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                          m.difficultyColor === "emerald"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : m.difficultyColor === "amber"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                            : "bg-red-500/10 text-red-400 border-red-500/20"
                        }`}>
                          {m.difficultyBadge}
                        </span>
                        <h4 className="font-display text-base font-bold text-zinc-100">
                          {m.title}
                        </h4>
                      </div>
                      <p className="text-xs text-zinc-300 font-sans">
                        {m.description}
                      </p>
                      <p className="text-[11px] font-mono text-amber-400">
                        Startups: {m.whereStartupsUseIt}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-mono text-zinc-400 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-amber-500" /> {m.duration}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveId(m.id);
                          setShowAllModal(false);
                        }}
                        className={`h-9 px-4 rounded-lg font-mono text-xs font-bold cursor-pointer transition-all border-none ${
                          isSelected
                            ? "bg-amber-500 text-zinc-950"
                            : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
                        }`}
                      >
                        {isSelected ? "Selected" : "Select Mission"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-zinc-800 bg-zinc-950 flex justify-end">
              <button
                onClick={() => setShowAllModal(false)}
                className="h-10 px-6 rounded-lg bg-amber-500 text-zinc-950 font-bold text-xs cursor-pointer border-none"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

