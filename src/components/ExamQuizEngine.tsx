"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Flame,
  Award,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Filter,
  Bookmark,
  Share2,
  Trophy
} from "lucide-react";
import confetti from "canvas-confetti";
import { EXAM_QUESTIONS_DATA, ExamQuestion } from "@/data/examQuestions";

export default function ExamQuizEngine() {
  const [selectedExam, setSelectedExam] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: number }>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  // Filter questions based on exam and category
  const filteredQuestions = useMemo(() => {
    return EXAM_QUESTIONS_DATA.filter((q) => {
      const matchExam =
        selectedExam === "All" ||
        q.targetExams.includes(selectedExam as ("CDS" | "NDA" | "AFCAT" | "CAPF" | "Agniveer"));
      const matchCategory =
        selectedCategory === "All" || q.category === selectedCategory;
      return matchExam && matchCategory;
    });
  }, [selectedExam, selectedCategory]);

  // Safe question pointer
  const currentQuestion: ExamQuestion | undefined = filteredQuestions[currentIndex] || filteredQuestions[0];

  // Stats calculation
  const stats = useMemo(() => {
    let attempted = 0;
    let correct = 0;

    filteredQuestions.forEach((q) => {
      if (userAnswers[q.id] !== undefined) {
        attempted += 1;
        if (userAnswers[q.id] === q.correctOptionIndex) {
          correct += 1;
        }
      }
    });

    const accuracy = attempted > 0 ? ((correct / attempted) * 100).toFixed(1) : "0.0";

    return { attempted, correct, accuracy: Number(accuracy) };
  }, [filteredQuestions, userAnswers]);

  // Answer handler
  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion) return;
    if (userAnswers[currentQuestion.id] !== undefined) return; // already answered

    const isCorrect = optionIndex === currentQuestion.correctOptionIndex;
    setUserAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);

      if (newStreak % 5 === 0) {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.7 },
          colors: ["#ff9933", "#ffffff", "#138808", "#d4af37"]
        });
      }
    } else {
      setStreak(0);
    }
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setUserAnswers({});
    setStreak(0);
    setCurrentIndex(0);
  };

  const isCurrentAnswered = currentQuestion && userAnswers[currentQuestion.id] !== undefined;
  const currentSelectedOpt = currentQuestion ? userAnswers[currentQuestion.id] : undefined;
  const isCurrentCorrect =
    currentQuestion && currentSelectedOpt !== undefined && currentSelectedOpt === currentQuestion.correctOptionIndex;

  const exams = ["All", "CDS", "NDA", "AFCAT", "CAPF", "Agniveer"];
  const categories = [
    "All",
    "Gallantry & Heroes",
    "Missiles & Tech",
    "Ranks & Commands",
    "Wars & Operations",
    "Geography & Map",
    "Military Exercises & Current Affairs"
  ];

  return (
    <div className="space-y-6">
      {/* Exam & Category Filters Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Select Target Defence Exam:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {exams.map((exam) => (
                <button
                  key={exam}
                  onClick={() => {
                    setSelectedExam(exam);
                    setCurrentIndex(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedExam === exam
                      ? "bg-amber-500 text-slate-950 shadow-md font-bold"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-750 border border-slate-700/60"
                  }`}
                >
                  {exam}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Subject Category:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentIndex(0);
              }}
              className="bg-slate-800 text-slate-200 border border-slate-700 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Scorecard Metrics Strip */}
        <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Attempted</span>
              <span className="text-sm sm:text-base font-black text-slate-100">
                {stats.attempted} / {filteredQuestions.length}
              </span>
            </div>
          </div>

          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Correct</span>
              <span className="text-sm sm:text-base font-black text-emerald-400">
                {stats.correct}
              </span>
            </div>
          </div>

          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Accuracy</span>
              <span className="text-sm sm:text-base font-black text-amber-400">
                {stats.accuracy}%
              </span>
            </div>
          </div>

          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
              <Flame className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Streak</span>
              <span className="text-sm sm:text-base font-black text-orange-400">
                {streak} 🔥 <span className="text-xs text-slate-500 font-normal">(Best: {bestStreak})</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Question Card Area */}
      {currentQuestion ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          {/* Question Header & Tracker */}
          <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold">
                Question {currentIndex + 1} of {filteredQuestions.length}
              </span>
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                Category: <strong className="text-slate-200">{currentQuestion.category}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              {currentQuestion.examCitation && (
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {currentQuestion.examCitation}
                </span>
              )}
              <button
                onClick={() => toggleBookmark(currentQuestion.id)}
                title="Bookmark this question"
                className={`p-2 rounded-lg border transition-colors ${
                  bookmarkedIds.includes(currentQuestion.id)
                    ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                    : "bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200"
                }`}
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Question Prompt */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-100 mb-6 leading-relaxed">
            {currentQuestion.question}
          </h2>

          {/* Multiple Choice Options */}
          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((opt, optIdx) => {
              const letter = String.fromCharCode(65 + optIdx);
              let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-slate-700";

              if (isCurrentAnswered) {
                if (optIdx === currentQuestion.correctOptionIndex) {
                  btnStyle = "bg-emerald-950/60 text-emerald-200 border-emerald-500 shadow-md font-semibold";
                } else if (optIdx === currentSelectedOpt) {
                  btnStyle = "bg-rose-950/60 text-rose-200 border-rose-500 font-semibold";
                } else {
                  btnStyle = "bg-slate-950/30 text-slate-500 border-slate-900 opacity-50";
                }
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  disabled={isCurrentAnswered}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-800/80 border border-slate-700/60 group-hover:border-amber-500/40 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base leading-snug">{opt}</span>
                  </div>
                  {isCurrentAnswered && optIdx === currentQuestion.correctOptionIndex && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 ml-2" />
                  )}
                  {isCurrentAnswered && optIdx === currentSelectedOpt && optIdx !== currentQuestion.correctOptionIndex && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box on Answer Reveal */}
          {isCurrentAnswered && (
            <div className={`p-5 rounded-2xl border mb-6 animate-in fade-in duration-200 ${
              isCurrentCorrect
                ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-200"
                : "bg-slate-950 border-slate-800 text-slate-200"
            }`}>
              <div className="flex items-center gap-2 mb-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>UPSC / Defence Examination Rationale</span>
              </div>
              <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Pager Navigation & Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                currentIndex === 0
                  ? "opacity-30 cursor-not-allowed border-transparent text-slate-600"
                  : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleReset}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-amber-400 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Quiz</span>
            </button>

            <button
              onClick={() => setCurrentIndex(Math.min(filteredQuestions.length - 1, currentIndex + 1))}
              disabled={currentIndex === filteredQuestions.length - 1}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                currentIndex === filteredQuestions.length - 1
                  ? "opacity-40 cursor-not-allowed border-transparent text-slate-600"
                  : "bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400 shadow-md shadow-amber-950/40"
              }`}
            >
              <span>Next Question</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-2xl">
          <p className="text-slate-300 font-semibold">No questions match this filter combination.</p>
          <button
            onClick={() => {
              setSelectedExam("All");
              setSelectedCategory("All");
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
