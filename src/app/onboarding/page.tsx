"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import OnboardingHeader from "@/components/onboarding/OnboardingHeader";
import StepWelcome from "@/components/onboarding/StepWelcome";
import StepTimeline from "@/components/onboarding/StepTimeline";
import StepRolesExplorer from "@/components/onboarding/StepRolesExplorer";
import StepDirectionSelect from "@/components/onboarding/StepDirectionSelect";
import StepMissionsZero, { ProductionMissionItem } from "@/components/onboarding/StepMissionsZero";
import StepMissionBrief from "@/components/onboarding/StepMissionBrief";

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // Onboarding state
  const [direction, setDirection] = useState("backend");
  const [selectedMission, setSelectedMission] = useState<ProductionMissionItem>({
    id: "api-rate-limiter",
    title: "API Rate Limiter",
    difficulty: "Foundational",
    stars: "★",
    duration: "4-6 Hours",
    companies: ["Stripe", "Cloudflare", "GitHub"],
    skills: ["Redis", "Concurrency", "Caching"],
    tech: ["Go / Node.js", "Redis", "System Design"],
    recruiterVerification: "Verifies sliding-window concurrency handling & sub-5ms P99 rate limiting.",
    problem: "Millions of requests hit an API every minute. Without protection, servers crash and customers experience downtime. Your job: Build a system that decides who gets access, who waits, and who gets blocked.",
  });

  const nextStep = () => {
    if (currentStep < 6) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const launchWorkspace = () => {
    router.push("/workspace");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col font-sans antialiased">
      {/* Header & Step Progress Bar */}
      <OnboardingHeader
        currentStep={currentStep}
        totalSteps={6}
        onBack={prevStep}
      />

      {/* Main Container */}
      <main className="flex-1 flex flex-col justify-center items-center p-6 sm:p-10 my-auto">
        <div className="w-full max-w-3xl py-6">
          
          {currentStep === 1 && (
            <StepWelcome onNext={nextStep} />
          )}

          {currentStep === 2 && (
            <StepTimeline onNext={nextStep} />
          )}

          {currentStep === 3 && (
            <StepRolesExplorer onNext={nextStep} />
          )}

          {currentStep === 4 && (
            <StepDirectionSelect
              selectedDirection={direction}
              onNext={(dir) => {
                setDirection(dir);
                nextStep();
              }}
            />
          )}

          {currentStep === 5 && (
            <StepMissionsZero
              selectedMissionId={selectedMission.id}
              onNext={(mission) => {
                setSelectedMission(mission);
                nextStep();
              }}
            />
          )}

          {currentStep === 6 && (
            <StepMissionBrief
              mission={selectedMission}
              onBeginBuilding={launchWorkspace}
            />
          )}

        </div>
      </main>
    </div>
  );
}
