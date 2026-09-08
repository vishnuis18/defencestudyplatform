"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Medal,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Quote,
  GraduationCap,
  Layers,
  HelpCircle,
  CheckCircle2,
  Share2
} from "lucide-react";
import { HEROES_DATA, HeroProfile } from "@/data/heroes";

export default function HeroDetailPage() {
  const params = useParams();
  const router = useRouter();
  const heroId = params?.id as string;

  const hero = HEROES_DATA.find((h) => h.id === heroId) || HEROES_DATA[0];

  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [themeMode, setThemeMode] = useState<"parchment" | "tactical">("parchment");
  const [showExamDrawer, setShowExamDrawer] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<{ [qIdx: number]: boolean }>({});

  const currentChapter = hero.chapters[currentChapterIndex] || hero.chapters[0];
  const totalChapters = hero.chapters.length;

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 transition-colors ${
      themeMode === "parchment" ? "bg-[#FAF7EE] text-[#2c2217]" : "bg-[#090e17] text-slate-100"
    }`}>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Navigation & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-amber-900/20">
          <Link
            href="/heroes"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition-colors ${
              themeMode === "parchment"
                ? "bg-[#eee3c9] text-[#2c2217] border-[#d4c39e] hover:bg-[#e4d7bc]"
                : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Heroes Library</span>
          </Link>

          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={() => setThemeMode(themeMode === "parchment" ? "tactical" : "parchment")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                themeMode === "parchment"
                  ? "bg-[#e5d8b8] text-[#3d2e1f] border-[#cfbea0] hover:bg-[#dfd0b0]"
                  : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{themeMode === "parchment" ? "📜 Antique Parchment" : "⚡ Tactical HUD"}</span>
            </button>

            {/* Exam Facts Toggle */}
            <button
              onClick={() => {
                setShowExamDrawer(!showExamDrawer);
                setShowQuiz(false);
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white shadow transition-colors"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Exam Facts</span>
            </button>

            {/* Quiz Toggle */}
            <button
              onClick={() => {
                setShowQuiz(!showQuiz);
                setShowExamDrawer(false);
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Quiz Mode</span>
            </button>
          </div>
        </div>

        {/* Hero Hero Header Banner */}
        <div className={`p-6 sm:p-8 rounded-3xl border text-center space-y-3 ${
          themeMode === "parchment"
            ? "bg-[#f3ebd7] border-[#d8c8a4] shadow-sm"
            : "bg-slate-900 border-slate-800 shadow-xl"
        }`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/40">
            <Medal className="w-3.5 h-3.5 text-amber-600" />
            <span>{hero.gallantryAward} {hero.posthumous && "(Posthumous)"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight">
            {hero.name}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-semibold opacity-85">
            <span>{hero.rank}</span>
            <span>•</span>
            <span>{hero.regimentUnit}</span>
            <span>•</span>
            <span>{hero.conflict} ({hero.conflictYear})</span>
          </div>

          {hero.mottoOrCallsign && (
            <p className="text-base sm:text-lg font-serif italic text-amber-800 dark:text-amber-300 font-bold pt-1">
              &quot;{hero.mottoOrCallsign}&quot;
            </p>
          )}
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Chapters Navigation Menu (4 cols) */}
          <div className={`lg:col-span-4 rounded-2xl border p-4 space-y-3 ${
            themeMode === "parchment"
              ? "bg-[#f5eedc] border-[#dfd1b3]"
              : "bg-slate-900/90 border-slate-800"
          }`}>
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-60 block px-2">
              Storybook Chapters ({totalChapters})
            </span>
            <div className="space-y-1.5">
              {hero.chapters.map((ch, idx) => (
                <button
                  key={ch.chapterNumber}
                  onClick={() => {
                    setCurrentChapterIndex(idx);
                    setShowQuiz(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl text-xs transition-all flex items-start gap-2.5 ${
                    currentChapterIndex === idx && !showQuiz
                      ? themeMode === "parchment"
                        ? "bg-[#e5d8b8] text-[#2c2217] font-bold shadow-sm border border-[#cdbea0]"
                        : "bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40"
                      : themeMode === "parchment"
                      ? "text-[#544432] hover:bg-[#ece1ca]"
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  }`}
                >
                  <span className="font-mono font-bold opacity-60 mt-0.5">
                    {ch.chapterNumber < 10 ? `0${ch.chapterNumber}` : ch.chapterNumber}
                  </span>
                  <div>
                    <strong className="block leading-tight">{ch.title}</strong>
                    <span className="text-[10px] opacity-70 block mt-0.5">{ch.year}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Chapter Reading Canvas or Quiz (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {showQuiz ? (
              /* Quiz View */
              <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
                themeMode === "parchment"
                  ? "bg-[#f4ecdb] border-[#d8caa6]"
                  : "bg-slate-900 border-slate-800"
              }`}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-700/20">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-emerald-600" />
                    <span>Exam Practice: {hero.name}</span>
                  </h3>
                  <button
                    onClick={() => setShowQuiz(false)}
                    className="text-xs px-3 py-1 rounded bg-black/10 hover:bg-black/20 font-semibold"
                  >
                    Back to Story
                  </button>
                </div>

                <div className="space-y-6">
                  {hero.examFacts.potentialExamQuestions.map((q, qIdx) => (
                    <div
                      key={qIdx}
                      className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 space-y-3 text-xs"
                    >
                      <span className="font-mono font-bold text-amber-600 uppercase text-[10px]">
                        Question {qIdx + 1}
                      </span>
                      <h4 className="text-sm font-semibold">{q.question}</h4>

                      <button
                        onClick={() =>
                          setRevealedAnswers((prev) => ({ ...prev, [qIdx]: !prev[qIdx] }))
                        }
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{revealedAnswers[qIdx] ? "Hide Answer" : "Reveal Model Answer"}</span>
                      </button>

                      {revealedAnswers[qIdx] && (
                        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 leading-relaxed text-emerald-950 dark:text-emerald-200">
                          <strong className="block text-emerald-700 dark:text-emerald-400 mb-1">
                            Official Exam Answer:
                          </strong>
                          {q.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Chapter Reader */
              <div className={`p-6 sm:p-10 rounded-3xl border space-y-6 ${
                themeMode === "parchment"
                  ? "bg-[#f5eedc] border-[#dfd1b3] shadow-sm"
                  : "bg-slate-900 border-slate-800 shadow-xl"
              }`}>
                {/* Chapter Title & Location Header */}
                <div className="text-center space-y-2 pb-6 border-b border-amber-900/15">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                    Chapter {currentChapter.chapterNumber} of {totalChapters}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-black">
                    {currentChapter.title}
                  </h2>
                  <div className="flex flex-wrap items-center justify-center gap-3 text-xs opacity-75 pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-rose-600" />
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
                <div className="p-4 rounded-2xl italic text-sm leading-relaxed border bg-amber-500/5 border-amber-500/20 font-serif">
                  &quot;{currentChapter.summary}&quot;
                </div>

                {/* Narrative paragraphs */}
                <div className="space-y-4 text-sm sm:text-base leading-relaxed font-serif">
                  {currentChapter.narrative.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Quote Callout */}
                {currentChapter.keyQuote && (
                  <div className="p-5 rounded-2xl bg-amber-500/10 border-l-4 border-amber-600 my-6">
                    <Quote className="w-6 h-6 text-amber-700 mb-1 opacity-60" />
                    <blockquote className="text-base sm:text-lg font-serif italic font-bold leading-snug">
                      &quot;{currentChapter.keyQuote}&quot;
                    </blockquote>
                  </div>
                )}

                {/* Exam Point */}
                {currentChapter.examHighlight && (
                  <div className="p-4 rounded-2xl border border-emerald-600/30 bg-emerald-500/10 text-xs sm:text-sm">
                    <div className="flex items-center gap-1.5 text-emerald-700 font-bold uppercase tracking-wider text-[11px] mb-1">
                      <GraduationCap className="w-4 h-4 text-emerald-600" />
                      Aspirant Exam Fact
                    </div>
                    <p className="leading-relaxed text-emerald-950 dark:text-emerald-200">
                      {currentChapter.examHighlight}
                    </p>
                  </div>
                )}

                {/* Chapter Pagination */}
                <div className="pt-6 border-t border-amber-900/15 flex items-center justify-between">
                  <button
                    onClick={() => setCurrentChapterIndex(Math.max(0, currentChapterIndex - 1))}
                    disabled={currentChapterIndex === 0}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border disabled:opacity-30"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Chapter</span>
                  </button>

                  <span className="text-xs font-mono opacity-60">
                    {currentChapterIndex + 1} / {totalChapters}
                  </span>

                  <button
                    onClick={() =>
                      setCurrentChapterIndex(Math.min(totalChapters - 1, currentChapterIndex + 1))
                    }
                    disabled={currentChapterIndex === totalChapters - 1}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white disabled:opacity-30 shadow"
                  >
                    <span>Next Chapter</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Exam Facts Slideout Drawer / Box */}
            {showExamDrawer && (
              <div className={`p-6 rounded-3xl border space-y-4 animate-in fade-in duration-150 ${
                themeMode === "parchment"
                  ? "bg-[#f5eedc] border-[#dfd1b3]"
                  : "bg-slate-900 border-slate-800"
              }`}>
                <div className="flex items-center justify-between border-b border-amber-900/15 pb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-amber-700 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    <span>Comprehensive Exam Facts: {hero.name}</span>
                  </h3>
                  <button
                    onClick={() => setShowExamDrawer(false)}
                    className="text-xs opacity-60 hover:opacity-100"
                  >
                    Close
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5">
                    <span className="opacity-60 block text-[10px] uppercase font-bold">Rank at Sacrifice</span>
                    <span className="font-semibold">{hero.examFacts.rankAtSacrifice}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5">
                    <span className="opacity-60 block text-[10px] uppercase font-bold">Unit / Regiment</span>
                    <span className="font-semibold">{hero.examFacts.unit}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5">
                    <span className="opacity-60 block text-[10px] uppercase font-bold">Operation</span>
                    <span className="font-semibold">{hero.examFacts.operation}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5">
                    <span className="opacity-60 block text-[10px] uppercase font-bold">Key Peak / Sector</span>
                    <span className="font-semibold">{hero.examFacts.keyPeakOrSector}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 block mb-2">
                    High-Yield Trivia:
                  </span>
                  <ul className="text-xs space-y-1.5">
                    {hero.examFacts.notableTrivia.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
