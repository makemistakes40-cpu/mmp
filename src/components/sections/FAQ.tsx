"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Can beginners join?",
      answer: "No. If you have never written a line of code, we suggest learning basic syntax (variables, loops, functions) on free platforms first. We calibrate difficulty to junior developer level, but you must know basic programming concepts to start."
    },
    {
      question: "Do I need to know programming?",
      answer: "Yes, you need to understand core programming constructs in Go, Rust, TypeScript, or Python. MakeMistakes is designed for self-taught developers, boot camp graduates, and CS students who want to build real systems, not learn syntax from scratch."
    },
    {
      question: "Will the AI build the project for me?",
      answer: "Absolutely not. The AI Coach acts as a senior engineer. It analyzes your compiler errors and concurrency issues, explains the underlying concepts, and suggests debugging directions. It will never write or autocomplete code for you."
    },
    {
      question: "Do recruiters actually see this?",
      answer: "Yes. Recruiters log in to search our database of verified builders. Instead of resumes and generic certificates, they review your system performance metrics, commits trace, and debugging logs to make high-confidence hiring decisions."
    },
    {
      question: "How is this different from online courses?",
      answer: "Courses are passive. You watch videos, follow code-alongs, and copy-paste files. On MakeMistakes, you receive functional specs, write the code in your own local environment, face architectural failures under simulated load, and resolve them yourself."
    }
  ];

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative bg-zinc-950 py-24 border-b border-zinc-900">
      <div className="mx-auto max-w-3xl px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-amber-500 uppercase font-mono">
            QUESTIONS & ANSWERS
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl font-display mt-3">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion Stack */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-lg border border-zinc-900 bg-zinc-900/10 hover:border-zinc-800 transition-all overflow-hidden"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between px-6 py-4.5 text-left font-display text-sm font-semibold text-zinc-200 transition-colors hover:text-zinc-150 bg-transparent border-none cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <Minus className="h-4 w-4 text-amber-500 shrink-0" />
                  ) : (
                    <Plus className="h-4 w-4 text-zinc-550 shrink-0" />
                  )}
                </button>
                
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-zinc-450 leading-relaxed font-sans border-t border-zinc-900/60 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
