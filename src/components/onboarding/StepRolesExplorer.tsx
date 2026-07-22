"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";

export interface BuilderRoleItem {
  id: string;
  icon: string;
  role: string;
  builds: string[];
  skills: string[];
  keyNum?: string;
}

interface StepRolesExplorerProps {
  selectedRole?: string;
  onNext: (roleId: string) => void;
}

export default function StepRolesExplorer({ selectedRole = "backend", onNext }: StepRolesExplorerProps) {
  const [activeRole, setActiveRole] = useState<string>(selectedRole);

  const roles: BuilderRoleItem[] = [
    {
      id: "ai",
      icon: "🤖",
      role: "AI Engineer",
      builds: ["AI Assistants", "Chatbots", "Recommendation Systems", "AI Automation"],
      skills: ["Python", "LLMs", "RAG", "Prompt Engineering"],
      keyNum: "1",
    },
    {
      id: "fullstack",
      icon: "🌐",
      role: "Full Stack Engineer",
      builds: ["SaaS Products", "Dashboards", "Business Applications", "Social Platforms"],
      skills: ["React", "Next.js", "Node.js", "Databases"],
      keyNum: "2",
    },
    {
      id: "backend",
      icon: "⚙️",
      role: "Backend Engineer",
      builds: ["Authentication Systems", "Payment APIs", "Notification Services", "Rate Limiters"],
      skills: ["Go", "Node.js", "Databases", "System Design"],
      keyNum: "3",
    },
    {
      id: "mobile",
      icon: "📱",
      role: "Mobile Engineer",
      builds: ["Android Apps", "iOS Apps", "Consumer Apps"],
      skills: ["Flutter", "React Native", "Swift"],
      keyNum: "4",
    },
    {
      id: "devops",
      icon: "☁️",
      role: "DevOps Engineer",
      builds: ["Cloud Infrastructure", "Deployment Pipelines", "Monitoring Systems"],
      skills: ["Docker", "Kubernetes", "AWS"],
      keyNum: "5",
    },
    {
      id: "cybersecurity",
      icon: "🔐",
      role: "Cybersecurity Engineer",
      builds: ["Secure Systems", "Authentication", "Threat Detection"],
      skills: ["Linux", "Networking", "OWASP"],
      keyNum: "6",
    },
    {
      id: "dataml",
      icon: "📊",
      role: "Data & ML Engineer",
      builds: ["Analytics Platforms", "ML Models", "Data Pipelines"],
      skills: ["Python", "SQL", "Machine Learning"],
      keyNum: "7",
    },
    {
      id: "founder",
      icon: "🚀",
      role: "Startup Founder",
      builds: ["Complete Products", "AI Businesses", "MVPs", "Market Validation"],
      skills: ["Product Thinking", "Execution", "Leadership"],
      keyNum: "8",
    },
    {
      id: "not_sure",
      icon: "🤷",
      role: "I'm Not Sure Yet",
      builds: ["We'll recommend the best learning path for you based on your background."],
      skills: ["General Problem Solving", "Foundational Systems"],
      keyNum: "9",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(activeRole);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-2 text-center max-w-xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-50">
          What kind of builder do you want to become?
        </h2>
        <p className="text-sm text-zinc-400 font-sans leading-relaxed">
          Don't worry if you're unsure. Choose what sounds exciting. You can always change this later.
        </p>
      </div>

      {/* Grid of Role Cards */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[460px] overflow-y-auto pr-1">
          {roles.map((item) => {
            const isSelected = activeRole === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setActiveRole(item.id)}
                className={`group rounded-xl border p-4.5 cursor-pointer transition-all flex flex-col justify-between relative ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/30"
                    : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/80"
                }`}
              >
                {/* Header */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{item.icon}</span>
                      <h3 className={`font-display text-base font-bold ${isSelected ? "text-amber-400" : "text-zinc-100"}`}>
                        {item.role}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.keyNum && (
                        <span className="font-mono text-[10px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">
                          [{item.keyNum}]
                        </span>
                      )}
                      <div className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                        isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-700 bg-zinc-900"
                      }`}>
                        {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                      </div>
                    </div>
                  </div>

                  {/* Build Section */}
                  <div className="space-y-1 mb-3">
                    <span className="font-mono text-[10px] uppercase text-zinc-500 tracking-wider">
                      Build
                    </span>
                    <ul className="text-xs text-zinc-300 space-y-0.5 font-sans pl-1">
                      {item.builds.map((b, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="text-amber-500">•</span> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Skills Section */}
                <div className="pt-2 border-t border-zinc-800/60">
                  <span className="font-mono text-[10px] uppercase text-zinc-500 tracking-wider block mb-1.5">
                    Skills
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                          isSelected
                            ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                            : "bg-zinc-950 text-zinc-400 border-zinc-800"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-2 pt-2">
          <button
            type="submit"
            className="group inline-flex h-11 items-center justify-center gap-2.5 rounded-lg bg-amber-500 px-8 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-98 cursor-pointer border-none shadow-md shadow-amber-500/10"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <span className="font-mono text-[11px] text-zinc-500">
            Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">Enter ↵</kbd> to confirm selection
          </span>
        </div>
      </form>

    </div>
  );
}

