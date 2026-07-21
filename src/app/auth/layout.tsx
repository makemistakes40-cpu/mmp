import React from "react";
import Link from "next/link";
import BrandingPanel from "@/components/auth/BrandingPanel";

export const metadata = {
  title: "MakeMistakes — Authentication Hub",
  description: "Sign in or create your MakeMistakes builder or recruiter account.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans flex flex-col lg:flex-row antialiased">
      {/* Mobile Top Header */}
      <div className="lg:hidden flex items-center justify-between p-5 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div className="flex h-7 w-7 items-center justify-center rounded border border-amber-500 bg-amber-500/10 font-mono font-bold text-amber-500 text-xs">
            MM
          </div>
          <span className="font-semibold text-base text-zinc-100 tracking-tight font-display">
            MakeMistakes
          </span>
        </Link>
        <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">
          Builder Hub
        </span>
      </div>

      {/* Desktop Left Side Branding Panel */}
      <div className="w-full lg:w-5/12 xl:w-4/12 hidden lg:block shrink-0">
        <BrandingPanel />
      </div>

      {/* Right Side Form Content Canvas */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-10 md:p-12 min-h-[calc(100vh-65px)] lg:min-h-screen overflow-y-auto">
        <div className="w-full max-w-md my-auto py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
