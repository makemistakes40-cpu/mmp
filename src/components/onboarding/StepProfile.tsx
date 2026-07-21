"use client";

import React, { useState } from "react";
import { User, Mail, Phone, GraduationCap, Calendar, ArrowRight } from "lucide-react";
import AuthInput from "@/components/auth/AuthInput";

interface StepProfileProps {
  initialData: {
    fullName: string;
    email: string;
    phone: string;
    university: string;
    gradYear: string;
  };
  onNext: (data: any) => void;
}

export default function StepProfile({ initialData, onNext }: StepProfileProps) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      setErrors({ fullName: "Full name is required" });
      return;
    }
    setErrors({});
    onNext(formData);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-center max-w-lg mx-auto">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Tell us about yourself
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          We use this to personalize your workspace recommendations.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
        
        <AuthInput
          label="Full Name"
          type="text"
          placeholder="Sarah Jenkins"
          icon={User}
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          error={errors.fullName}
          required
        />

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-zinc-300 font-sans">
            Email Address <span className="text-zinc-500 font-normal">(Readonly)</span>
          </label>
          <div className="relative flex items-center">
            <Mail className="absolute left-3 h-4 w-4 text-zinc-500" />
            <input
              type="email"
              value={formData.email || "sarah@example.com"}
              readOnly
              className="w-full rounded border border-zinc-850 bg-zinc-900/40 pl-9 pr-3.5 py-2.5 text-xs text-zinc-400 cursor-not-allowed outline-none font-mono"
            />
          </div>
        </div>

        <AuthInput
          label="Mobile Number"
          type="tel"
          placeholder="+1 (555) 000-0000"
          icon={Phone}
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />

        <AuthInput
          label="College / University"
          type="text"
          placeholder="Stanford University / Self-Taught"
          icon={GraduationCap}
          value={formData.university}
          onChange={(e) => setFormData({ ...formData, university: e.target.value })}
        />

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-zinc-300 font-sans">
            Graduation Year
          </label>
          <div className="relative flex items-center">
            <Calendar className="absolute left-3 h-4 w-4 text-zinc-500 pointer-events-none" />
            <select
              value={formData.gradYear}
              onChange={(e) => setFormData({ ...formData, gradYear: e.target.value })}
              className="w-full rounded border border-zinc-800 bg-zinc-900/60 pl-9 pr-3.5 py-2.5 text-xs text-zinc-100 outline-none transition-all focus:border-amber-500/50 appearance-none cursor-pointer"
            >
              <option value="2024">2024</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
              <option value="2028">2028</option>
              <option value="Graduated">Graduated / Working</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="group flex h-10 w-full items-center justify-center gap-1.5 rounded bg-zinc-100 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none mt-4"
        >
          <span>Continue</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>

      </form>

    </div>
  );
}
