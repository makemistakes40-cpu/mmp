"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";

interface TeamCard {
  id: string;
  icon: string;
  name: string;
  builds: string[];
  skills: string[];
  companies: string[];
}

interface StepStartupTeamsProps {
  selectedTeamId: string;
  onNext: (team: TeamCard) => void;
}

export default function StepStartupTeams({ selectedTeamId, onNext }: StepStartupTeamsProps) {
  const teams: TeamCard[] = [
    {
      id: "ai-team",
      icon: "🤖",
      name: "AI Team",
      builds: ["AI Assistants", "AI Agents", "Chatbots", "Intelligent Search", "Recommendation Systems"],
      skills: ["Python", "LLMs", "RAG", "Prompt Engineering"],
      companies: ["OpenAI", "Anthropic", "Perplexity", "Cursor"],
    },
    {
      id: "product-team",
      icon: "🌐",
      name: "Product Team",
      builds: ["SaaS Products", "Dashboards", "Customer-facing Applications", "Business Platforms", "Marketplaces"],
      skills: ["React", "Next.js", "Node.js", "APIs", "Databases"],
      companies: ["Notion", "Linear", "Figma", "Airbnb"],
    },
    {
      id: "platform-team",
      icon: "⚙️",
      name: "Platform Team",
      builds: ["Authentication", "Payment APIs", "Notification Systems", "Search Services", "Internal APIs"],
      skills: ["Go", "Node.js", "Caching", "System Design"],
      companies: ["Stripe", "GitHub", "Shopify", "Razorpay"],
    },
    {
      id: "infra-team",
      icon: "☁️",
      name: "Infrastructure Team",
      builds: ["Cloud Infrastructure", "Deployment Pipelines", "Monitoring", "Kubernetes", "Platform Reliability"],
      skills: ["Docker", "Kubernetes", "AWS", "Terraform"],
      companies: ["AWS", "Cloudflare", "Netflix", "Vercel"],
    },
    {
      id: "data-team",
      icon: "📊",
      name: "Data Team",
      builds: ["Analytics Platforms", "Recommendation Systems", "ML Pipelines", "Data Infrastructure"],
      skills: ["Python", "SQL", "Machine Learning", "Data Engineering"],
      companies: ["Netflix", "Spotify", "Uber", "Swiggy"],
    },
    {
      id: "security-team",
      icon: "🔐",
      name: "Security Team",
      builds: ["Authentication", "Threat Detection", "Fraud Prevention", "Secure Applications"],
      skills: ["Linux", "Networking", "OWASP", "Cryptography"],
      companies: ["Cloudflare", "Okta", "Palo Alto Networks"],
    },
    {
      id: "founding-team",
      icon: "🚀",
      name: "Founding Team",
      builds: ["Startup Products", "MVPs", "AI Businesses", "Product Strategy", "Customer Validation"],
      skills: ["Product Thinking", "Execution", "Leadership", "Business"],
      companies: ["Early-stage startups"],
    },
  ];

  const [selectedId, setSelectedId] = useState(selectedTeamId || "platform-team");
  const activeTeam = teams.find((t) => t.id === selectedId) || teams[2];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(activeTeam);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-2 text-center max-w-xl mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50 leading-tight">
          🚀 If you joined a startup tomorrow, which team would you love to work with?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Every startup is built by different engineering teams working together. Explore what each team builds and choose the one that interests you the most.
        </p>
      </div>

      {/* Cards Grid */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {teams.map((t) => {
            const isSelected = selectedId === t.id;
            return (
              <div
                key={t.id}
                onClick={() => setSelectedId(t.id)}
                className={`group rounded-xl border p-4 cursor-pointer transition-all space-y-3 ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/30"
                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{t.icon}</span>
                    <h3 className={`font-display text-base font-semibold ${isSelected ? "text-amber-500" : "text-zinc-100"}`}>
                      {t.name}
                    </h3>
                  </div>
                  <div className={`h-4 w-4 rounded-full flex items-center justify-center border ${
                    isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-750 bg-zinc-900"
                  }`}>
                    {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </div>
                </div>

                {/* What They Build */}
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">What They Build</span>
                  <div className="flex flex-wrap gap-1">
                    {t.builds.map((b, idx) => (
                      <span key={idx} className="text-[10px] font-sans bg-zinc-950 text-zinc-300 border border-zinc-850 px-2 py-0.5 rounded">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills & Companies */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-850 text-[10px] font-mono">
                  <div>
                    <span className="text-zinc-500 block">Skills</span>
                    <span className="text-zinc-300">{t.skills.join(", ")}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">Example Companies</span>
                    <span className="text-amber-500/90">{t.companies.join(", ")}</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Message Callout */}
        <div className="bg-zinc-900/80 border border-zinc-800 p-3.5 rounded-lg text-xs text-zinc-400 font-sans flex items-start gap-2.5">
          <Sparkles className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-zinc-200">This isn't a permanent choice.</strong> Every great engineer explores multiple domains. We'll simply recommend the best place to begin.
          </p>
        </div>

        <button
          type="submit"
          className="group flex h-11 w-full items-center justify-center gap-2 rounded bg-zinc-100 text-xs font-bold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none shadow-lg shadow-zinc-100/5"
        >
          <span>Continue</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>

      </form>

    </div>
  );
}
