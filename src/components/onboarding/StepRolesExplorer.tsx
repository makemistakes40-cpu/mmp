"use client";

import React, { useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp, Sparkles } from "lucide-react";

interface RoleItem {
  id: string;
  icon: string;
  role: string;
  builds: string;
  companies: string;
  challenges: string;
  opportunities: string;
}

interface StepRolesExplorerProps {
  onNext: () => void;
}

export default function StepRolesExplorer({ onNext }: StepRolesExplorerProps) {
  const [expandedId, setExpandedId] = useState<string | null>("backend");

  const roles: RoleItem[] = [
    {
      id: "frontend",
      icon: "🎨",
      role: "Frontend Engineer",
      builds: "SaaS Products, Dashboards, Design Systems & Web Apps",
      companies: "Figma, Vercel, Notion",
      challenges: "Real-time canvas rendering, state sync, performance",
      opportunities: "Staff Frontend Engineer, UI Architect, Head of Product Design",
    },
    {
      id: "backend",
      icon: "⚙️",
      role: "Backend Engineer",
      builds: "Payment APIs, Authentication Services, Caching Layers",
      companies: "Stripe, GitHub, Shopify",
      challenges: "High concurrency, sub-10ms P99 SLAs, rate limiting",
      opportunities: "Principal Systems Engineer, Backend Architect, VP Engineering",
    },
    {
      id: "ai",
      icon: "🤖",
      role: "AI Engineer",
      builds: "AI Assistants, LLM Agents, RAG Search & Prompt Systems",
      companies: "OpenAI, Anthropic, Cursor",
      challenges: "Token streaming latency, vector retrieval precision, model evaluation",
      opportunities: "AI Research Engineer, LLM Solutions Architect, Founder",
    },
    {
      id: "mobile",
      icon: "📱",
      role: "Mobile Engineer",
      builds: "iOS & Android Startup Apps, Offline Storage Engines",
      companies: "Uber, Airbnb, Spotify",
      challenges: "Battery optimization, offline mutation queues, cross-platform UI",
      opportunities: "Lead Mobile Architect, Mobile Lead",
    },
    {
      id: "devops",
      icon: "☁️",
      role: "DevOps Engineer",
      builds: "CI/CD Pipelines, Kubernetes Clusters, Monitoring Alerts",
      companies: "Cloudflare, AWS, Datadog",
      challenges: "Zero-downtime deployments, incident auto-remediation",
      opportunities: "Head of Infrastructure, Site Reliability Architect",
    },
    {
      id: "cloud",
      icon: "🌐",
      role: "Cloud Engineer",
      builds: "Cloud Infrastructure, Multi-region Networks, Serverless",
      companies: "AWS, Google Cloud, Azure",
      challenges: "Cloud cost efficiency, edge caching, terraform state",
      opportunities: "Cloud Solutions Architect, Infrastructure Director",
    },
    {
      id: "data",
      icon: "📊",
      role: "Data Engineer",
      builds: "Analytics Warehouses, Real-time Ingestion, ETL Pipelines",
      companies: "Netflix, Swiggy, Uber",
      challenges: "Terabyte-scale streaming, schema evolution, data freshness",
      opportunities: "Principal Data Architect, Head of Data Engineering",
    },
    {
      id: "ml",
      icon: "🧠",
      role: "Machine Learning Engineer",
      builds: "Recommendation Models, Fraud Detection, Ranking Engines",
      companies: "Spotify, Netflix, PayPal",
      challenges: "Model training pipelines, real-time inference latency",
      opportunities: "Lead ML Researcher, AI Product Lead",
    },
    {
      id: "security",
      icon: "🔐",
      role: "Cybersecurity Engineer",
      builds: "Threat Detection, Auth Filters, OWASP Armor, Cryptography",
      companies: "Cloudflare, Okta, Palo Alto Networks",
      challenges: "Zero-day vulnerability patching, DDoS mitigation",
      opportunities: "Chief Information Security Officer (CISO)",
    },
    {
      id: "product",
      icon: "🚀",
      role: "Product Engineer",
      builds: "Full-stack Startup Features, Rapid MVPs, Growth Engines",
      companies: "Linear, Notion, Raycast",
      challenges: "Customer feature validation, high velocity execution",
      opportunities: "Founding Engineer, CTO, Startup Founder",
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-xl mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Every startup needs different builders.
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Explore what each engineering role builds inside modern startups. No selection required.
        </p>
      </div>

      {/* Roles Cards Grid */}
      <div className="max-w-3xl mx-auto space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
        {roles.map((item) => {
          const isExpanded = expandedId === item.id;
          return (
            <div
              key={item.id}
              onClick={() => setExpandedId(isExpanded ? null : item.id)}
              className={`rounded-xl border p-4 cursor-pointer transition-all ${
                isExpanded
                  ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/5"
                  : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className={`font-display text-sm font-semibold ${isExpanded ? "text-amber-500" : "text-zinc-100"}`}>
                      {item.role}
                    </h3>
                    <p className="text-xs text-zinc-400 font-sans">{item.builds}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">{item.companies}</span>
                  {isExpanded ? <ChevronUp className="h-4 w-4 text-amber-500" /> : <ChevronDown className="h-4 w-4 text-zinc-500" />}
                </div>
              </div>

              {isExpanded && (
                <div className="pt-3 border-t border-zinc-850 mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans animate-in fade-in duration-200">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase block">Typical Challenges</span>
                    <p className="text-zinc-300 leading-relaxed">{item.challenges}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase block">Career Opportunities</span>
                    <p className="text-amber-500/90 leading-relaxed font-mono text-[11px]">{item.opportunities}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action */}
      <div className="flex justify-center max-w-3xl mx-auto pt-2">
        <button
          onClick={onNext}
          className="group flex h-10 w-full items-center justify-center gap-1.5 rounded bg-zinc-100 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none"
        >
          <span>Continue</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

    </div>
  );
}
