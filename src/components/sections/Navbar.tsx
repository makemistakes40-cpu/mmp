"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-zinc-800/40 bg-zinc-950/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded border border-amber-500 bg-amber-500/10 font-mono font-bold text-amber-500 text-xs">
              MM
            </div>
            <span className="font-semibold text-base text-zinc-100 tracking-tight font-display">
              MakeMistakes
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection("proof-of-work")}
              className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              Proof of Work
            </button>
            <button
              onClick={() => scrollToSection("ai-coach")}
              className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              AI Coach
            </button>
            <button
              onClick={() => scrollToSection("builder-journey")}
              className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              Builder Journey
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              FAQ
            </button>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-5">
            <Link
              href="/auth/recruiter/login"
              className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors no-underline"
            >
              Recruiter Access
            </Link>
            <Link
              href="/auth"
              className="group flex h-8 items-center justify-center gap-1.5 rounded bg-zinc-100 px-3.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-95 no-underline"
            >
              <span>Start Building Free</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="border-b border-zinc-800 bg-zinc-950 px-6 py-6 md:hidden animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-left text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors bg-transparent border-none p-0"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection("proof-of-work")}
              className="text-left text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors bg-transparent border-none p-0"
            >
              Proof of Work
            </button>
            <button
              onClick={() => scrollToSection("ai-coach")}
              className="text-left text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors bg-transparent border-none p-0"
            >
              AI Coach
            </button>
            <button
              onClick={() => scrollToSection("builder-journey")}
              className="text-left text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors bg-transparent border-none p-0"
            >
              Builder Journey
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-left text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors bg-transparent border-none p-0"
            >
              FAQ
            </button>
            <div className="h-px bg-zinc-850 my-1" />
            <Link
              href="/auth/recruiter/login"
              className="text-left text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors no-underline"
            >
              Recruiter Access
            </Link>
            <Link
              href="/auth"
              className="flex h-9 w-full items-center justify-center gap-1.5 rounded bg-zinc-100 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 no-underline"
            >
              Start Building Free
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
