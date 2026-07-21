"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface StepInterestsProps {
  selectedInterests: string[];
  onNext: (interests: string[]) => void;
}

export default function StepInterests({ selectedInterests, onNext }: StepInterestsProps) {
  const [interests, setInterests] = useState<string[]>(
    selectedInterests.length > 0 ? selectedInterests : ["AI Applications", "Backend Systems"]
  );

  const categories = [
    { id: "AI Applications", icon: "🤖", label: "AI Applications" },
    { id: "Full Stack Apps", icon: "⚡", label: "Full Stack Apps" },
    { id: "Backend Systems", icon: "⚙️", label: "Backend Systems" },
    { id: "Frontend Applications", icon: "🎨", label: "Frontend Applications" },
    { id: "Mobile Apps", icon: "📱", label: "Mobile Apps" },
    { id: "DevOps", icon: "☁️", label: "DevOps & Cloud" },
    { id: "Cybersecurity", icon: "🛡️", label: "Cybersecurity" },
    { id: "Data Science", icon: "📊", label: "Data Science" },
    { id: "Blockchain", icon: "🔗", label: "Blockchain" },
    { id: "Game Development", icon: "🎮", label: "Game Development" },
    { id: "Other", icon: "💡", label: "Other Systems" },
  ];

  const toggleInterest = (id: string) => {
    if (interests.includes(id)) {
      if (interests.length > 1) {
        setInterests(interests.filter((item) => item !== id));
      }
    } else {
      setInterests([...interests, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(interests);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          What do you want to build?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Select all product categories you are interested in building.
        </p>
      </div>

      {/* Multi Select Grid */}
      <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {categories.map((cat) => {
            const isSelected = interests.includes(cat.id);
            return (
              <div
                key={cat.id}
                onClick={() => toggleInterest(cat.id)}
                className={`group rounded-lg border p-3 cursor-pointer transition-all flex flex-col justify-between min-h-[75px] ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10"
                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xl">{cat.icon}</span>
                  <div className={`h-4 w-4 rounded-full flex items-center justify-center border ${
                    isSelected ? "border-amber-500 bg-amber-500 text-zinc-950" : "border-zinc-750 bg-zinc-900"
                  }`}>
                    {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </div>
                </div>

                <span className={`text-xs font-medium font-sans mt-2 ${
                  isSelected ? "text-amber-500 font-semibold" : "text-zinc-300"
                }`}>
                  {cat.label}
                </span>
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          className="group flex h-10 w-full items-center justify-center gap-1.5 rounded bg-zinc-100 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none"
        >
          <span>Continue ({interests.length} selected)</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>

      </form>

    </div>
  );
}
