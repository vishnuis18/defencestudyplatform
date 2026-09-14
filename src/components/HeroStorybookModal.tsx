"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Quote,
  Medal,
  Shield,
  GraduationCap,
  Sparkles,
  Layers,
  HelpCircle,
  CheckCircle2,
  Share2
} from "lucide-react";
import { HeroProfile } from "@/data/heroes";

interface HeroStorybookModalProps {
  hero: HeroProfile;
  isOpen: boolean;
  onClose: () => void;
  onLaunchQuiz?: (topicQuery: string) => void;
}

export default function HeroStorybookModal({
  hero,
  isOpen,
  onClose,
  onLaunchQuiz
}: HeroStorybookModalProps) {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [themeMode, setThemeMode] = useState<"parchment" | "tactical">("parchment");
  const [showExamDrawer, setShowExamDrawer] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<{ [qIdx: number]: number }>({});
  const [revealedExplanations, setRevealedExplanations] = useState<{ [qIdx: number]: boolean }>({});

  if (!isOpen) return null;

  const currentChapter = hero.chapters[currentChapterIndex] || hero.chapters[0];
  const totalChapters = hero.chapters.length;

  const nextChapter = () => {
    if (currentChapterIndex < totalChapters - 1) {
      setCurrentChapterIndex(currentChapterIndex + 1);
    }
  };

  const prevChapter = () => {
    if (currentChapterIndex > 0) {
      setCurrentChapterIndex(currentChapterIndex - 1);
    }
  };

  const handleSelectQuizOption = (qIdx: number, optIdx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    setRevealedExplanations((prev) => ({ ...prev, [qIdx]: true }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-md overflow-hidden animate-in fade-in duration-200">
      <div
        className={`relative w-full max-w-5xl h-[92vh] max-h-[900px] flex flex-col rounded-2xl shadow-2xl border overflow-hidden transition-all ${
          themeMode === "parchment"
            ? "bg-[#FAF7EE] text-[#2c2217] border-[#d8caa8]"
            : "bg-[#0b111a] text-slate-100 border-slate-700/80"
        }`}
      >
        {/* Top Header Bar */}
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-3 border-b shrink-0 ${
            themeMode === "parchment"
              ? "bg-[#f2ebd9] border-[#decfae]"
              : "bg-[#0f1724] border-slate-800"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-700 border border-amber-500/40">
              <Medal className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-serif font-black tracking-wide">
                  {hero.name}
                </span>
                {hero.hindiName && (
                  <span className="text-xs text-amber-800/80 font-medium hidden sm:inline">
                    ({hero.hindiName})
                  </span>
                )}
              </div>
              <p className="text-[11px] opacity-75 font-sans">
                {hero.rank} • {hero.regimentUnit} • {hero.gallantryAward}
              </p>
            </div>
          </div>

          {/* Theme Switch & Controls */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle Button */}
            <button
              onClick={() =>
                setThemeMode(themeMode === "parchment" ? "tactical" : "parchment")
              }
              title="Toggle reading theme (Parchment vs Tactical HUD)"
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                themeMode === "parchment"
                  ? "bg-[#e8dec5] text-[#4a3b2c] border-[#d4c29d] hover:bg-[#dfd3b7]"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{themeMode === "parchment" ? "📜 Antique Parchment" : "⚡ Tactical HUD"}</span>
            </button>

            {/* Exam Facts Toggle Button */}
            <button
              onClick={() => {
                setShowExamDrawer(!showExamDrawer);
                setShowQuiz(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                showExamDrawer
                  ? "bg-amber-600 text-white border-amber-700 shadow-md"
                  : themeMode === "parchment"
                  ? "bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200"
                  : "bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Exam Facts</span>
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className={`p-1.5 rounded-full border transition-colors ${
                themeMode === "parchment"
                  ? "text-[#5a4835] hover:bg-[#e4d7bc] border-[#d8caa8]"
                  : "text-slate-400 hover:text-white hover:bg-slate-800 border-slate-700"
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Body */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Chapter Navigation Sidebar (Desktop) */}
          <div
            className={`hidden md:flex flex-col w-64 shrink-0 border-r overflow-y-auto p-3 ${
              themeMode === "parchment"
                ? "bg-[#f5eedc] border-[#e2d5b6]"
                : "bg-[#090e17] border-slate-800"
            }`}
          >
            <div className="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-2 px-2">
              Chapters ({totalChapters})
            </div>
            <div className="space-y-1">
              {hero.chapters.map((ch, idx) => (
                <button
                  key={ch.chapterNumber}
                  onClick={() => {
                    setCurrentChapterIndex(idx);
                    setShowExamDrawer(false);
                    setShowQuiz(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-start gap-2.5 ${
                    currentChapterIndex === idx
                      ? themeMode === "parchment"
                        ? "bg-[#e5d8b8] text-[#2c2217] font-bold shadow-sm border border-[#cebfa0]"
                        : "bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40"
                      : themeMode === "parchment"
                      ? "text-[#574836] hover:bg-[#ece2cb]"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                  }`}
                >
                  <span className="font-mono font-bold opacity-60 mt-0.5">
                    {ch.chapterNumber < 10 ? `0${ch.chapterNumber}` : ch.chapterNumber}
                  </span>
                  <div className="line-clamp-2 leading-tight">
                    {ch.title}
                  </div>
                </button>
              ))}
            </div>

            {/* Test Yourself Button in Sidebar */}
            <div className="mt-auto pt-4 border-t border-slate-700/30">
              <button
                onClick={() => {
                  setShowQuiz(true);
                  setShowExamDrawer(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Test Knowledge</span>
              </button>
            </div>
          </div>

          {/* Center Storybook Canvas */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-10 flex flex-col justify-between">
            {showQuiz ? (
              /* Quiz on this hero */
              <div className="max-w-2xl mx-auto w-full py-4 space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-700/40">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-emerald-600" />
                    <h3 className="text-lg font-bold">
                      Exam Prep: {hero.name}
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowQuiz(false)}
                    className="text-xs px-3 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700"
                  >
                    Back to Storybook
                  </button>
                </div>

                <p className="text-xs opacity-75">
                  Frequently tested questions in CDS, NDA, and AFCAT concerning {hero.name} and {hero.conflict}.
                </p>

                <div className="space-y-6">
                  {hero.examFacts.potentialExamQuestions.map((q, qIdx) => (
                    <div
                      key={qIdx}
                      className={`p-4 rounded-xl border ${
                        themeMode === "parchment"
                          ? "bg-[#f2ebd9] border-[#dccfb0]"
                          : "bg-slate-900 border-slate-800"
                      }`}
                    >
                      <div className="text-xs font-mono font-bold text-amber-600 mb-1">
                        QUESTION {qIdx + 1}
                      </div>
                      <h4 className="text-sm font-semibold mb-3">{q.question}</h4>

                      <div className="space-y-2">
                        <button
                          onClick={() => handleSelectQuizOption(qIdx, 1)}
                          className={`w-full text-left p-3 rounded-lg text-xs font-medium border transition-colors flex items-center justify-between ${
                            revealedExplanations[qIdx]
                              ? themeMode === "parchment"
                                ? "bg-emerald-100 text-emerald-950 border-emerald-400 font-semibold"
                                : "bg-emerald-500/20 text-emerald-300 border-emerald-500/50"
                              : themeMode === "parchment"
                              ? "bg-[#ede4d0] text-[#2c2217] hover:bg-[#e4dac2] border-[#cfc0a2]"
                              : "bg-slate-800/40 hover:bg-slate-800/80 border-slate-700/50 text-slate-300"
                          }`}
                        >
                          <span>Reveal Model Answer</span>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        </button>
                      </div>

                      {revealedExplanations[qIdx] && (
                        <div
                          className={`mt-3 p-3 rounded-lg border text-xs leading-relaxed ${
                            themeMode === "parchment"
                              ? "bg-emerald-100/70 border-emerald-300 text-emerald-950 font-medium"
                              : "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                          }`}
                        >
                          <strong
                            className={`block mb-1 font-bold ${
                              themeMode === "parchment"
                                ? "text-emerald-900"
                                : "text-emerald-400"
                            }`}
                          >
                            Correct Answer:
                          </strong>
                          {q.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Regular Storybook Chapter Reading */
              <div className="max-w-2xl mx-auto w-full py-2">
                {/* Chapter Title & Header */}
                <div className="text-center space-y-3 pb-6 border-b border-amber-900/20">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-amber-500/10 text-amber-700 border border-amber-500/30">
                    Chapter {currentChapter.chapterNumber} of {totalChapters}
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black tracking-tight leading-tight">
                    {currentChapter.title}
                  </h2>

                  {/* Metadata pills */}
                  <div className="flex flex-wrap items-center justify-center gap-3 text-xs opacity-80 pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-red-600" />
                      {currentChapter.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-600" />
                      {currentChapter.year}
                    </span>
                    {currentChapter.coordinates && (
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-black/10">
                        {currentChapter.coordinates}
                      </span>
                    )}
                  </div>
                </div>

                {/* Chapter Summary Lead */}
                <div className="mt-6 p-4 rounded-xl italic text-sm md:text-base leading-relaxed border bg-amber-500/5 border-amber-500/20">
                  &quot;{currentChapter.summary}&quot;
                </div>

                {/* Chapter Narrative Paragraphs */}
                <div className="mt-6 space-y-5 text-sm sm:text-base leading-relaxed font-serif">
                  {currentChapter.narrative.map((para, pIdx) => (
                    <p key={pIdx}>
                      {para}
                    </p>
                  ))}
                </div>

                {/* Notable Quote Callout */}
                {currentChapter.keyQuote && (
                  <div className="mt-8 p-5 rounded-2xl bg-amber-500/10 border-l-4 border-amber-600 my-6">
                    <Quote className="w-6 h-6 text-amber-700 mb-2 opacity-60" />
                    <blockquote className="text-base sm:text-lg font-serif italic font-bold leading-snug">
                      &quot;{currentChapter.keyQuote}&quot;
                    </blockquote>
                    <p className="text-xs font-sans text-amber-800/80 mt-2 font-semibold">
                      — {hero.name}, {hero.gallantryAward}
                    </p>
                  </div>
                )}

                {/* Exam Point Callout */}
                {currentChapter.examHighlight && (
                  <div
                    className={`mt-6 p-4 rounded-xl border text-xs sm:text-sm ${
                      themeMode === "parchment"
                        ? "border-emerald-700/30 bg-emerald-700/10 text-emerald-950"
                        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] mb-1.5 ${
                        themeMode === "parchment"
                          ? "text-emerald-900"
                          : "text-emerald-400"
                      }`}
                    >
                      <GraduationCap
                        className={`w-4 h-4 ${
                          themeMode === "parchment"
                            ? "text-emerald-800"
                            : "text-emerald-400"
                        }`}
                      />
                      What an Aspirant Should Remember
                    </div>
                    <p
                      className={`leading-relaxed font-semibold ${
                        themeMode === "parchment"
                          ? "text-emerald-950"
                          : "text-emerald-100"
                      }`}
                    >
                      {currentChapter.examHighlight}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Bottom Chapter Pager Navigation */}
            <div className="mt-8 pt-4 border-t border-slate-700/20 flex items-center justify-between">
              <button
                onClick={prevChapter}
                disabled={currentChapterIndex === 0}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  currentChapterIndex === 0
                    ? "opacity-30 cursor-not-allowed border-transparent"
                    : themeMode === "parchment"
                    ? "bg-[#eee4cb] text-[#2c2217] border-[#d8caa8] hover:bg-[#e4d7bc]"
                    : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Chapter</span>
              </button>

              <span className="text-xs font-mono opacity-60">
                {currentChapterIndex + 1} / {totalChapters}
              </span>

              <button
                onClick={nextChapter}
                disabled={currentChapterIndex === totalChapters - 1}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  currentChapterIndex === totalChapters - 1
                    ? "opacity-30 cursor-not-allowed border-transparent"
                    : themeMode === "parchment"
                    ? "bg-amber-700 text-white border-amber-800 hover:bg-amber-600 shadow"
                    : "bg-amber-600 text-white border-amber-500 hover:bg-amber-500 shadow"
                }`}
              >
                <span>Next Chapter</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Slideout Exam Facts Drawer */}
          {showExamDrawer && (
            <div
              className={`w-80 shrink-0 border-l p-4 overflow-y-auto animate-in slide-in-from-right duration-200 ${
                themeMode === "parchment"
                  ? "bg-[#f5eedc] border-[#decfae]"
                  : "bg-[#0c131f] border-slate-800"
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-700/30 mb-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-amber-600" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Exam Facts Dossier
                  </span>
                </div>
                <button
                  onClick={() => setShowExamDrawer(false)}
                  className="p-1 rounded hover:bg-black/10 text-xs"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                {/* Hero Quick Metrics */}
                <div
                  className={`p-3 rounded-xl space-y-2 ${
                    themeMode === "parchment"
                      ? "bg-black/5 text-[#2c2217]"
                      : "bg-white/5 text-slate-200"
                  }`}
                >
                  <div>
                    <span className="opacity-60 block text-[10px] uppercase font-bold">Rank at Sacrifice</span>
                    <span className="font-semibold">{hero.examFacts.rankAtSacrifice}</span>
                  </div>
                  <div>
                    <span className="opacity-60 block text-[10px] uppercase font-bold">Unit / Regiment</span>
                    <span className="font-semibold">{hero.examFacts.unit}</span>
                  </div>
                  <div>
                    <span className="opacity-60 block text-[10px] uppercase font-bold">Operation &amp; Conflict</span>
                    <span className="font-semibold">{hero.examFacts.operation} ({hero.examFacts.conflict})</span>
                  </div>
                  <div>
                    <span className="opacity-60 block text-[10px] uppercase font-bold">Key Sector / Peak</span>
                    <span className="font-semibold">{hero.examFacts.keyPeakOrSector}</span>
                  </div>
                  <div>
                    <span className="opacity-60 block text-[10px] uppercase font-bold">Award Citation Date</span>
                    <span className="font-semibold">{hero.examFacts.awardCitationDate}</span>
                  </div>
                </div>

                {/* High-Yield Notable Trivia */}
                <div>
                  <span className="font-bold text-[11px] uppercase tracking-wider text-amber-700 block mb-2">
                    Key Trivia for CDS / NDA
                  </span>
                  <ul className="space-y-2">
                    {hero.examFacts.notableTrivia.map((trivia, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{trivia}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Launch Practice Button */}
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setShowQuiz(true);
                      setShowExamDrawer(false);
                    }}
                    className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs shadow transition-colors flex items-center justify-center gap-2"
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>Practice Exam MCQs</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
