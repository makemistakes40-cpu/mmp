"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Play,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Code2,
  Sparkles,
  Trophy,
  Activity,
  Layers,
  Bot,
  Gauge,
  Flame,
  LayoutDashboard,
  Target,
  FileCode2,
  Award,
  BarChart3,
  Users,
  BookOpen,
  Settings,
  Lock,
  ChevronRight,
  TrendingUp,
  Cpu,
  Zap,
  Terminal,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import { getActiveSession, formatTimeAgo, MissionSession } from "@/lib/session";
import { getOnboardingProfile } from "@/lib/onboardingStore";

export default function StudentDashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<MissionSession | null>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [greeting, setGreeting] = useState("Good Evening");
  const [aiTypedText, setAiTypedText] = useState("");

  const fullAiText = "Hi Sai. Yesterday your biggest weakness was concurrency. Today let's strengthen that. I think you're ready.";

  // Dynamic Greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  // Load session & onboarding state from storage
  useEffect(() => {
    const active = getActiveSession();
    setSession(active);

    const profile = getOnboardingProfile();
    if (!profile.onboardingCompleted || !profile.mission0Completed) {
      router.push("/onboarding");
    }
  }, [router]);

  // Typewriter effect for AI Coach
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullAiText.length) {
        setAiTypedText(fullAiText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const handleResume = () => {
    router.push("/workspace");
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { id: "missions", label: "Missions", icon: Target, href: "/missions" },
    { id: "aicoach", label: "AI Coach", icon: Bot, href: "/dashboard" },
    { id: "proofofwork", label: "Proof of Work", icon: ShieldCheck, href: "/dashboard" },
    { id: "achievements", label: "Achievements", icon: Award, href: "/dashboard" },
    { id: "leaderboard", label: "Leaderboard", icon: BarChart3, href: "/dashboard" },
    { id: "community", label: "Community", icon: Users, href: "/dashboard" },
    { id: "resources", label: "Resources", icon: BookOpen, href: "/dashboard" },
    { id: "settings", label: "Settings", icon: Settings, href: "/dashboard" },
  ];

  const stats = [
    { label: "Problems Solved", value: "18", change: "+4 this week", icon: Terminal, color: "text-amber-400" },
    { label: "Code Reviews Passed", value: "26", change: "+6 this week", icon: CheckCircle2, color: "text-emerald-400" },
    { label: "AI Discussions", value: "49", change: "+12 this week", icon: MessageSquare, color: "text-blue-400" },
    { label: "Hours Building", value: "61", change: "+8.5h this week", icon: Clock, color: "text-amber-400" },
    { label: "Production Bugs Fixed", value: "7", change: "+2 this week", icon: Cpu, color: "text-purple-400" },
    { label: "Proof of Work Entries", value: "3", change: "+1 this week", icon: ShieldCheck, color: "text-emerald-400" },
  ];

  const builderSteps = [
    { title: "Builder Joined", status: "completed" },
    { title: "Engineering Mindset", status: "completed" },
    { title: "First Mission", status: "completed" },
    { title: "API Rate Limiter", status: "current" },
    { title: "Distributed Upload Service", status: "locked" },
    { title: "Notification Service", status: "locked" },
    { title: "Recommendation Engine", status: "locked" },
    { title: "Recruiter Ready", status: "locked" },
    { title: "Verified Builder", status: "locked" },
  ];

  const days = [
    { day: "Mon", status: "completed" },
    { day: "Tue", status: "completed" },
    { day: "Wed", status: "completed" },
    { day: "Thu", status: "today" },
    { day: "Fri", status: "upcoming" },
    { day: "Sat", status: "upcoming" },
    { day: "Sun", status: "upcoming" },
  ];

  return (
    <div className="h-screen bg-[#090909] text-zinc-100 font-sans antialiased selection:bg-amber-500 selection:text-zinc-950 flex flex-col lg:flex-row overflow-hidden">
      
      {/* ========================================================================= */}
      {/* LEFT SIDEBAR NAVIGATION */}
      {/* ========================================================================= */}
      <aside className="w-full lg:w-64 h-auto lg:h-screen bg-[#0d0d0d] border-b lg:border-b-0 lg:border-r border-[#232323] flex flex-col justify-between shrink-0 p-5 space-y-6 overflow-y-auto lg:sticky lg:top-0 z-30">
        <div className="space-y-6">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 text-zinc-100 font-bold no-underline group px-1">
            <div className="h-8 w-8 rounded-xl bg-amber-500 flex items-center justify-center text-zinc-950 font-black text-sm font-mono shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
              M
            </div>
            <span className="font-display text-lg tracking-tight">MakeMistakes</span>
          </Link>

          {/* Nav List */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-mono transition-all no-underline text-left ${
                    isActive
                      ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-[#161616]"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-amber-400" : "text-zinc-500"}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Widget: Recruiter Readiness & Builder Rank */}
        <div className="space-y-4 pt-4 border-t border-[#232323]">
          
          {/* Recruiter Readiness Widget */}
          <div className="bg-[#111111] border border-[#232323] p-4 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                Recruiter Readiness
              </span>
              
              {/* Circular SVG 32% */}
              <div className="relative h-8 w-8 flex items-center justify-center">
                <svg className="h-8 w-8 transform -rotate-90">
                  <circle cx="16" cy="16" r="13" stroke="#232323" strokeWidth="2.5" fill="transparent" />
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                    fill="transparent"
                    strokeDasharray="81.68"
                    strokeDashoffset="55.54" // 32% complete
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute font-mono text-[9px] font-bold text-amber-400">32%</span>
              </div>
            </div>

            <p className="text-[11px] text-zinc-400 font-sans leading-tight">
              Complete two more missions to unlock your recruiter profile.
            </p>

            <button className="w-full h-8 bg-[#1a1a1a] hover:bg-[#222222] border border-[#2c2c2c] rounded-xl text-[11px] font-mono text-zinc-200 transition-all cursor-pointer">
              View Roadmap →
            </button>
          </div>

          {/* Builder Rank */}
          <div className="bg-[#111111] border border-[#232323] px-3.5 py-2.5 rounded-2xl flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-500 text-[10px]">BUILDER RANK</span>
            <span className="text-amber-400 font-bold flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5" /> Systems Engineer
            </span>
          </div>

        </div>
      </aside>

      {/* ========================================================================= */}
      {/* MAIN BODY: CENTER + RIGHT COLUMNS */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto">
        
        {/* Top Header */}
        <header className="h-20 border-b border-[#232323] bg-[#0d0d0d]/80 backdrop-blur-md px-6 sm:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-zinc-50 tracking-tight">
              {greeting}, Sai 👋
            </h1>
            <p className="text-xs text-zinc-400 font-mono mt-0.5">
              You're <span className="text-amber-400 font-bold">73% closer</span> to publishing your first Proof of Work.
            </p>
          </div>

          <div className="flex items-center gap-4">
            
            {/* Streak Badge */}
            <div className="hidden sm:flex items-center gap-1.5 bg-[#111111] border border-[#232323] px-3 py-1.5 rounded-xl font-mono text-xs text-amber-400 font-bold">
              <Flame className="h-4 w-4 fill-amber-500/20 text-amber-500" />
              <span>4 Day Streak</span>
            </div>

            {/* Ghost Workspace Action Button */}
            <button
              onClick={handleResume}
              className="group border border-[#232323] hover:border-zinc-700 bg-[#111111] hover:bg-[#181818] text-zinc-300 hover:text-zinc-100 font-mono text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Workspace</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 text-zinc-400 group-hover:text-zinc-100" />
            </button>

            {/* Profile Avatar */}
            <div className="h-9 w-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-mono font-bold text-amber-400 text-sm">
              S
            </div>

          </div>
        </header>

        {/* Workspace Content Grid (2 Columns: Center 8 cols + Right 4 cols) */}
        <div className="flex-1 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-y-auto">
          
          {/* ========================================================================= */}
          {/* CENTER COLUMN: ENGINEERING CORE (8 Cols) */}
          {/* ========================================================================= */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. HERO SECTION ("Continue Building") */}
            <section className="relative rounded-3xl border border-amber-500/30 bg-[#111111] p-6 sm:p-8 space-y-6 shadow-2xl overflow-hidden hover:border-amber-500/50 transition-colors group">
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="space-y-4 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      CONTINUE BUILDING
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      Step {session?.currentStep || 3} of 8
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-50 tracking-tight">
                      {session?.missionTitle || "API Rate Limiter"}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
                      Stop an API from crashing under heavy traffic spikes.
                    </p>
                  </div>

                  {/* Progress Bar & Next Objective */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-zinc-400">Next Objective: <strong className="text-zinc-100">Implement Atomic Token Refill Logic</strong></span>
                      <span className="text-amber-400 font-bold">37%</span>
                    </div>

                    <div className="h-2 w-full bg-[#1c1c1c] rounded-full overflow-hidden border border-[#282828]">
                      <div className="h-full bg-amber-500 rounded-full transition-all duration-500" style={{ width: "37%" }} />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-1">
                      <span>Est. Time Left: <strong className="text-zinc-300">2h 18m</strong></span>
                      <span>Active File: <strong className="text-amber-400 font-mono">{session?.activeFile || "limiter.ts"}</strong></span>
                    </div>
                  </div>

                  {/* Large Resume CTA Button */}
                  <div className="pt-2">
                    <button
                      onClick={handleResume}
                      className="group/btn relative inline-flex h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-2xl bg-amber-500 px-8 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400 active:scale-98 cursor-pointer border-none shadow-xl shadow-amber-500/20"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>Resume Mission</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>

                </div>

                {/* Right Side: Subtle 3D/Engineering SVG Asset */}
                <div className="hidden md:flex flex-col items-center justify-center p-6 bg-[#090909] rounded-2xl border border-[#232323] shrink-0 text-amber-500/80">
                  <div className="relative">
                    <Cpu className="h-20 w-20 text-amber-400/80 animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Zap className="h-8 w-8 text-amber-500" />
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 mt-3 uppercase tracking-wider">Redis Node Graph</span>
                </div>

              </div>
            </section>

            {/* 2. ENGINEERING STATS ROW (6 Cards) */}
            <section className="space-y-3">
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest font-bold block">
                Engineering Metrics
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {stats.map((st, i) => {
                  const Icon = st.icon;
                  return (
                    <div
                      key={i}
                      className="bg-[#111111] border border-[#232323] hover:border-zinc-700 p-4 rounded-2xl space-y-2 transition-all hover:-translate-y-0.5 group"
                    >
                      <div className="flex items-center justify-between text-zinc-500">
                        <Icon className={`h-4 w-4 ${st.color}`} />
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                          {st.change}
                        </span>
                      </div>

                      <div>
                        <span className="font-mono text-2xl font-bold text-zinc-100 block group-hover:text-amber-400 transition-colors">
                          {st.value}
                        </span>
                        <span className="text-[11px] text-zinc-400 font-sans">{st.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. BUILDER JOURNEY ROADMAP */}
            <section className="bg-[#111111] border border-[#232323] p-6 rounded-3xl space-y-5">
              <div className="flex items-center justify-between border-b border-[#232323] pb-3">
                <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Builder Journey Roadmap
                </span>
                <span className="font-mono text-xs text-zinc-500">Milestone Track</span>
              </div>

              <div className="flex items-center overflow-x-auto pb-2 gap-3 no-scrollbar">
                {builderSteps.map((s, idx) => (
                  <div key={idx} className="flex items-center gap-3 shrink-0">
                    <div
                      className={`p-3 rounded-2xl border text-xs font-mono flex items-center gap-2.5 ${
                        s.status === "completed"
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : s.status === "current"
                          ? "bg-amber-500/10 border-amber-500/40 text-amber-400 font-bold ring-1 ring-amber-500/30"
                          : "bg-[#090909] border-[#232323] text-zinc-600"
                      }`}
                    >
                      {s.status === "completed" ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : s.status === "current" ? (
                        <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
                      ) : (
                        <Lock className="h-3.5 w-3.5 text-purple-400/60" />
                      )}
                      <span>{s.title}</span>
                    </div>

                    {idx < builderSteps.length - 1 && (
                      <div className={`h-0.5 w-6 ${s.status === "completed" ? "bg-emerald-500/40" : "bg-[#232323]"}`} />
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* 4. TODAY'S GOAL */}
            <section className="bg-[#111111] border border-[#232323] p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between border-b border-[#232323] pb-3">
                <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Today's Productivity Goal
                </span>
                <span className="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  +120 XP Reward
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="font-display text-base font-bold text-zinc-100">
                    Continue API Rate Limiter
                  </h4>
                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                    <span>Est: <strong className="text-zinc-200">25 min</strong></span>
                    <span>Difficulty: <strong className="text-amber-400">⭐⭐</strong></span>
                    <span>Unlock: <strong className="text-purple-400">Concurrency Badge</strong></span>
                  </div>
                </div>

                <button
                  onClick={handleResume}
                  className="h-11 px-6 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs rounded-xl transition-all cursor-pointer border-none shrink-0"
                >
                  Start Now →
                </button>
              </div>

              <div className="h-1.5 w-full bg-[#1c1c1c] rounded-full overflow-hidden border border-[#282828]">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: "37%" }} />
              </div>
            </section>

            {/* 5. UNLOCK SECTION */}
            <section className="space-y-3">
              <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest font-bold block">
                Complete this mission to unlock
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { name: "Distributed Upload Service", icon: Layers },
                  { name: "AI Deep Review", icon: Bot },
                  { name: "Performance Dashboard", icon: BarChart3 },
                  { name: "Recruiter Profile", icon: ShieldCheck },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-[#111111] border border-[#232323] hover:border-emerald-500/40 p-4 rounded-2xl space-y-2 text-center transition-all hover:-translate-y-0.5 group cursor-pointer"
                    >
                      <div className="h-10 w-10 rounded-xl bg-zinc-950 border border-[#232323] flex items-center justify-center text-zinc-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30 mx-auto transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-mono text-zinc-300 block leading-snug group-hover:text-zinc-100">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 6. PROOF OF WORK PORTFOLIO CARDS */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#232323] pb-3">
                <span className="font-mono text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Proof-of-Work Portfolio Entries
                </span>
                <span className="font-mono text-xs text-zinc-500">Verified Artifacts</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Verified Card */}
                <div className="bg-[#111111] border border-emerald-500/30 p-5 rounded-2xl space-y-3 hover:border-emerald-500/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                      VERIFIED
                    </span>
                    <span className="font-mono text-xs text-emerald-400 font-bold">1.2ms Latency</span>
                  </div>

                  <div>
                    <h5 className="font-display text-sm font-bold text-zinc-100">API Rate Limiter</h5>
                    <p className="text-[11px] text-zinc-400 mt-1 font-sans">Redis Lua atomic token bucket handling 10,000 req/s.</p>
                  </div>

                  <div className="pt-2 border-t border-[#232323] flex items-center justify-between font-mono text-[11px] text-zinc-400">
                    <span>AI Score: <strong className="text-emerald-400">93</strong></span>
                    <span className="text-zinc-500">Public Link ✓</span>
                  </div>
                </div>

                {/* In Progress Card */}
                <div className="bg-[#111111] border border-amber-500/30 p-5 rounded-2xl space-y-3 hover:border-amber-500/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">
                      IN PROGRESS
                    </span>
                    <span className="font-mono text-xs text-amber-400 font-bold">48% Complete</span>
                  </div>

                  <div>
                    <h5 className="font-display text-sm font-bold text-zinc-100">Notification Service</h5>
                    <p className="text-[11px] text-zinc-400 mt-1 font-sans">BullMQ queue dispatching 1,000,000 notifications.</p>
                  </div>

                  <div className="pt-2 border-t border-[#232323] flex items-center justify-between font-mono text-[11px] text-zinc-400">
                    <span>Current Step: <strong className="text-amber-400">3 of 8</strong></span>
                    <span className="text-amber-400">In Review</span>
                  </div>
                </div>

                {/* Locked Card */}
                <div className="bg-[#111111] border border-purple-500/30 p-5 rounded-2xl space-y-3 opacity-80 hover:opacity-100 transition-opacity">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 font-bold flex items-center gap-1">
                      <Lock className="h-3 w-3" /> LOCKED
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">Mission 3</span>
                  </div>

                  <div>
                    <h5 className="font-display text-sm font-bold text-zinc-100">Recommendation Engine</h5>
                    <p className="text-[11px] text-zinc-400 mt-1 font-sans">Vector embeddings &amp; cosine similarity ranking.</p>
                  </div>

                  <div className="pt-2 border-t border-[#232323] flex items-center justify-between font-mono text-[11px] text-purple-400">
                    <span>Unlock: Complete Mission 2</span>
                  </div>
                </div>

              </div>
            </section>

          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: SENIOR AI COACH & ACTIVITY (4 Cols) */}
          {/* ========================================================================= */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* 1. SENIOR AI COACH CARD (Feels Alive) */}
            <section className="bg-[#111111] border border-amber-500/30 p-6 rounded-3xl space-y-4 relative overflow-hidden shadow-xl">
              <div className="flex items-center justify-between border-b border-[#232323] pb-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="h-10 w-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-mono font-bold text-sm">
                      AI
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-[#111111] animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-zinc-100">Senior AI Coach</h4>
                    <span className="text-[10px] font-mono text-emerald-400 block">ONLINE • Socratic Mentor</span>
                  </div>
                </div>

                <span className="font-mono text-[10px] text-zinc-500 bg-[#090909] px-2 py-0.5 rounded border border-[#232323]">
                  v2.4
                </span>
              </div>

              {/* Streaming Typewriter Text Container */}
              <div className="bg-[#090909] p-4 rounded-2xl border border-[#232323] space-y-2">
                <span className="font-mono text-[10px] text-zinc-500 block uppercase">Personalized Insight</span>
                <p className="text-xs font-sans text-amber-200 leading-relaxed min-h-[50px]">
                  "{aiTypedText}"
                  <span className="inline-block w-1.5 h-3.5 bg-amber-400 ml-1 animate-pulse" />
                </p>
              </div>

              <button
                onClick={handleResume}
                className="w-full h-11 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs rounded-xl transition-all cursor-pointer border-none flex items-center justify-center gap-2"
              >
                <Bot className="h-4 w-4" />
                <span>Chat with AI Coach →</span>
              </button>
            </section>

            {/* 2. RECENT WINS TIMELINE */}
            <section className="bg-[#111111] border border-[#232323] p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between border-b border-[#232323] pb-3">
                <span className="font-mono text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-2">
                  <Activity className="h-4 w-4 text-emerald-400" />
                  Recent Engineering Wins
                </span>
                <span className="font-mono text-xs text-zinc-500">Timeline</span>
              </div>

              <div className="space-y-3">
                {[
                  { title: "Redis Connection Established", time: "2h ago", icon: CheckCircle2 },
                  { title: "Step 2 Completed", time: "Yesterday", icon: CheckCircle2 },
                  { title: "AI Understanding Score 91%", time: "Yesterday", icon: Sparkles },
                  { title: "Concurrency Quiz Passed", time: "Yesterday", icon: CheckCircle2 },
                  { title: "14 Commits Logged", time: "Yesterday", icon: Code2 },
                ].map((w, idx) => {
                  const Icon = w.icon;
                  return (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#090909] border border-[#232323] text-xs font-mono">
                      <div className="flex items-center gap-2.5 text-zinc-200">
                        <Icon className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>{w.title}</span>
                      </div>
                      <span className="text-[10px] text-zinc-500">{w.time}</span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. WEEKLY BUILDER STREAK CALENDAR */}
            <section className="bg-[#111111] border border-[#232323] p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between border-b border-[#232323] pb-3">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-amber-500 fill-amber-500/20" />
                  <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-wider">
                    Weekly Builder Streak
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-zinc-100">🔥 4 Days</span>
              </div>

              {/* Day Pills */}
              <div className="grid grid-cols-7 gap-2 text-center font-mono text-xs">
                {days.map((d, i) => (
                  <div key={i} className="space-y-1.5">
                    <span className="text-[10px] text-zinc-500 block uppercase">{d.day}</span>
                    <div
                      className={`h-9 w-full rounded-xl flex items-center justify-center font-bold transition-all ${
                        d.status === "completed"
                          ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                          : d.status === "today"
                          ? "bg-amber-500 border border-amber-400 text-zinc-950 ring-2 ring-amber-500/40"
                          : "bg-[#090909] border border-[#232323] text-zinc-600"
                      }`}
                    >
                      {d.status === "completed" ? "✓" : d.status === "today" ? "★" : "•"}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[11px] font-mono text-zinc-400 text-center pt-1">
                You're ahead of <strong className="text-amber-400">74% of builders</strong> this week.
              </p>
            </section>

            {/* 4. COMMUNITY ENGINEERING FEED */}
            <section className="bg-[#111111] border border-[#232323] p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between border-b border-[#232323] pb-3">
                <span className="font-mono text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-2">
                  <Users className="h-4 w-4 text-amber-400" />
                  Builders Today
                </span>
                <span className="font-mono text-xs text-zinc-500">Live Achievements</span>
              </div>

              <div className="space-y-2.5 text-xs font-sans">
                {[
                  { text: "Rahul completed Notification Service", time: "10m ago" },
                  { text: "Priya published first Proof of Work", time: "24m ago" },
                  { text: "Aman unlocked Distributed Cache", time: "1h ago" },
                ].map((feed, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#090909] border border-[#232323] flex items-center justify-between">
                    <span className="text-zinc-300">{feed.text}</span>
                    <span className="font-mono text-[10px] text-zinc-500">{feed.time}</span>
                  </div>
                ))}
              </div>

              <button className="w-full h-9 bg-[#090909] hover:bg-[#181818] border border-[#232323] rounded-xl text-xs font-mono text-zinc-300 transition-all cursor-pointer">
                View Leaderboard →
              </button>
            </section>

          </div>

        </div>

      </div>

    </div>
  );
}
