"use client";

import React, { useState } from "react";
import { ArrowRight, Sparkles, AlertTriangle, ShieldCheck, Clock, Check } from "lucide-react";

export interface HumanMission {
  id: string;
  humanTitle: string;
  technicalName: string;
  story: {
    headline: string;
    scenario: string;
    crisis: string;
    question: string;
  };
  impact: string;
  difficulty: "Foundational" | "Intermediate" | "Advanced";
  estimatedTime: string;
  targetFiles: string[];
}

export const HUMAN_MISSIONS: HumanMission[] = [
  {
    id: "stop-api-crash",
    humanTitle: "Stop an API from Crashing Under Traffic Spikes",
    technicalName: "API Rate Limiter",
    story: {
      headline: "Your app just got featured on national television.",
      scenario: "Within 5 minutes, 100,000 users open your mobile app simultaneously. Your servers overload, databases freeze, and every user gets error screens.",
      crisis: "Customers drop off instantly. Revenue plummets.",
      question: "Your founder asks: 'Couldn't we have limited traffic so our core services stayed alive?'",
    },
    impact: "Used by Cloudflare, Stripe, and GitHub to protect APIs from crashing.",
    difficulty: "Intermediate",
    estimatedTime: "15-20 Mins",
    targetFiles: ["redis.ts", "limiter.ts", "middleware.ts"],
  },
  {
    id: "reliable-notifications",
    humanTitle: "Deliver One Million Notifications Without Dropping Any",
    technicalName: "Asynchronous Notification Queue",
    story: {
      headline: "A flash sale starts and 500,000 buyers complete purchases.",
      scenario: "Your backend tries sending 500,000 order confirmation emails synchronously inside the web request loop.",
      crisis: "The email server slows down, causing checkout requests to time out. Customers re-click checkout, buying twice by accident.",
      question: "How do top startups process notifications in the background without slowing down checkout?",
    },
    impact: "Used by Uber, Swiggy, and DoorDash for instant alerts.",
    difficulty: "Intermediate",
    estimatedTime: "15-20 Mins",
    targetFiles: ["queue.ts", "worker.ts", "dispatcher.ts"],
  },
  {
    id: "upload-huge-files",
    humanTitle: "Upload Multi-Gigabyte Files over Unstable Networks",
    technicalName: "Distributed Resumable Storage Engine",
    story: {
      headline: "A video creator tries uploading a 10GB video file.",
      scenario: "At 99% progress, their internet flickers for half a second. The entire upload fails, forcing them to start over from 0%.",
      crisis: "Frustrated users abandon the platform for competitors.",
      question: "How do engineers slice giant files into tiny chunks so uploads resume seamlessly after network glitches?",
    },
    impact: "Used by Dropbox, Figma, and Google Drive.",
    difficulty: "Advanced",
    estimatedTime: "20-25 Mins",
    targetFiles: ["storage.ts", "chunks.ts", "resumer.ts"],
  },
  {
    id: "prevent-payment-fraud",
    humanTitle: "Prevent Scammers from Double-Charging Credit Cards",
    technicalName: "Idempotent Payment Retry Engine",
    story: {
      headline: "A customer clicks 'Pay $100' during a flaky internet connection.",
      scenario: "The network drops the response. The customer panics and clicks 'Pay $100' three more times. Their card is charged $400.",
      crisis: "Angry chargebacks and bank penalties hit your business.",
      question: "How do payment engineers guarantee a transaction executes EXACTLY once, no matter how many times it's retried?",
    },
    impact: "Used by Stripe, Razorpay, and Brex.",
    difficulty: "Advanced",
    estimatedTime: "20-25 Mins",
    targetFiles: ["payment.ts", "idempotency.ts", "webhook.ts"],
  },
];

interface StepMissionDiscoveryProps {
  selectedMissionId: string;
  onNext: (mission: HumanMission) => void;
}

export default function StepMissionDiscovery({ selectedMissionId, onNext }: StepMissionDiscoveryProps) {
  const [activeId, setActiveId] = useState<string>(selectedMissionId || "stop-api-crash");
  const [showStoryModal, setShowStoryModal] = useState<boolean>(false);

  const selectedMission = HUMAN_MISSIONS.find((m) => m.id === activeId) || HUMAN_MISSIONS[0];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header Stage 1 */}
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-mono font-medium text-amber-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>STAGE 1 &amp; 2 • MISSION DISCOVERY &amp; STORY</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-50 leading-tight">
          What problem do you want to solve today?
        </h1>

        <p className="text-sm sm:text-base text-zinc-300 font-sans leading-relaxed">
          Engineers don't learn technologies in isolation. Engineers build systems to solve real human problems. Choose a mission to begin.
        </p>
      </div>

      {/* Human-First Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        {HUMAN_MISSIONS.map((m, idx) => {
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
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                    Problem #{idx + 1}
                  </span>

                  <div className={`h-5 w-5 rounded-full flex items-center justify-center border transition-colors ${
                    isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-700 bg-zinc-900"
                  }`}>
                    {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                </div>

                <h3 className={`font-display text-lg font-bold mb-2 group-hover:text-amber-400 transition-colors ${isSelected ? "text-amber-400" : "text-zinc-100"}`}>
                  {m.humanTitle}
                </h3>

                <p className="text-xs text-zinc-300 font-sans leading-relaxed mb-4">
                  "{m.story.headline}"
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
                <span className="text-[11px] text-zinc-400">
                  {m.impact}
                </span>
                <span className="text-amber-400 shrink-0 font-bold ml-2">
                  {m.estimatedTime}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stage 2: Mission Story Breakdown */}
      {selectedMission && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8 max-w-4xl mx-auto space-y-4 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600" />
          
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <span className="font-mono text-xs text-amber-400 uppercase tracking-wider font-bold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400 animate-pulse" />
              Stage 2: The Real-World Scenario
            </span>
            <span className="text-[11px] font-mono text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded">
              Engineering Mission
            </span>
          </div>

          <div className="space-y-3 font-sans">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-zinc-50">
              Imagine this... {selectedMission.story.headline}
            </h4>

            <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-950 p-4 rounded-xl border border-zinc-800">
              {selectedMission.story.scenario}
            </p>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 leading-relaxed font-mono">
              ⚡ {selectedMission.story.question}
            </div>
          </div>
        </div>
      )}

      {/* Action CTA */}
      <div className="flex flex-col items-center gap-2 max-w-xl mx-auto pt-2">
        <button
          onClick={() => onNext(selectedMission)}
          className="group relative inline-flex h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-lg bg-amber-500 px-8 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-98 cursor-pointer border-none shadow-lg shadow-amber-500/20"
        >
          <span>Solve This Problem</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <span className="font-mono text-[11px] text-zinc-500">
          Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">Enter ↵</kbd> to continue
        </span>
      </div>

    </div>
  );
}
