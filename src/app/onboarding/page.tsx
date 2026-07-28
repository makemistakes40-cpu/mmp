"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  OnboardingHeader,
  StepWelcome,
  StepWhyMakeMistakesExists,
  StepMeetYourTeam,
  StepFirstProductChallenge,
  StepWhoAreYou,
  StepExperience,
  StepGoals,
  StepProductInterests,
  StepAIAssessment,
  StepBuildingJourney,
  StepEngineeringRoadmapMonths,
  StepMissionOne,
  CelebrationModal,
  AIAssessmentScores,
} from "@/components/onboarding";
import {
  getOnboardingProfile,
  saveOnboardingProfile,
  completeSprintOne,
} from "@/lib/onboardingStore";

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStage, setCurrentStage] = useState(1);
  const [isChecking, setIsChecking] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  // Profile Form State
  const [role, setRole] = useState("College Student");
  const [experience, setExperience] = useState("I've built college projects");
  const [goals, setGoals] = useState<string[]>(["Get My First Job", "Build Products Used By Thousands"]);
  const [interests, setInterests] = useState<string[]>(["AI SaaS", "Developer Tools", "Productivity"]);
  const [assessmentScores, setAssessmentScores] = useState<Partial<AIAssessmentScores>>({});

  // Check existing user status
  useEffect(() => {
    const profile = getOnboardingProfile();
    if (profile.foundingJourneyCompleted && (profile.sprint1Completed || profile.mission1Completed)) {
      router.push("/dashboard");
    } else {
      if (profile.whoAreYouRole) setRole(profile.whoAreYouRole);
      if (profile.productExperience) setExperience(profile.productExperience);
      if (profile.selectedGoals && profile.selectedGoals.length > 0) setGoals(profile.selectedGoals);
      if (profile.productInterests && profile.productInterests.length > 0) setInterests(profile.productInterests);
      if (profile.assessmentScores) setAssessmentScores(profile.assessmentScores);
      setIsChecking(false);
    }
  }, [router]);

  const nextStage = () => {
    if (currentStage < 12) {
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

  // Keyboard navigation for Backspace / Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key === "Backspace" || e.key === "Escape") {
        if (currentStage > 1 && currentStage < 12) {
          prevStage();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentStage]);

  const handleSprintOneComplete = () => {
    completeSprintOne(150, "Associate Product Engineer");
    setShowCelebration(true);
  };

  const handleEnterBuildOS = () => {
    setShowCelebration(false);
    router.push("/dashboard");
  };

  if (isChecking) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400 font-sans text-xs">
        Preparing your MakeMistakes Founding Journey experience...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col font-sans antialiased selection:bg-amber-500/20 selection:text-zinc-50">
      {/* Header & Step Progress Bar */}
      <OnboardingHeader
        currentStep={currentStage}
        totalSteps={12}
        onBack={prevStage}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col justify-center items-center p-4 sm:p-8 md:p-10 my-auto">
        <div className="w-full max-w-5xl py-4">
          {/* Step 1: Welcome */}
          {currentStage === 1 && <StepWelcome onNext={nextStage} />}

          {/* Step 2: Why MakeMistakes Exists */}
          {currentStage === 2 && <StepWhyMakeMistakesExists onNext={nextStage} />}

          {/* Step 3: Meet Your Team */}
          {currentStage === 3 && <StepMeetYourTeam onNext={nextStage} />}

          {/* Step 4: Product Thinking Challenge */}
          {currentStage === 4 && <StepFirstProductChallenge onNext={nextStage} />}

          {/* Step 5: Who Are You? */}
          {currentStage === 5 && (
            <StepWhoAreYou
              selectedRole={role}
              onNext={(selectedRole) => {
                setRole(selectedRole);
                saveOnboardingProfile({ whoAreYouRole: selectedRole });
                nextStage();
              }}
            />
          )}

          {/* Step 6: Experience */}
          {currentStage === 6 && (
            <StepExperience
              selectedExperience={experience}
              onNext={(selectedExp) => {
                setExperience(selectedExp);
                saveOnboardingProfile({ productExperience: selectedExp, experienceLevel: selectedExp });
                nextStage();
              }}
            />
          )}

          {/* Step 7: Your Mission */}
          {currentStage === 7 && (
            <StepGoals
              selectedGoals={goals}
              onNext={(selectedG) => {
                setGoals(selectedG);
                saveOnboardingProfile({ selectedGoals: selectedG });
                nextStage();
              }}
            />
          )}

          {/* Step 8: Product Interests */}
          {currentStage === 8 && (
            <StepProductInterests
              selectedInterests={interests}
              onNext={(selectedI) => {
                setInterests(selectedI);
                saveOnboardingProfile({ productInterests: selectedI, assignedProductTrack: selectedI[0] });
                nextStage();
              }}
            />
          )}

          {/* Step 9: Engineering Assessment */}
          {currentStage === 9 && (
            <StepAIAssessment
              onNext={(scores) => {
                setAssessmentScores(scores);
                saveOnboardingProfile({ assessmentScores: scores });
                nextStage();
              }}
            />
          )}

          {/* Step 10: Building Your Journey */}
          {currentStage === 10 && <StepBuildingJourney onNext={nextStage} />}

          {/* Step 11: Engineering Roadmap */}
          {currentStage === 11 && <StepEngineeringRoadmapMonths onNext={nextStage} />}

          {/* Step 12: Mission One / Sprint 1 Task 1 */}
          {currentStage === 12 && (
            <StepMissionOne onCompleteMission={handleSprintOneComplete} />
          )}
        </div>
      </main>

      {/* Sprint 1 Completion & Nova Reveal Celebration Modal */}
      <CelebrationModal
        isOpen={showCelebration}
        onContinue={handleEnterBuildOS}
        promotionRank="Associate Product Engineer"
        reputationEarned={150}
        streakCount={1}
      />
    </div>
  );
}
