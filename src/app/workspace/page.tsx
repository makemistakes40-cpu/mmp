"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Monitor, AlertCircle, Layers } from "lucide-react";

import WorkspaceHeader from "@/components/workspace/WorkspaceHeader";
import MissionProgress from "@/components/workspace/MissionProgress";
import ProblemDescription from "@/components/workspace/ProblemDescription";
import AIExplanation from "@/components/workspace/AIExplanation";
import CodeEditor from "@/components/workspace/CodeEditor";
import TerminalPanel from "@/components/workspace/TerminalPanel";
import PreviewPanel from "@/components/workspace/PreviewPanel";
import RunTestsButton from "@/components/workspace/RunTestsButton";

import MissionSteps from "@/components/workspace/MissionSteps";
import AICoachPanel from "@/components/workspace/AICoachPanel";
import HintPanel from "@/components/workspace/HintPanel";
import ResourcesPanel from "@/components/workspace/ResourcesPanel";
import FileExplorer from "@/components/workspace/FileExplorer";
import SubmitStepButton from "@/components/workspace/SubmitStepButton";

import SuccessDialog from "@/components/workspace/SuccessDialog";
import FailureDialog from "@/components/workspace/FailureDialog";
import SettingsModal from "@/components/workspace/SettingsModal";
import KeyboardShortcutsModal from "@/components/workspace/KeyboardShortcutsModal";
import VerificationModal from "@/components/verification/VerificationModal";

import { saveActiveSession, getActiveSession } from "@/lib/session";

