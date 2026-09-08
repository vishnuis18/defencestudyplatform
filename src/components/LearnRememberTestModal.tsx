"use client";

import React, { useState } from "react";
import {
  X,
  BookOpen,
  Brain,
  HelpCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Trophy,
  RotateCcw
} from "lucide-react";
import confetti from "canvas-confetti";

export interface LearnTopicContent {
  title: string;
  subtitle: string;
  badge: string;
  learn: {
    heading: string;
    narrative: string[];
    quote?: string;
  };
  remember: {
    heading: string;
    bulletPoints: string[];
    flashcardTakeaway: string;
  };
  test: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

interface LearnRememberTestModalProps {
  topic: LearnTopicContent;
  isOpen: boolean;
  onClose: () => void;
}

export default function LearnRememberTestModal({
  topic,
  isOpen,
  onClose,
}: LearnRememberTestModalProps) {
  const [activeTab, setActiveTab] = useState<"learn" | "remember" | "test">("learn");
  const [quizAnswers, setQuizAnswers] = useState<{ [idx: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleFinishQuiz = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    topic.test.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) correctCount++;
    });

    if (correctCount === topic.test.length) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#ff9933", "#ffffff", "#138808", "#d4af37"]
      });
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-hidden animate-in fade-in duration-150">
      <div className="relative w-full max-w-3xl h-[88vh] max-h-[800px] flex flex-col bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {topic.badge}
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-100">{topic.title}</h2>
              <p className="text-xs text-slate-400">{topic.subtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3-Step Pipeline Tab Navigation */}
        <div className="grid grid-cols-3 bg-slate-950/60 border-b border-slate-800/80 p-2 gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab("learn")}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all ${
              activeTab === "learn"
                ? "bg-amber-500 text-slate-950 shadow-md"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. Learn</span>
          </button>

          <button
            onClick={() => setActiveTab("remember")}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all ${
              activeTab === "remember"
                ? "bg-amber-500 text-slate-950 shadow-md"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>2. Remember</span>
          </button>

          <button
            onClick={() => setActiveTab("test")}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all ${
              activeTab === "test"
                ? "bg-emerald-500 text-slate-950 shadow-md"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>3. Test</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {/* 1. LEARN TAB */}
          {activeTab === "learn" && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <h3 className="text-xl sm:text-2xl font-serif font-black text-slate-100">
                {topic.learn.heading}
              </h3>

              <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed font-serif">
                {topic.learn.narrative.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {topic.learn.quote && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border-l-4 border-amber-500 italic text-amber-200 font-serif text-base">
                  &quot;{topic.learn.quote}&quot;
                </div>
              )}

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setActiveTab("remember")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all"
                >
                  <span>Proceed to &quot;Remember&quot; Facts</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* 2. REMEMBER TAB */}
          {activeTab === "remember" && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="flex items-center gap-2 text-emerald-400">
                <Brain className="w-5 h-5" />
                <h3 className="text-lg font-bold">
                  {topic.remember.heading}
                </h3>
              </div>

              <div className="space-y-3">
                {topic.remember.bulletPoints.map((bp, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs sm:text-sm text-slate-200 flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{bp}</span>
                  </div>
                ))}
              </div>

              {/* Flashcard takeaway */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-xs sm:text-sm leading-relaxed text-amber-200 font-semibold">
                <span className="text-[10px] uppercase tracking-wider text-amber-400 block mb-1">
                  Exam Memory Anchor:
                </span>
                {topic.remember.flashcardTakeaway}
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  onClick={() => setActiveTab("learn")}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to Story</span>
                </button>

                <button
                  onClick={() => setActiveTab("test")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-all"
                >
                  <span>Test Your Knowledge (MCQs)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* 3. TEST TAB */}
          {activeTab === "test" && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-400">
                  <HelpCircle className="w-5 h-5" />
                  <h3 className="text-lg font-bold">
                    Practice Test: {topic.title}
                  </h3>
                </div>
                {quizSubmitted && (
                  <button
                    onClick={handleResetQuiz}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-amber-400"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Try Again</span>
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {topic.test.map((q, qIdx) => (
                  <div
                    key={qIdx}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3"
                  >
                    <div className="text-xs font-mono font-bold text-amber-400">
                      QUESTION {qIdx + 1}
                    </div>
                    <h4 className="text-sm font-semibold text-slate-100">
                      {q.question}
                    </h4>

                    <div className="space-y-2 pt-1">
                      {q.options.map((opt, optIdx) => {
                        const letter = String.fromCharCode(65 + optIdx);
                        let style = "bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-200";

                        if (quizSubmitted) {
                          if (optIdx === q.correctIndex) {
                            style = "bg-emerald-950 text-emerald-200 border-emerald-500 font-bold";
                          } else if (optIdx === quizAnswers[qIdx]) {
                            style = "bg-rose-950 text-rose-200 border-rose-500";
                          } else {
                            style = "opacity-50 border-slate-900";
                          }
                        } else if (quizAnswers[qIdx] === optIdx) {
                          style = "bg-amber-500/20 text-amber-300 border-amber-500/50 font-semibold";
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectQuiz(qIdx, optIdx)}
                            disabled={quizSubmitted}
                            className={`w-full text-left p-3 rounded-xl text-xs border transition-all flex items-center justify-between ${style}`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-5 h-5 rounded bg-black/40 font-mono text-center leading-5 shrink-0">
                                {letter}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {quizSubmitted && optIdx === q.correctIndex && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            )}
                            {quizSubmitted && optIdx === quizAnswers[qIdx] && optIdx !== q.correctIndex && (
                              <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                        <strong className="text-amber-400 block mb-0.5">Rationale:</strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Submit Quiz button */}
              {!quizSubmitted && (
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleFinishQuiz}
                    disabled={Object.keys(quizAnswers).length < topic.test.length}
                    className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all"
                  >
                    Submit &amp; View Explanations
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
