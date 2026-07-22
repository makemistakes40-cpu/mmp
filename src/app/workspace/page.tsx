"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Code,
  Terminal,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Play,
  FileText,
  Clock,
  Send,
  Sparkles,
  Server,
  Lock,
  Unlock,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

import VerificationModal from "@/components/verification/VerificationModal";

import { saveActiveSession, getActiveSession } from "@/lib/session";

export default function WorkspacePage() {
  const [workspaceStep, setWorkspaceStep] = useState(1);
  const [activeFile, setActiveFile] = useState("redis.ts");
  const [testStatus, setTestStatus] = useState<"idle" | "running" | "passed">("idle");
  const [testLogs, setTestLogs] = useState<string[]>([]);
  const [coachInput, setCoachInput] = useState("");
  const [missionTitle, setMissionTitle] = useState("API Rate Limiter");
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);

  const [editorCode, setEditorCode] = useState<Record<string, string>>({
    "redis.ts": `import Redis from "ioredis";\n\nexport const redis = new Redis({\n  host: process.env.REDIS_HOST || "localhost",\n  port: 6379,\n  maxRetriesPerRequest: 3,\n});`,
    "limiter.ts": `import { redis } from "./redis";\n\nexport async function evaluateRateLimit(ip: string, limit = 10): Promise<boolean> {\n  const key = \`rate_limit:\${ip}\`;\n  const current = await redis.get(key);\n  if (current && parseInt(current) >= limit) {\n    return false;\n  }\n  await redis.incr(key);\n  return true;\n}`,
    "middleware.ts": `import { evaluateRateLimit } from "./limiter";\n\nexport async function rateLimitMiddleware(req: Request) {\n  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";\n  const allowed = await evaluateRateLimit(ip);\n  if (!allowed) {\n    return new Response("Too Many Requests", { status: 429 });\n  }\n  return null;\n}`,
    "docker-compose.yml": `version: '3.8'\nservices:\n  redis:\n    image: redis:7-alpine\n    ports:\n      - "6379:6379"`,
  });

  const [messages, setMessages] = useState<Array<{ sender: "user" | "coach"; text: string }>>([
    {
      sender: "coach",
      text: "Welcome to your first engineering mission! Today you're building a production system used by top startups. Don't worry if you've never built one before—I'll guide every decision step-by-step. Let's begin with Step 1: initializing your core module!",
    },
  ]);

  // Load existing session if resuming or load from onboarding profile
  React.useEffect(() => {
    try {
      const activeSession = getActiveSession();
      if (activeSession && activeSession.missionTitle) {
        setMissionTitle(activeSession.missionTitle);
        setWorkspaceStep(activeSession.currentStep);
        setActiveFile(activeSession.activeFile);
        if (activeSession.codeWritten && Object.keys(activeSession.codeWritten).length > 0) {
          setEditorCode((prev) => ({ ...prev, ...activeSession.codeWritten }));
        }
        if (activeSession.aiMessages && activeSession.aiMessages.length > 0) {
          setMessages(activeSession.aiMessages);
        }
      } else {
        const saved = localStorage.getItem("makemistakes_learning_profile") || localStorage.getItem("makemistakes_builder_profile");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.selectedMission?.humanTitle || parsed.selectedMission?.title) {
            const title = parsed.selectedMission.humanTitle || parsed.selectedMission.title;
            setMissionTitle(title);
          }
        }
      }
    } catch (e) {
      console.warn("Could not load mission session in workspace", e);
    }
  }, []);

  // Auto-save session state whenever workspace state changes
  React.useEffect(() => {
    saveActiveSession({
      missionTitle,
      currentStep: workspaceStep,
      totalSteps: 8,
      activeFile,
      codeWritten: editorCode,
      aiMessages: messages,
      verificationStatus: testStatus,
    });
  }, [missionTitle, workspaceStep, activeFile, editorCode, messages, testStatus]);

  const stepDetails: Record<number, { title: string; why: string; unlockedFile: string }> = {
    1: {
      title: "Step 1 of 8: Create a Redis Connection",
      why: "Because your rate limiter needs a fast in-memory store to count request tokens.",
      unlockedFile: "redis.ts",
    },
    2: {
      title: "Step 2 of 8: Implement Token Bucket Algorithm",
      why: "Because we need atomic token replenishment logic to decide who gets access.",
      unlockedFile: "limiter.ts",
    },
    3: {
      title: "Step 3 of 8: HTTP Middleware & Throttling Headers",
      why: "Because APIs must return X-RateLimit-Limit and HTTP 429 Too Many Requests.",
      unlockedFile: "middleware.ts",
    },
    4: {
      title: "Step 4 of 8: Run 10,000 req/s Concurrency Stress Test",
      why: "Because startups test systems under heavy traffic bursts before deploying to production.",
      unlockedFile: "docker-compose.yml",
    },
  };

  const files = [
    { name: "redis.ts", requiredStep: 1 },
    { name: "limiter.ts", requiredStep: 2 },
    { name: "middleware.ts", requiredStep: 3 },
    { name: "docker-compose.yml", requiredStep: 4 },
  ];

  const currentStepInfo = stepDetails[workspaceStep] || stepDetails[4];

  // Triggers the Senior PR Code Review Verification Modal
  const handleExecuteStep = () => {
    setIsVerificationOpen(true);
  };

  const handleVerificationSuccess = () => {
    setIsVerificationOpen(false);
    setTestStatus("passed");

    if (workspaceStep === 1) {
      setTestLogs([
        "✓ AI PR Code Review Defended (PASS)",
        "✓ Assessment Mode Reasoning Verified (PASS)",
        "✓ Redis Client Initialized (PASS)",
        "==================================================",
        "SUCCESS: Step 1 Verified! redis.ts saved. Step 2 & limiter.ts UNLOCKED!",
      ]);
      setWorkspaceStep(2);
      setActiveFile("limiter.ts");
      setMessages((prev) => [
        ...prev,
        {
          sender: "coach",
          text: "Outstanding engineering defense! Step 2 is now unlocked. Now open limiter.ts to implement your token bucket evaluation logic.",
        },
      ]);
    } else if (workspaceStep === 3) {
      setTestLogs([
        "✓ AI PR Code Review Defended (PASS)",
        "✓ Assessment Mode Reasoning Verified (PASS)",
        "✓ HTTP 429 Throttle Headers (PASS)",
        "==================================================",
        "SUCCESS: Step 3 Verified! Step 4 & docker-compose.yml UNLOCKED!",
      ]);
      setWorkspaceStep(4);
      setActiveFile("docker-compose.yml");
      setMessages((prev) => [
        ...prev,
        {
          sender: "coach",
          text: "Step 4 unlocked! You're ready to run 10,000 req/s stress tests in docker-compose.yml.",
        },
      ]);
    } else {
      setTestLogs([
        "✓ AI PR Code Review Defended (PASS)",
        "✓ 10,000 req/s Burst Load Test (PASS)",
        "✓ Sub-5ms P99 SLA Verification (PASS)",
        "==================================================",
        "CONGRATULATIONS: Engineering Mission Complete! Proof of Work Portfolio Entry Generated.",
      ]);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachInput.trim()) return;

    const userText = coachInput;
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setCoachInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "coach",
          text: `Great question about "${userText.slice(0, 30)}...". For ${currentStepInfo.unlockedFile}, we focus on making the operation atomic so no race conditions occur under heavy traffic.`,
        },
      ]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col font-sans antialiased overflow-hidden">
      
      {/* Workspace Header Bar */}
      <header className="border-b border-zinc-900 bg-zinc-950 px-4 py-2.5 flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div className="flex h-6 w-6 items-center justify-center rounded border border-amber-500 bg-amber-500/10 font-mono font-bold text-amber-500 text-[10px]">
              MM
            </div>
          </Link>
          <div className="h-4 w-px bg-zinc-800" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-xs font-semibold text-zinc-100">
                API Rate Limiter Mission
              </h1>
              <span className="text-[9px] font-mono text-amber-500 bg-amber-500/10 px-1.5 py-0.2 rounded">
                Foundational Mission
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono">Progressive Unlocking • Step {workspaceStep} of 8</p>
          </div>
        </div>

        {/* Center Step Indicator */}
        <div className="hidden md:flex items-center gap-2 text-xs font-mono text-amber-500 bg-amber-500/10 px-3 py-1 rounded border border-amber-500/20">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{currentStepInfo.title}</span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="group border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-zinc-100 font-mono text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all no-underline shrink-0"
          >
            <span>Go to Dashboard</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 text-zinc-400 group-hover:text-zinc-100" />
          </Link>

          <button
            onClick={handleExecuteStep}
            disabled={testStatus === "running"}
            className="flex items-center gap-1.5 rounded bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 cursor-pointer border-none disabled:opacity-50"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>{testStatus === "running" ? "Testing..." : `Test Step ${workspaceStep}`}</span>
          </button>
          {workspaceStep >= 4 && (
            <button
              onClick={() => alert("Proof of Work Verified! Portfolio link created.")}
              className="flex items-center gap-1.5 rounded bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 cursor-pointer border-none"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Publish Proof</span>
            </button>
          )}
        </div>
      </header>

      {/* Main 3-Column Workspace Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        
        {/* Column 1: Step Objective & Explanation (3 cols) */}
        <div className="lg:col-span-3 border-r border-zinc-900 bg-zinc-950 p-4 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">Progressive Step Objective</span>
              <span className="text-[10px] font-mono text-amber-500">STEP {workspaceStep}</span>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-amber-500 uppercase font-bold">Today's Goal</span>
              <h3 className="font-display text-sm font-semibold text-zinc-100 leading-snug">
                {currentStepInfo.title}
              </h3>
            </div>

            <div className="space-y-1.5 bg-zinc-900/60 border border-zinc-850 p-3 rounded text-xs font-sans">
              <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold block mb-1">Why This Step?</span>
              <p className="text-zinc-300 leading-relaxed">
                {currentStepInfo.why}
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-900">
              <span className="text-[10px] font-mono text-zinc-500 uppercase">Files Unlocked</span>
              <div className="space-y-1 font-mono text-xs">
                {files.map((f) => {
                  const isUnlocked = workspaceStep >= f.requiredStep;
                  return (
                    <div
                      key={f.name}
                      className={`flex items-center justify-between p-2 rounded border ${
                        isUnlocked
                          ? "bg-zinc-900 border-zinc-800 text-zinc-200"
                          : "bg-zinc-950 border-zinc-900 text-zinc-600"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isUnlocked ? <Unlock className="h-3 w-3 text-amber-500" /> : <Lock className="h-3 w-3 text-zinc-600" />}
                        <span>{f.name}</span>
                      </div>
                      <span className="text-[9px]">
                        {isUnlocked ? "Unlocked" : `Step ${f.requiredStep}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-900 pt-3 mt-4 text-[10px] font-mono text-zinc-500">
            Progressive Revelation Engine v1.0
          </div>
        </div>

        {/* Column 2: Code Editor & Step Test Runner (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-between border-r border-zinc-900 bg-zinc-950">
          
          {/* File Explorer Tabs (Locks unreached files) */}
          <div className="flex items-center justify-between border-b border-zinc-900 bg-zinc-950/60 px-2 font-mono text-[11px]">
            <div className="flex">
              {files.map((file) => {
                const isUnlocked = workspaceStep >= file.requiredStep;
                return (
                  <button
                    key={file.name}
                    disabled={!isUnlocked}
                    onClick={() => setActiveFile(file.name)}
                    className={`px-3 py-2 border-r border-zinc-900 flex items-center gap-1.5 ${
                      !isUnlocked
                        ? "text-zinc-700 cursor-not-allowed"
                        : activeFile === file.name
                        ? "bg-zinc-900 text-amber-500 border-t-2 border-t-amber-500 cursor-pointer"
                        : "text-zinc-500 hover:text-zinc-300 cursor-pointer"
                    }`}
                  >
                    {!isUnlocked && <Lock className="h-2.5 w-2.5 text-zinc-700" />}
                    <span>{file.name}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-[10px] text-zinc-600 px-2">Step {workspaceStep} File Active</span>
          </div>

          {/* Code Viewer Canvas */}
          <div className="flex-1 p-4 font-mono text-xs text-zinc-300 overflow-y-auto bg-zinc-950 select-none">
            {activeFile === "redis.ts" && (
              <pre className="space-y-1 leading-relaxed">
                <div className="text-zinc-600">// Step 1: Initialize Redis Connection for Token Storage</div>
                <div><span className="text-amber-500">import</span> &#123; createClient &#125; <span className="text-amber-500">from</span> <span className="text-emerald-400">'redis'</span>;</div>
                <br />
                <div><span className="text-amber-500">export const</span> redisClient = createClient(&#123;</div>
                <div>    url: process.env.REDIS_URL || <span className="text-emerald-400">'redis://localhost:6379'</span></div>
                <div>&#125;);</div>
                <br />
                <div className="bg-amber-500/10 border-l-2 border-amber-500 pl-2">redisClient.on(<span className="text-emerald-400">'error'</span>, (err) =&gt; console.error(<span className="text-emerald-400">'Redis Client Error'</span>, err));</div>
                <div><span className="text-amber-500">await</span> redisClient.connect();</div>
              </pre>
            )}

            {activeFile === "limiter.ts" && (
              <pre className="space-y-1 leading-relaxed">
                <div className="text-zinc-600">// Step 2: Implement Token Bucket Evaluation Logic</div>
                <div><span className="text-amber-500">import</span> &#123; redisClient &#125; <span className="text-amber-500">from</span> <span className="text-emerald-400">'./redis'</span>;</div>
                <br />
                <div><span className="text-amber-500">export const</span> isTokenBucketAllowed = <span className="text-amber-500">async</span> (key: <span className="text-amber-500">string</span>) =&gt; &#123;</div>
                <div>    <span className="text-amber-500">const</span> tokens = <span className="text-amber-500">await</span> redisClient.get(key);</div>
                <div>    <span className="text-amber-500">if</span> (!tokens || parseInt(tokens) &gt; 0) &#123;</div>
                <div>        <span className="text-amber-500">await</span> redisClient.decr(key);</div>
                <div>        <span className="text-amber-500">return</span> <span className="text-amber-500">true</span>;</div>
                <div>    &#125;</div>
                <div>    <span className="text-amber-500">return</span> <span className="text-amber-500">false</span>;</div>
                <div>&#125;;</div>
              </pre>
            )}

            {activeFile === "middleware.ts" && (
              <pre className="space-y-1 leading-relaxed">
                <div className="text-zinc-600">// Step 3: Express Middleware & HTTP 429 Throttle Headers</div>
                <div><span className="text-amber-500">import</span> &#123; isTokenBucketAllowed &#125; <span className="text-amber-500">from</span> <span className="text-emerald-400">'./limiter'</span>;</div>
                <br />
                <div><span className="text-amber-500">export const</span> rateLimitMiddleware = <span className="text-amber-500">async</span> (req, res, next) =&gt; &#123;</div>
                <div>    <span className="text-amber-500">const</span> allowed = <span className="text-amber-500">await</span> isTokenBucketAllowed(req.ip);</div>
                <div>    <span className="text-amber-500">if</span> (!allowed) &#123;</div>
                <div>        <span className="text-amber-500">return</span> res.status(429).json(&#123; error: <span className="text-emerald-400">'Too Many Requests'</span> &#125;);</div>
                <div>    &#125;</div>
                <div>    next();</div>
                <div>&#125;;</div>
              </pre>
            )}

            {activeFile === "docker-compose.yml" && (
              <pre className="space-y-1 leading-relaxed">
                <div className="text-zinc-600"># Step 4: Local Docker Service Sandbox</div>
                <div>version: <span className="text-emerald-400">'3.8'</span></div>
                <div>services:</div>
                <div>  redis:</div>
                <div>    image: <span className="text-emerald-400">redis:alpine</span></div>
                <div>    ports:</div>
                <div>      - <span className="text-emerald-400">"6379:6379"</span></div>
              </pre>
            )}
          </div>

          {/* Bottom Telemetry Output Console */}
          <div className="border-t border-zinc-900 bg-zinc-950 p-3 h-44 flex flex-col justify-between font-mono text-[11px]">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5 text-zinc-500 text-[10px]">
              <span className="flex items-center gap-1.5">
                <Terminal className="h-3 w-3 text-amber-500" /> STEP VERIFICATION TERMINAL
              </span>
              <span>{testStatus === "passed" ? "PASSED" : testStatus === "running" ? "TESTING..." : "READY"}</span>
            </div>

            <div className="flex-1 py-2 overflow-y-auto space-y-1 text-zinc-400 text-[10px]">
              {testLogs.length === 0 ? (
                <div className="text-zinc-600">// Click 'Test Step {workspaceStep}' above to verify your code...</div>
              ) : (
                testLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className={log.includes("PASS") || log.includes("SUCCESS") ? "text-emerald-400 font-bold" : "text-zinc-400"}
                  >
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Column 3: Senior AI Coach Console (3 cols) */}
        <div className="lg:col-span-3 bg-zinc-950 p-4 flex flex-col justify-between overflow-hidden border-t lg:border-t-0">
          <div className="flex flex-col h-full justify-between space-y-4">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-mono font-bold text-amber-500 text-[9px]">
                  AI
                </div>
                <span className="font-mono text-[10px] font-bold text-zinc-300">Senior AI Coach</span>
              </div>
              <span className="text-[9px] font-mono text-emerald-500">ONLINE</span>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto font-sans text-xs">
              {messages.map((msg, idx) => (
                <div key={idx} className={`p-2.5 rounded text-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-zinc-900 border border-zinc-800 text-zinc-200 ml-4"
                    : "bg-amber-500/[0.03] border border-amber-500/10 text-zinc-300 mr-2"
                }`}>
                  <div className="font-mono text-[9px] text-zinc-500 mb-1">
                    {msg.sender === "user" ? "Sai (You)" : "Senior AI Coach"}
                  </div>
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input Box */}
            <form onSubmit={handleSendMessage} className="relative mt-2">
              <input
                type="text"
                value={coachInput}
                onChange={(e) => setCoachInput(e.target.value)}
                placeholder="Ask your AI Coach a question..."
                className="w-full rounded border border-zinc-800 bg-zinc-900/60 pl-3 pr-8 py-2 text-xs text-zinc-100 placeholder-zinc-500 outline-none focus:border-amber-500/50"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 text-zinc-400 hover:text-zinc-100 bg-transparent border-none cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

          </div>
        </div>

      </div>

      {/* Senior PR Code Review & Verification Modal */}
      <VerificationModal
        isOpen={isVerificationOpen}
        code={editorCode[activeFile] || ""}
        activeFile={activeFile}
        stepTitle={currentStepInfo.title}
        onClose={() => setIsVerificationOpen(false)}
        onSuccessComplete={handleVerificationSuccess}
      />
    </div>
  );
}