export default function WorkspacePage() {
  // State
  const [missionTitle, setMissionTitle] = useState("API Rate Limiter");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [workspaceStep, setWorkspaceStep] = useState(3);
  const [totalSteps, setTotalSteps] = useState(8);
  const [timeRemaining, setTimeRemaining] = useState("1h 52m");

  const [activeFile, setActiveFile] = useState("limiter.ts");
  const [editorFontSize, setEditorFontSize] = useState(14);
  const [keymap, setKeymap] = useState<"vscode" | "vim">("vscode");
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [wordWrap, setWordWrap] = useState(true);

  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "idle">("saved");
  const [lastSavedText, setLastSavedText] = useState("Saved just now");

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isFailureOpen, setIsFailureOpen] = useState(false);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);

  const [isTestRunning, setIsTestRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testStatus, setTestStatus] = useState<"idle" | "running" | "passed" | "failed">("idle");
  const [testLogs, setTestLogs] = useState<string[]>([
    "$ npm test -- --spec=limiter.spec.ts",
    "✓ Redis client connection initialized (2ms)",
    "✓ Fixed window rate counter baseline check (4ms)",
    "● PASS: 2 unit tests completed in 142ms",
  ]);

  const [activeLeftTab, setActiveLeftTab] = useState<"editor" | "preview" | "problem">("editor");
  const [activeRightTab, setActiveRightTab] = useState<"coach" | "roadmap" | "hints" | "resources" | "files">("coach");

  const [recentMistakes, setRecentMistakes] = useState<string[]>([]);
  const [coachMessages, setCoachMessages] = useState<Array<{ sender: "user" | "coach"; text: string }>>([
    {
      sender: "coach",
      text: "Welcome to Step 3! We are building the HTTP middleware & sliding window evaluation in limiter.ts. Make sure your logic handles burst traffic atomically.",
    },
  ]);

  const starterCode: Record<string, string> = {
    "redis.ts": `import Redis from "ioredis";\n\nexport const redis = new Redis({\n  host: process.env.REDIS_HOST || "localhost",\n  port: 6379,\n  maxRetriesPerRequest: 3,\n});`,
    "limiter.ts": `import { redis } from "./redis";\n\nexport async function evaluateRateLimit(ip: string, limit = 10): Promise<boolean> {\n  const key = \`rate_limit:\${ip}\`;\n  const current = await redis.get(key);\n  if (current && parseInt(current) >= limit) {\n    return false;\n  }\n  await redis.incr(key);\n  return true;\n}`,
    "middleware.ts": `import { evaluateRateLimit } from "./limiter";\n\nexport async function rateLimitMiddleware(req: Request) {\n  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";\n  const allowed = await evaluateRateLimit(ip);\n  if (!allowed) {\n    return new Response("Too Many Requests", { status: 429 });\n  }\n  return null;\n}`,
    "docker-compose.yml": `version: '3.8'\nservices:\n  redis:\n    image: redis:7-alpine\n    ports:\n      - "6379:6379"`,
  };

  const [editorCode, setEditorCode] = useState<Record<string, string>>(starterCode);

  const files = [
    { name: "redis.ts", requiredStep: 1 },
    { name: "limiter.ts", requiredStep: 2 },
    { name: "middleware.ts", requiredStep: 3 },
    { name: "docker-compose.yml", requiredStep: 4 },
  ];

  // Load mission session on mount
  useEffect(() => {
    try {
      const session = getActiveSession();
      if (session) {
        if (session.missionTitle) setMissionTitle(session.missionTitle);
        if (session.currentStep) setWorkspaceStep(session.currentStep);
        if (session.activeFile) setActiveFile(session.activeFile);
        if (session.codeWritten && Object.keys(session.codeWritten).length > 0) {
          setEditorCode((prev) => ({ ...prev, ...session.codeWritten }));
        }
        if (session.aiMessages && session.aiMessages.length > 0) {
          setCoachMessages(session.aiMessages);
        }
      }
    } catch (e) {
      console.warn("Could not parse saved session", e);
    }
  }, []);

  // Keyboard shortcut listeners (Cmd+Enter, Cmd+Shift+S, Cmd+S)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        handleRunTests();
      } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === "S" || e.key === "s")) {
        e.preventDefault();
        handleSubmitStep();
      } else if ((e.metaKey || e.ctrlKey) && (e.key === "s" || e.key === "S")) {
        e.preventDefault();
        triggerAutosave();
      } else if (e.key === "?") {
        setIsShortcutsOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editorCode, workspaceStep, activeFile]);

  const triggerAutosave = () => {
    setSaveStatus("saving");
    saveActiveSession({
      missionTitle,
      currentStep: workspaceStep,
      totalSteps,
      activeFile,
      codeWritten: editorCode,
      aiMessages: coachMessages,
    });
    setTimeout(() => {
      setSaveStatus("saved");
      setLastSavedText("Saved 1s ago");
    }, 600);
  };

  const handleCodeChange = (fileName: string, newCode: string) => {
    setEditorCode((prev) => ({ ...prev, [fileName]: newCode }));
    triggerAutosave();
  };

  const handleResetFile = (fileName: string) => {
    if (starterCode[fileName]) {
      setEditorCode((prev) => ({ ...prev, [fileName]: starterCode[fileName] }));
      triggerAutosave();
    }
  };

  const handleRunTests = () => {
    setIsTestRunning(true);
    setTestStatus("running");
    setTestLogs((prev) => [...prev, `$ npm test -- --file=${activeFile}`, "Executing assertion suite..."]);

    setTimeout(() => {
      setIsTestRunning(false);
      setTestStatus("passed");
      setTestLogs([
        "$ npm test -- --spec=limiter.spec.ts",
        "✓ Redis client connection initialized (2ms)",
        "✓ Fixed window rate counter baseline check (4ms)",
        "✓ Sliding window Lua script evaluation under burst (12ms)",
        "✓ HTTP 429 Throttle Headers assertions (18ms)",
        "==================================================",
        "● PASS: All 4 test cases passed in 142ms",
      ]);
    }, 1200);
  };

  const handleSubmitStep = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsVerificationOpen(true);
    }, 800);
  };

  const handleVerificationSuccess = () => {
    setIsVerificationOpen(false);
    setIsSuccessOpen(true);
  };

  const handleContinueNextStep = () => {
    setIsSuccessOpen(false);
    const nextStep = Math.min(totalSteps, workspaceStep + 1);
    setWorkspaceStep(nextStep);
    if (nextStep === 4) {
      setActiveFile("docker-compose.yml");
    }
    setCoachMessages((prev) => [
      ...prev,
      {
        sender: "coach",
        text: `Congratulations on completing Step ${workspaceStep}! Step ${nextStep} is now unlocked.`,
      },
    ]);
  };

  const handleSendMessage = (msg: string) => {
    setCoachMessages((prev) => [...prev, { sender: "user", text: msg }]);
    setTimeout(() => {
      setCoachMessages((prev) => [
        ...prev,
        {
          sender: "coach",
          text: `Great question regarding "${msg.slice(0, 35)}...". In ${activeFile}, remember to focus on atomic single-operation Redis evaluation so no race conditions bypass the throttle limit.`,
        },
      ]);
    }, 1000);
  };

  const progressPercent = Math.round((workspaceStep / totalSteps) * 100);

  return (
    <div className="h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans antialiased overflow-hidden select-none">
      
      {/* Mobile Read-only Warning Banner */}
      <div className="md:hidden bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 text-amber-400 font-mono text-xs flex items-center gap-2">
        <Monitor className="h-4 w-4 shrink-0 text-amber-400" />
        <span>MakeMistakes Workspace is optimized for Desktop. Mobile is available in preview mode.</span>
      </div>

      {/* Header */}
      <WorkspaceHeader
        missionTitle={missionTitle}
        difficulty={difficulty}
        currentStep={workspaceStep}
        totalSteps={totalSteps}
        progressPercent={progressPercent}
        timeRemaining={timeRemaining}
        saveStatus={saveStatus}
        lastSavedText={lastSavedText}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
      />

      {/* Progress Metric Bar */}
      <MissionProgress
        missionTitle={missionTitle}
        currentStep={workspaceStep}
        totalSteps={totalSteps}
        progressPercent={progressPercent}
        estimatedTime={timeRemaining}
      />

      {/* MAIN 70% / 30% SPLIT DESKTOP WORKSPACE */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden p-3 gap-3">
        
        {/* ========================================================================= */}
        {/* LEFT COLUMN (70%) - Problem, AI Explanation, Editor, Terminal, Preview, Tests */}
        {/* ========================================================================= */}
        <section className="w-full lg:w-[70%] flex flex-col gap-3 overflow-y-auto pr-1">
          
          {/* Problem Overview & AI Explanation */}
          <ProblemDescription
            stepTitle={`Step ${workspaceStep} of ${totalSteps}: Implement Sliding Window Throttle`}
            problemText="High-traffic public endpoints are experiencing micro-burst surges up to 100,000 req/min, overwhelming downstream PostgreSQL connection pools."
            businessImpact="$45k/min revenue loss during database pool starvation."
            technicalChallenge="Implement atomic sliding-window log rate limiting in Redis with sub-5ms SLA."
            expectedOutcome="Return HTTP 429 Too Many Requests with headers X-RateLimit-Limit & X-RateLimit-Remaining."
          />

          <AIExplanation
            what="Building atomic rate evaluation middleware that tracks IP request frequencies."
            why="Prevents single users or bots from exhausting database pools during traffic spikes."
            commonMistakes={[
              "Performing GET then INCR separately creates a race condition between concurrent threads.",
              "Forgetting to set TTL expiration leaves rate limit keys in Redis forever.",
            ]}
            whatNotToDo="Do NOT use in-memory Node.js variables to count requests—they don't sync across cluster replicas!"
          />

          {/* Left View Switcher Tabs (Editor / Preview) */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-1 font-mono text-xs">
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setActiveLeftTab("editor")}
                className={`px-3 py-1.5 rounded-t-lg font-bold transition-all cursor-pointer ${
                  activeLeftTab === "editor"
                    ? "bg-zinc-900 text-amber-400 border-t border-x border-zinc-800"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Code Editor ({activeFile})
              </button>

              <button
                onClick={() => setActiveLeftTab("preview")}
                className={`px-3 py-1.5 rounded-t-lg font-bold transition-all cursor-pointer ${
                  activeLeftTab === "preview"
                    ? "bg-zinc-900 text-amber-400 border-t border-x border-zinc-800"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Live Traffic Simulator & Preview
              </button>
            </div>
          </div>

          {/* Main Left Content Area */}
          {activeLeftTab === "editor" ? (
            <>
              <CodeEditor
                files={files}
                activeFile={activeFile}
                setActiveFile={setActiveFile}
                codeMap={editorCode}
                onCodeChange={handleCodeChange}
                onResetFile={handleResetFile}
                fontSize={editorFontSize}
                showLineNumbers={showLineNumbers}
                wordWrap={wordWrap}
                currentStep={workspaceStep}
              />

              <TerminalPanel
                logs={testLogs}
                onClearLogs={() => setTestLogs([])}
                onRunCustomCommand={(cmd) => {
                  setTestLogs((prev) => [...prev, `$ ${cmd}`, `Executed command '${cmd}' simulated output.`]);
                }}
              />
            </>
          ) : (
            <PreviewPanel step={workspaceStep} />
          )}

          {/* Run Tests Primary Action */}
          <RunTestsButton
            isRunning={isTestRunning}
            onRunTests={handleRunTests}
            testStatus={testStatus}
          />

        </section>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN (30%) - Roadmap, AI Coach, Hints, Docs, File Explorer, Submit */}
        {/* ========================================================================= */}
        <aside className="w-full lg:w-[30%] flex flex-col gap-3 overflow-y-auto pl-1">
          
          {/* Right Navigation Switcher */}
          <div className="flex items-center space-x-1 border-b border-zinc-800 pb-1 font-mono text-[11px] overflow-x-auto">
            <button
              onClick={() => setActiveRightTab("coach")}
              className={`px-2.5 py-1 rounded-t-lg font-bold cursor-pointer transition-all ${
                activeRightTab === "coach"
                  ? "bg-zinc-900 text-amber-400 border-t border-x border-zinc-800"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              AI Coach
            </button>

            <button
              onClick={() => setActiveRightTab("roadmap")}
              className={`px-2.5 py-1 rounded-t-lg font-bold cursor-pointer transition-all ${
                activeRightTab === "roadmap"
                  ? "bg-zinc-900 text-amber-400 border-t border-x border-zinc-800"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Roadmap
            </button>

            <button
              onClick={() => setActiveRightTab("hints")}
              className={`px-2.5 py-1 rounded-t-lg font-bold cursor-pointer transition-all ${
                activeRightTab === "hints"
                  ? "bg-zinc-900 text-amber-400 border-t border-x border-zinc-800"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Hints
            </button>

            <button
              onClick={() => setActiveRightTab("resources")}
              className={`px-2.5 py-1 rounded-t-lg font-bold cursor-pointer transition-all ${
                activeRightTab === "resources"
                  ? "bg-zinc-900 text-amber-400 border-t border-x border-zinc-800"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Docs
            </button>

            <button
              onClick={() => setActiveRightTab("files")}
              className={`px-2.5 py-1 rounded-t-lg font-bold cursor-pointer transition-all ${
                activeRightTab === "files"
                  ? "bg-zinc-900 text-amber-400 border-t border-x border-zinc-800"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Files
            </button>
          </div>

          {/* Tab Content Display */}
          {activeRightTab === "coach" && (
            <AICoachPanel
              currentStep={workspaceStep}
              activeFile={activeFile}
              code={editorCode[activeFile] || ""}
              recentMistakes={recentMistakes}
              onRequestHint={() => setActiveRightTab("hints")}
              messages={coachMessages}
              onSendMessage={handleSendMessage}
            />
          )}

          {activeRightTab === "roadmap" && (
            <MissionSteps
              currentStep={workspaceStep}
              totalSteps={totalSteps}
              onSelectStep={(stepId) => setWorkspaceStep(stepId)}
            />
          )}

          {activeRightTab === "hints" && (
            <HintPanel currentStep={workspaceStep} />
          )}

          {activeRightTab === "resources" && (
            <ResourcesPanel />
          )}

          {activeRightTab === "files" && (
            <FileExplorer
              files={files}
              activeFile={activeFile}
              onSelectFile={setActiveFile}
              currentStep={workspaceStep}
            />
          )}

          {/* Submit Step Primary Action */}
          <SubmitStepButton
            onSubmit={handleSubmitStep}
            isSubmitting={isSubmitting}
          />

        </aside>

      </main>

      {/* OVERLAY MODALS */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        fontSize={editorFontSize}
        setFontSize={setEditorFontSize}
        keymap={keymap}
        setKeymap={setKeymap}
        showLineNumbers={showLineNumbers}
        setShowLineNumbers={setShowLineNumbers}
        wordWrap={wordWrap}
        setWordWrap={setWordWrap}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <SuccessDialog
        isOpen={isSuccessOpen}
        stepNumber={workspaceStep}
        xpEarned={150}
        unlockedSkill="Atomic Redis Operations"
        nextObjective="Run 10,000 req/s Concurrency Stress Test in docker-compose.yml"
        onContinue={handleContinueNextStep}
      />

      <FailureDialog
        isOpen={isFailureOpen}
        failureReason="Non-atomic GET then INCR evaluation allowed race conditions during burst."
        commonMistake="Read-then-write anti-pattern without Redis Lua script atomicity."
        suggestedReading="Redis Docs: INCR & Lua Atomic Scripts"
        onRetry={() => setIsFailureOpen(false)}
        onAskAI={() => {
          setIsFailureOpen(false);
          setActiveRightTab("coach");
        }}
      />

      <VerificationModal
        isOpen={isVerificationOpen}
        code={editorCode[activeFile] || ""}
        activeFile={activeFile}
        stepTitle={`Step ${workspaceStep}: Rate Limiter Implementation`}
        onClose={() => setIsVerificationOpen(false)}
        onSuccessComplete={handleVerificationSuccess}
      />

    </div>
  );
}
