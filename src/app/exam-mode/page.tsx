"use client";

import React from "react";
import { GraduationCap, Trophy, Flame, CheckCircle2, Bookmark, HelpCircle } from "lucide-react";
import ExamQuizEngine from "@/components/ExamQuizEngine";

export default function ExamModePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
          <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
          <span>Competitive Examination Simulator</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
          DEFENCE EXAM MODE &amp; MCQ ENGINE
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Meticulously crafted for CDS (General Knowledge), NDA (General Ability Test - GAT), AFCAT (Military Aptitude &amp; GK), CAPF (Assistant Commandant), and Agniveer. Instant score tracking, accuracy analytics, streak counters, and detailed rationales.
        </p>
      </div>

      {/* Main Quiz Engine */}
      <ExamQuizEngine />

      {/* Exam Syllabus Tips Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" />
          <span>High-Yield Defence Exam Preparation Strategy</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <strong className="text-amber-400 block font-bold">1. UPSC CDS &amp; NDA GAT Paper</strong>
            <p className="text-slate-300 leading-relaxed">
              Consistently features 8 to 12 direct questions on joint military exercises (e.g. Yudh Abhyas, Malabar), newly tested missiles (Agni-V, BrahMos), Army/Navy commands, and Gallantry recipients.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <strong className="text-cyan-400 block font-bold">2. IAF AFCAT Military Aptitude</strong>
            <p className="text-slate-300 leading-relaxed">
              Focuses heavily on aircraft classifications (Tejas Mk-1A, Rafale, Su-30MKI), IAF Commands and airbases (Ambala, Hasimara, Sulur), mottos, and equivalent ranks across the three wings.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <strong className="text-emerald-400 block font-bold">3. SSB Interview Preparation (GTO &amp; IO)</strong>
            <p className="text-slate-300 leading-relaxed">
              Interviewing Officers (IO) frequently test awareness of current military standoff zones (Galwan, Pangong Tso, Siachen) and expect Officer Like Qualities (OLQ) illustrated through stories of war heroes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
