"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Terminal, Code, Cpu, ShieldCheck, CheckCircle2, AlertTriangle, Eye, HelpCircle } from "lucide-react";

interface Step {
  id: string;
  label: string;
  title: string;
  icon: React.ComponentType<any>;
  details: string;
  visual: React.ReactNode;
}

export default function Hero() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const steps: Step[] = [
    {
      id: "idea",
      label: "Idea",
      title: "Real Startup Challenge",
      icon: HelpCircle,
      details: "Select a startup-inspired spec instead of a toy homework problem.",
      visual: (
        <div className="p-4 font-mono text-xs text-zinc-300 space-y-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-500 font-bold">CHALLENGE #04</span>
            <span className="text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded text-[10px]">Active</span>
          </div>
          <div className="text-sm font-semibold text-zinc-100 font-display">Distributed In-Memory Cache</div>
          <p className="text-zinc-400 leading-relaxed font-sans">
            Build a highly concurrent, thread-safe in-memory cache in Go. The system must replicate keys across nodes and maintain a sub-10ms SLA under heavy concurrent read-write loads.
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1 font-sans">
            <div className="bg-zinc-900 border border-zinc-800 p-2 rounded">
              <span className="block text-[10px] text-zinc-500 uppercase">Target Traffic</span>
              <span className="text-zinc-200 font-semibold font-mono">10,000 req/s</span>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-2 rounded">
              <span className="block text-[10px] text-zinc-500 uppercase">SLA Limit</span>
              <span className="text-zinc-200 font-semibold font-mono">&lt; 10ms</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "specification",
      label: "Specification",
      title: "Functional & Performance Specs",
      icon: Terminal,
      details: "Read the architectural specifications that determine compilation success.",
      visual: (
        <div className="p-4 font-mono text-xs text-zinc-300 space-y-2">
          <div className="text-zinc-500 font-semibold uppercase tracking-wider text-[10px]">Requirements Spec</div>
          <ul className="space-y-2 pt-1 font-sans">
            <li className="flex items-start gap-2">
              <span className="inline-block mt-1 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
              <span className="text-zinc-300">Implement eviction algorithm (LRU/LFU)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="inline-block mt-1 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
              <span className="text-zinc-300">Establish memory limits (Max 256MB)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="inline-block mt-1 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
              <span className="text-zinc-300">Implement thread-safe read/write operations</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="inline-block mt-1 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
              <span className="text-zinc-300">Survive concurrent request simulation</span>
            </li>
          </ul>
          <div className="border border-zinc-800 bg-zinc-950 p-2 rounded text-[10px] text-zinc-500 flex items-center justify-between">
            <span>SPECIFICATION REVISION 1.4</span>
            <span className="text-emerald-500">LOCKED</span>
          </div>
        </div>
      ),
    },
    {
      id: "build",
      label: "Build",
      title: "Write Real Code",
      icon: Code,
      details: "Develop locally in your favorite editor and push your solution.",
      visual: (
        <div className="font-mono text-xs text-zinc-300 h-full flex flex-col">
          <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-2 flex items-center justify-between text-[11px] text-zinc-400">
            <span>cache.go</span>
            <span className="text-[10px] text-zinc-650">Ln 42, Col 8</span>
          </div>
          <pre className="p-4 space-y-1 overflow-x-auto select-none bg-zinc-950 flex-grow">
            <div><span className="text-amber-500">func</span> (c *Cache) Get(key <span className="text-amber-500">string</span>) (<span className="text-amber-500">string</span>, <span className="text-amber-500">error</span>) &#123;</div>
            <div className="text-zinc-500">    // Sarah's initial unsafe implementation</div>
            <div className="bg-red-500/10 border-l-2 border-red-500 pl-2">    val := c.store[key]</div>
            <div>    <span className="text-amber-500">return</span> val, <span className="text-amber-500">nil</span></div>
            <div>&#125;</div>
          </pre>
        </div>
      ),
    },
    {
      id: "coach",
      label: "AI Coach Feedback",
      title: "Survive Code Review",
      icon: Cpu,
      details: "The coach doesn't hand you code. It asks questions to build your logic.",
      visual: (
        <div className="p-4 font-mono text-xs space-y-3">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-zinc-950">AI</span>
            <span className="text-zinc-300 font-semibold text-[11px]">Senior AI Coach</span>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-3 rounded text-zinc-350 leading-relaxed font-sans text-xs">
            "Your load test crashed with a <code className="font-mono text-red-400 bg-red-400/10 px-1 rounded text-[10px]">concurrent map read/write</code> panic. Go maps are not thread-safe. How can you synchronize access without creating a global bottleneck?"
          </div>
          <div className="flex justify-end font-sans">
            <span className="text-[10px] text-zinc-500">Coach suggested looking at: sync.RWMutex</span>
          </div>
        </div>
      ),
    },
    {
      id: "fix",
      label: "Fix Mistakes",
      title: "Iterative Refactoring",
      icon: Code,
      details: "Modify your architecture based on conceptual feedback.",
      visual: (
        <div className="font-mono text-xs text-zinc-300 h-full flex flex-col">
          <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-2 flex items-center justify-between text-[11px] text-zinc-400">
            <span>cache.go (Refactored)</span>
            <span className="text-emerald-500 text-[10px]">Unsaved changes</span>
          </div>
          <pre className="p-4 space-y-1 overflow-x-auto select-none bg-zinc-950 flex-grow">
            <div><span className="text-amber-500">func</span> (c *Cache) Get(key <span className="text-amber-500">string</span>) (<span className="text-amber-500">string</span>, <span className="text-amber-500">error</span>) &#123;</div>
            <div className="bg-emerald-500/10 border-l-2 border-emerald-500 pl-2">    c.mu.RLock()</div>
            <div className="bg-emerald-500/10 border-l-2 border-emerald-500 pl-2">    <span className="text-amber-500">defer</span> c.mu.RUnlock()</div>
            <div>    val := c.store[key]</div>
            <div>    <span className="text-amber-500">return</span> val, <span className="text-amber-500">nil</span></div>
            <div>&#125;</div>
          </pre>
        </div>
      ),
    },
    {
      id: "deploy",
      label: "Deploy",
      title: "Traffic Load Simulation",
      icon: Terminal,
      details: "Simulate extreme loads to verify that specs are successfully passed.",
      visual: (
        <div className="p-4 font-mono text-[11px] text-zinc-300 space-y-2 bg-zinc-950 h-full">
          <div className="text-zinc-500 uppercase tracking-wider text-[9px] border-b border-zinc-850 pb-1">Simulation Terminal</div>
          <div className="text-zinc-400">$ make test-concurrency</div>
          <div className="text-zinc-400">Running load simulation: 10,000 req/sec...</div>
          <div className="text-zinc-400">No race conditions detected.</div>
          <div className="flex items-center justify-between text-zinc-300 bg-zinc-900 border border-zinc-800 p-2 rounded">
            <span>Peak Throughput:</span>
            <span className="text-emerald-500 font-bold">10,400 req/s</span>
          </div>
          <div className="flex items-center justify-between text-zinc-300 bg-zinc-900 border border-zinc-800 p-2 rounded">
            <span>Latency SLA (P99):</span>
            <span className="text-emerald-500 font-bold">1.2ms</span>
          </div>
          <div className="text-emerald-500 flex items-center gap-1 font-semibold text-[10px]">
            <CheckCircle2 className="h-3 w-3" /> VERIFICATION PASSED
          </div>
        </div>
      ),
    },
    {
      id: "portfolio",
      label: "Proof of Work",
      title: "Verifiable Code Evidence",
      icon: ShieldCheck,
      details: "Graduate with a rich performance log instead of a basic PDF certificate.",
      visual: (
        <div className="p-4 space-y-3 font-sans text-xs">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="font-mono text-zinc-500 text-[10px]">BUILDER ID: #MM-8924</span>
            <span className="text-amber-500 font-mono text-[10px]">VERIFIED</span>
          </div>
          <div className="text-zinc-200">
            <div className="font-semibold text-sm text-zinc-100 font-display">Sarah Jenkins</div>
            <div className="text-[10px] text-zinc-500">Graduate Portfolio Profile</div>
          </div>
          <div className="space-y-1.5 font-mono text-[10px]">
            <div className="flex justify-between bg-zinc-900 px-2 py-1 rounded">
              <span className="text-zinc-500">Challenges Completed:</span>
              <span className="text-zinc-300 font-semibold">4/4 Startup Specs</span>
            </div>
            <div className="flex justify-between bg-zinc-900 px-2 py-1 rounded">
              <span className="text-zinc-500">Total Code Reviews:</span>
              <span className="text-zinc-300 font-semibold">28 Refactors</span>
            </div>
            <div className="flex justify-between bg-zinc-900 px-2 py-1 rounded">
              <span className="text-zinc-500">Max System Load:</span>
              <span className="text-emerald-500 font-semibold">12,000 req/s</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "recruiter",
      label: "Recruiter View",
      title: "Verifiable Credential",
      icon: Eye,
      details: "Recruiters drill down to see exact iterations, code reasoning, and logs.",
      visual: (
        <div className="p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
            <span className="text-[10px] font-mono text-zinc-500">RECRUITER VIEW</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-2.5 rounded text-zinc-300 leading-relaxed font-sans">
            "Recruiters see raw evidence: Sarah did 3 iterations to fix thread-safety and optimized latency down to 1.2ms under 10k req/s. Verified commit logs attached."
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-amber-500/80 bg-amber-500/5 border border-amber-500/10 px-2.5 py-1.5 rounded">
            <span>AUTHENTICITY GUARANTEED</span>
            <span>100% EVIDENCE</span>
          </div>
        </div>
      ),
    },
  ];

  // Auto-rotate steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStepIndex((prevIndex) => (prevIndex + 1) % steps.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const activeStep = steps[activeStepIndex];

  return (
    <section id="hero" className="relative flex min-h-[95vh] items-center justify-center overflow-hidden bg-zinc-950 pt-28 pb-16">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.03),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(63,63,70,0.02),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & CTA */}
          <div className="lg:col-span-6 flex flex-col text-left space-y-6">
            
            {/* Small Badge */}
            <div className="inline-flex">
              <span className="inline-flex items-center rounded border border-amber-500/20 bg-amber-500/5 px-2.5 py-0.5 text-xs font-mono font-medium text-amber-500">
                AI-powered Product Building Platform
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-50 leading-[1.08] max-w-xl">
              Build real startup products with AI coaching.
            </h1>

            {/* Subheadline */}
            <p className="text-zinc-400 font-sans text-sm sm:text-base md:text-lg leading-relaxed max-w-lg">
              Stop collecting certificates. Build startup-level products, receive conceptual guidance instead of auto-complete code, and graduate with a verified proof-of-work portfolio that recruiters can actually verify.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/auth"
                className="group flex h-10 items-center justify-center gap-1.5 rounded bg-zinc-100 px-5 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-95 no-underline"
              >
                <span>Start Building Free</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className="group flex h-10 items-center justify-center gap-1.5 rounded border border-zinc-800 bg-transparent px-5 text-xs font-semibold text-zinc-400 transition-all hover:border-zinc-700 hover:text-zinc-100 active:scale-95 cursor-pointer"
              >
                <Play className="h-3 w-3 fill-current text-zinc-400 group-hover:text-zinc-100" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Journey Simulator */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="w-full rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-1 backdrop-blur-sm shadow-2xl">
              
              {/* Card Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-zinc-750" />
                    <span className="h-2 w-2 rounded-full bg-zinc-750" />
                    <span className="h-2 w-2 rounded-full bg-zinc-750" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest pl-1">Journey Simulator</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                  {activeStepIndex + 1} / {steps.length}
                </span>
              </div>

              {/* Card Inner Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[300px]">
                
                {/* Steps Navigation list */}
                <div className="md:col-span-5 border-r border-zinc-800/80 py-2 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible shrink-0 scrollbar-none">
                  {steps.map((step, idx) => {
                    const Icon = step.icon;
                    const isActive = idx === activeStepIndex;
                    return (
                      <button
                        key={step.id}
                        onClick={() => setActiveStepIndex(idx)}
                        className={`flex items-center gap-2.5 px-4 py-2.5 text-left transition-all relative cursor-pointer border-none shrink-0 ${
                          isActive
                            ? "bg-zinc-900/60 text-amber-500 font-semibold"
                            : "text-zinc-500 hover:text-zinc-350"
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="absolute left-0 top-0 bottom-0 w-0.5 bg-amber-500 hidden md:block"
                          />
                        )}
                        <Icon className={`h-3.5 w-3.5 ${isActive ? "text-amber-500" : "text-zinc-500"}`} />
                        <span className="text-[11px] font-mono whitespace-nowrap">{step.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Display Panel */}
                <div className="md:col-span-7 flex flex-col justify-between bg-zinc-950/40 min-h-[220px]">
                  
                  {/* Step Active Card Content */}
                  <div className="flex-grow flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStep.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="h-full w-full"
                      >
                        {activeStep.visual}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Step Description Footer */}
                  <div className="bg-zinc-900/30 border-t border-zinc-800/80 p-3.5">
                    <div className="font-semibold text-zinc-200 text-xs font-display">
                      {activeStep.title}
                    </div>
                    <div className="text-[11px] text-zinc-400 font-sans mt-0.5 leading-relaxed">
                      {activeStep.details}
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
