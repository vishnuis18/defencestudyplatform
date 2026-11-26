"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HelpCircle, CheckCircle, XCircle, ArrowRight, Sparkles, BookOpen } from "lucide-react";
import confetti from "canvas-confetti";
import { EXAM_QUESTIONS_DATA } from "@/data/examQuestions";

export default function DailyQuestionCard() {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Daily question (Question 1: First recipient of PVC)
  const question = EXAM_QUESTIONS_DATA[0];

  const handleSelect = (idx: number) => {
    if (submitted) return;
    setSelectedOption(idx);
    setSubmitted(true);

    if (idx === question.correctOptionIndex) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#ff9933", "#ffffff", "#138808", "#d4af37"]
        });
      } catch {
        // Confetti optional
      }
    }
  };

  const isCorrect = selectedOption === question.correctOptionIndex;

  return (
    <div className="relative h-full flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900/95 to-slate-950 border border-amber-500/30 p-6 sm:p-7 shadow-xl">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Daily Defence GK • Question of the Day</span>
          </div>
          {question.examCitation && (
            <span className="text-[11px] font-mono text-slate-400">
              {question.examCitation}
            </span>
          )}
        </div>

        <h3 className="text-base sm:text-lg font-bold text-slate-100 mb-5 leading-snug">
          {question.question}
        </h3>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          {question.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            let btnStyle = "bg-slate-800/75 text-slate-200 border-slate-700/80 hover:bg-slate-800 hover:border-amber-500/40";

          if (submitted) {
            if (idx === question.correctOptionIndex) {
              btnStyle = "bg-emerald-950/60 text-emerald-300 border-emerald-500 font-semibold shadow-sm";
            } else if (idx === selectedOption) {
              btnStyle = "bg-rose-950/60 text-rose-300 border-rose-500 font-semibold";
            } else {
              btnStyle = "bg-slate-900/50 text-slate-400 border-slate-800 opacity-60";
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={submitted}
              className={`text-left p-3 rounded-xl text-xs sm:text-sm border transition-all flex items-center justify-between ${btnStyle}`}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-black/30 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                  {letter}
                </span>
                <span>{opt}</span>
              </div>
              {submitted && idx === question.correctOptionIndex && (
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 ml-1" />
              )}
              {submitted && idx === selectedOption && idx !== question.correctOptionIndex && (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0 ml-1" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Box */}
      {submitted && (
        <div className={`p-4 rounded-xl mb-5 text-xs sm:text-sm leading-relaxed border ${
          isCorrect
            ? "bg-emerald-950/30 text-emerald-200 border-emerald-500/40"
            : "bg-slate-800/80 text-slate-200 border-slate-700"
        }`}>
          <div className="font-bold flex items-center gap-1.5 mb-1 text-amber-400">
            <BookOpen className="w-4 h-4" />
            <span>Defence Exam Rationale:</span>
          </div>
          <p>{question.explanation}</p>
        </div>
      )}

        {/* Bottom CTA to Full Exam Engine */}
      </div>

      <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-800/80 text-xs">
        <span className="text-slate-400">
          Targeting NDA, CDS, AFCAT, or CAPF?
        </span>
        <Link
          href="/exam-mode"
          className="inline-flex items-center gap-1.5 font-bold text-amber-400 hover:text-amber-300 transition-colors"
        >
          <span>Full Mock Quiz Mode</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
