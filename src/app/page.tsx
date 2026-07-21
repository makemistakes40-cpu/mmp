import React from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import Problem from "@/components/sections/Problem";
import WhatIsMakeMistakes from "@/components/sections/WhatIsMakeMistakes";
import HowItWorks from "@/components/sections/HowItWorks";
import ProofOfWork from "@/components/sections/ProofOfWork";
import DashboardPreview from "@/components/sections/DashboardPreview";
import AICoach from "@/components/sections/AICoach";
import BuilderJourney from "@/components/sections/BuilderJourney";
import Recruiters from "@/components/sections/Recruiters";
import StudentProjects from "@/components/sections/StudentProjects";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col font-sans">
      {/* 1. Sticky Navigation */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="flex-grow flex flex-col">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Verification Stats Bar */}
        <SocialProof />

        {/* 4. Problem & Contrast Loop */}
        <Problem />

        {/* 5. What is MakeMistakes (Plain English Explanation) */}
        <WhatIsMakeMistakes />

        {/* 6. How MakeMistakes Works */}
        <HowItWorks />

        {/* 7. What is Proof of Work Matrix */}
        <ProofOfWork />

        {/* 8. Dashboard Workspace Preview */}
        <DashboardPreview />

        {/* 9. Socratic AI Coach */}
        <AICoach />

        {/* 10. Student Builder Timeline */}
        <BuilderJourney />

        {/* 11. Why Recruiters Care */}
        <Recruiters />

        {/* 12. Student Projects & Telemetry snaps */}
        <StudentProjects />

        {/* 13. FAQ */}
        <FAQ />

        {/* 14. Final CTA */}
        <CTA />
      </main>

      {/* 15. Footer */}
      <Footer />
    </div>
  );
}
