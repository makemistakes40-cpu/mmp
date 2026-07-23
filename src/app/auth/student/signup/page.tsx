"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, Lock, HelpCircle, ArrowRight, CheckCircle2, Shield } from "lucide-react";
import AuthInput from "@/components/auth/AuthInput";
import PasswordStrength from "@/components/auth/PasswordStrength";
import SocialButtons from "@/components/auth/SocialButtons";
import { resetOnboardingForNewUser } from "@/lib/onboardingStore";

export default function StudentSignup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreed: false,
  });

  const [showPhoneHelp, setShowPhoneHelp] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone) {
      newErrors.phone = "Mobile number is required";
    } else if (formData.phone.length < 8) {
      newErrors.phone = "Please enter a valid mobile number";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.agreed) {
      newErrors.agreed = "You must agree to the Terms & Privacy Policy";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    // Initialize fresh onboarding state for new user account
    resetOnboardingForNewUser();

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        router.push("/auth/verify");
      }, 1200);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 text-left">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">
            Student Registration
          </span>
          <Link href="/auth" className="text-xs font-mono text-zinc-500 hover:text-zinc-300 no-underline">
            Switch Role
          </Link>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50">
          Start Building Today
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
          Build real products. Learn through execution. Graduate with Proof-of-Work.
        </p>
      </div>

      {submitted ? (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-3">
          <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" />
          <h4 className="font-display font-semibold text-zinc-100 text-sm">Account Created Successfully</h4>
          <p className="text-xs text-zinc-400 font-sans">Redirecting to email verification...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <AuthInput
            label="Full Name"
            type="text"
            placeholder="Sarah Jenkins"
            icon={User}
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            error={errors.fullName}
            required
          />

          <AuthInput
            label="Email Address"
            type="email"
            placeholder="sarah@example.com"
            icon={Mail}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            required
          />

          {/* Phone Field with "Why do we ask?" callout */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-zinc-300 font-sans">
                Mobile Number <span className="text-amber-500">*</span>
              </label>
              <button
                type="button"
                onClick={() => setShowPhoneHelp(!showPhoneHelp)}
                className="flex items-center gap-1 text-[11px] text-amber-500 hover:text-amber-400 font-medium bg-transparent border-none cursor-pointer p-0"
              >
                <HelpCircle className="h-3 w-3" />
                <span>Why do we ask?</span>
              </button>
            </div>

            <AuthInput
              label=""
              type="tel"
              placeholder="+1 (555) 000-0000"
              icon={Phone}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              error={errors.phone}
              required
            />

            {showPhoneHelp && (
              <div className="bg-zinc-900/90 border border-zinc-800 p-3 rounded text-[11px] text-zinc-400 space-y-1 animate-in fade-in duration-200">
                <div className="font-semibold text-zinc-200 flex items-center gap-1">
                  <Shield className="h-3 w-3 text-amber-500" />
                  <span>Your Privacy Notice</span>
                </div>
                <p className="leading-relaxed">
                  We use your mobile number for important account updates, workshop invitations, challenge reminders, and onboarding support. We never spam.
                </p>
              </div>
            )}
          </div>

          {/* Password & Strength Meter */}
          <div className="space-y-2">
            <AuthInput
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              error={errors.password}
              required
            />
            <PasswordStrength password={formData.password} />
          </div>

          <AuthInput
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            icon={Lock}
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            error={
              errors.confirmPassword ||
              (formData.confirmPassword && formData.password !== formData.confirmPassword
                ? "Passwords do not match"
                : undefined)
            }
            required
          />

          {/* Checkbox */}
          <div className="space-y-1">
            <label className="flex items-start gap-2 text-xs text-zinc-400 font-sans cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formData.agreed}
                onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                className="mt-0.5 rounded border-zinc-800 bg-zinc-900 text-amber-500 focus:ring-0 h-3.5 w-3.5 shrink-0"
              />
              <span>
                I agree to the <span className="text-zinc-200 underline">Terms & Conditions</span> and{" "}
                <span className="text-zinc-200 underline">Privacy Policy</span>.
              </span>
            </label>
            {errors.agreed && <p className="text-[11px] text-red-400">{errors.agreed}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="group flex h-10 w-full items-center justify-center gap-1.5 rounded bg-zinc-100 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] cursor-pointer border-none mt-2 disabled:opacity-50"
          >
            <span>{loading ? "Creating Account..." : "Create My Account"}</span>
            {!loading && <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />}
          </button>

          {/* Google OAuth */}
          <SocialButtons label="Sign Up with Google" />

        </form>
      )}

      {/* Switcher Footer */}
      <div className="pt-4 border-t border-zinc-850 text-center text-xs text-zinc-400 font-sans">
        Already have an account?{" "}
        <Link href="/auth/student/login" className="text-amber-500 hover:text-amber-400 font-semibold no-underline">
          Sign In
        </Link>
      </div>

    </div>
  );
}
