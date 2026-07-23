"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  OnboardingHeader,
  StepWelcome,
  StepLearningPath,
  StepDiscovery,
  StepJourney,
  StepMissionZero,
} from "@/components/onboarding";
import {
  getOnboardingProfile,
  saveOnboardingProfile,
  completeOnboardingSteps,
} from "@/lib/onboardingStore";

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStage, setCurrentStage] = useState(1);
  const [selectedPath, setSelectedPath] = useState("🤖 AI Engineering");
  const [startingLevel, setStartingLevel] = useState("Explorer");
  const [isChecking, setIsChecking] = useState(true);

  // Load state & handle returning user check
  useEffect(() => {
    const profile = getOnboardingProfile();
    if (profile.onboardingCompleted && profile.mission0Completed) {
      router.push("/dashboard");
    } else {
      if (profile.selectedPath) setSelectedPath(profile.selectedPath);
      if (profile.startingLevel) setStartingLevel(profile.startingLevel);
      setCurrentStage(1);
      setIsChecking(false);
    }
  }, [router]);

  const nextStage = () => {
    if (currentStage < 5) {
      setCurrentStage((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevStage = () => {
    if (currentStage > 1) {
      setCurrentStage((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key === "Backspace" || e.key === "Escape") {
        if (currentStage > 1) {
          prevStage();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentStage]);

  const handleCompleteMissionZero = () => {
    router.push("/dashboard");
  };

  if (isChecking) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400 font-sans text-xs">
        Preparing your MakeMistakes journey...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col font-sans antialiased selection:bg-amber-500/20 selection:text-zinc-50">
      {/* Header & Step Progress Bar */}
      <OnboardingHeader
        currentStep={currentStage}
        totalSteps={5}
        onBack={prevStage}
      />

      {/* Main Learning Stage Renderer */}
      <main className="flex-1 flex flex-col justify-center items-center p-4 sm:p-8 md:p-10 my-auto">
        <div className="w-full max-w-5xl py-4">
          {/* Screen 1: Welcome to MakeMistakes */}
          {currentStage === 1 && <StepWelcome onNext={nextStage} />}

          {/* Screen 2: Choose Your Learning Path */}
          {currentStage === 2 && (
            <StepLearningPath
              selectedPath={selectedPath}
              onNext={(path) => {
                setSelectedPath(path);
                saveOnboardingProfile({ selectedPath: path });
                nextStage();
              }}
            />
          )}

          {/* Screen 3: Discover Your Starting Point */}
          {currentStage === 3 && (
            <StepDiscovery
              selectedLevel={startingLevel}
              onNext={(level) => {
                setStartingLevel(level);
                saveOnboardingProfile({ startingLevel: level });
                nextStage();
              }}
            />
          )}

          {/* Screen 4: Your Learning Journey */}
          {currentStage === 4 && (
            <StepJourney
              selectedPath={selectedPath}
              onNext={() => {
                completeOnboardingSteps({ selectedPath, startingLevel });
                nextStage();
              }}
            />
          )}

          {/* Screen 5: Mission 0 */}
          {currentStage === 5 && (
            <StepMissionZero
              onCompleteMission={handleCompleteMissionZero}
            />
          )}
        </div>
      </main>
    </div>
  );
}
