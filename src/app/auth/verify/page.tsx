"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { getOnboardingProfile } from "@/lib/onboardingStore";

export default function VerifyEmail() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[value.length - 1];
    }
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.some((digit) => !digit)) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setVerified(true);
      setTimeout(() => {
        const profile = getOnboardingProfile();
        if (profile.onboardingCompleted && (profile.mission1Completed || profile.mission0Completed)) {
          router.push("/dashboard");
        } else {
          router.push("/onboarding");
        }
      }, 1500);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-left">
        <span className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
          Verification Required
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Verify Your Account
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          We sent a 6-digit security code to your email address. Enter the code below to complete setup.
        </p>
      </div>

      {verified ? (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-3">
          <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto animate-bounce" />
          <h4 className="font-display font-semibold text-zinc-100 text-sm">Account Verified!</h4>
          <p className="text-xs text-zinc-400 font-sans">Redirecting to your builder workspace dashboard...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* 6 Digit PIN Input */}
          <div className="flex justify-between gap-2 my-4">
            {code.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => { inputsRef.current[idx] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="h-12 w-11 sm:w-12 rounded border border-zinc-800 bg-zinc-900/60 text-center font-mono text-lg font-bold text-zinc-100 outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={loading || code.some((digit) => !digit)}
            className="group flex h-10 w-full items-center justify-center gap-1.5 rounded bg-zinc-100 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none disabled:opacity-50"
          >
            <span>{loading ? "Verifying..." : "Verify Code & Continue"}</span>
            {!loading && <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />}
          </button>

          <div className="text-center font-sans text-xs text-zinc-500">
            Didn't get a code?{" "}
            <button
              type="button"
              className="text-amber-500 hover:text-amber-400 font-semibold bg-transparent border-none cursor-pointer p-0"
            >
              Resend Code
            </button>
          </div>

        </form>
      )}

      {/* Switcher Footer */}
      <div className="pt-4 border-t border-zinc-850 text-center text-xs text-zinc-400 font-sans">
        Need help?{" "}
        <Link href="/" className="text-zinc-300 hover:text-zinc-100 font-medium no-underline">
          Return to Landing Page
        </Link>
      </div>

    </div>
  );
}
