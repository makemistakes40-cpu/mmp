"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import OnboardingHeader from "@/components/onboarding/OnboardingHeader";
import StepMissionDiscovery, { HUMAN_MISSIONS, HumanMission } from "@/components/onboarding/StepMissionDiscovery";
import StepProblemAndAnalogy from "@/components/onboarding/StepProblemAndAnalogy";
import StepConceptAndTech from "@/components/onboarding/StepConceptAndTech";
import StepArchitectureFlow from "@/components/onboarding/StepArchitectureFlow";
import StepCoachAndSandboxPrep from "@/components/onboarding/StepCoachAndSandboxPrep";

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStage, setCurrentStage] = useState(1);

  // State management for chosen learning mission
  const [selectedMission, setSelectedMission] = useState<HumanMission>(HUMAN_MISSIONS[0]);

  // Load saved state on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("makemistakes_learning_profile");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.selectedMission) setSelectedMission(parsed.selectedMission);
      }
    } catch (e) {
      console.warn("Could not read stored learning profile", e);
    }
  }, []);

  const saveState = (mission: HumanMission) => {
    try {
      localStorage.setItem("makemistakes_learning_profile", JSON.stringify({
        selectedMission: mission,
        updatedAt: new Date().toISOString(),
      }));
    } catch (e) {
      console.warn("Failed to write learning state", e);
    }
  };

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

  const launchWorkspace = () => {
    saveState(selectedMission);
    router.push("/workspace");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col font-sans antialiased selection:bg-amber-500/20 selection:text-zinc-50">
      {/* Header & Step Progress Bar */}
      <OnboardingHeader
        currentStep={currentStage}
        totalSteps={5}
        onBack={prevStage}
      />

      {/* Main Learning Stage Renderer */}
      <main className="flex-1 flex flex-col justify-center items-center p-6 sm:p-10 my-auto">
        <div className="w-full max-w-4xl py-4">
          
          {/* Stage 1 & 2: Mission Discovery & Story */}
          {currentStage === 1 && (
            <StepMissionDiscovery
              selectedMissionId={selectedMission.id}
              onNext={(mission) => {
                setSelectedMission(mission);
                saveState(mission);
                nextStage();
              }}
            />
          )}

          {/* Stage 3 & 4: Problem Understanding & Analogies */}
          {currentStage === 2 && (
            <StepProblemAndAnalogy onNext={nextStage} />
          )}

          {/* Stage 5 & 6: Solution Concept & Technology Reveal */}
          {currentStage === 3 && (
            <StepConceptAndTech onNext={nextStage} />
          )}

          {/* Stage 7: Architecture Flow Visualizer */}
          {currentStage === 4 && (
            <StepArchitectureFlow onNext={nextStage} />
          )}

          {/* Stage 8 & 9: Senior AI Coach & Sandbox Preparation */}
          {currentStage === 5 && (
            <StepCoachAndSandboxPrep onEnterWorkspace={launchWorkspace} />
          )}

        </div>
      </main>
    </div>
  );
}


