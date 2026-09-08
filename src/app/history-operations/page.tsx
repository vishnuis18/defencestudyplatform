"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Calendar,
  MapPin,
  Shield,
  Medal,
  ChevronRight,
  BookOpen,
  Sparkles,
  ArrowRight,
  Layers,
  HelpCircle
} from "lucide-react";
import {
  MILITARY_HISTORY_TIMELINE,
  MAJOR_WARS_AND_OPERATIONS,
  WarOperationItem
} from "@/data/historyAndWars";

export default function HistoryAndOperationsPage() {
  const [selectedOperationId, setSelectedOperationId] = useState<string>(
    MAJOR_WARS_AND_OPERATIONS[0].id
  );
  const [activeTab, setActiveTab] = useState<"wars" | "eras">("wars");

  const currentOp =
    MAJOR_WARS_AND_OPERATIONS.find((w) => w.id === selectedOperationId) ||
    MAJOR_WARS_AND_OPERATIONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
          <Flame className="w-3.5 h-3.5 text-amber-400" />
          <span>Chronicles of Indian Arms</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
          MILITARY HISTORY &amp; MAJOR OPERATIONS
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          From ancient Chaturanga armies and Chhatrapati Shivaji Maharaj&apos;s guerilla warfare to the decisive conflicts of 1947, 1962, 1965, 1971, and 1999 Kargil. Detailed operational dossiers for CDS and NDA aspirants.
        </p>
      </div>

      {/* Switcher Tab */}
      <div className="flex justify-center">
        <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-2xl flex gap-1 shadow-lg">
          <button
            onClick={() => setActiveTab("wars")}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "wars"
                ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Major Wars &amp; Operations</span>
          </button>

          <button
            onClick={() => setActiveTab("eras")}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "eras"
                ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Historical Eras (Ancient to WWII)</span>
          </button>
        </div>
      </div>

      {/* 1. MAJOR WARS & OPERATIONS TAB */}
      {activeTab === "wars" && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Operations Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {MAJOR_WARS_AND_OPERATIONS.map((op) => {
              const isSelected = selectedOperationId === op.id;
              return (
                <button
                  key={op.id}
                  onClick={() => setSelectedOperationId(op.id)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    isSelected
                      ? "bg-slate-800 border-amber-500 shadow-xl ring-1 ring-amber-500/50"
                      : "bg-slate-900/70 border-slate-800 hover:bg-slate-800/60"
                  }`}
                >
                  <span className="text-xs font-mono font-bold text-amber-400">
                    {op.year.split(" ")[0]}
                  </span>
                  <h3 className="text-sm font-bold text-slate-100 line-clamp-2 mt-1">
                    {op.name}
                  </h3>
                  <span className="text-[10px] text-slate-500 font-mono block mt-2">
                    {op.majorBattles.length} Battles
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detailed Operation Dossier */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
            {/* Header Meta */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {currentOp.year}
                  </span>
                  {currentOp.codeName && (
                    <span className="text-xs font-mono text-slate-400">
                      Code: {currentOp.codeName}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-100">
                  {currentOp.name}
                </h2>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>Theatre: {currentOp.theatre}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-1 shrink-0">
                <span className="text-slate-400 block font-semibold text-[10px] uppercase">Key Commanders:</span>
                {currentOp.commandersAndLeaders.map((cmd, idx) => (
                  <div key={idx} className="text-slate-200 font-medium">
                    • {cmd}
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Background & Objectives */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 text-xs sm:text-sm">
                <strong className="text-amber-400 uppercase tracking-wider text-[11px] block font-bold">
                  Historical Background:
                </strong>
                <p className="text-slate-300 leading-relaxed">
                  {currentOp.background}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 text-xs sm:text-sm">
                <strong className="text-amber-400 uppercase tracking-wider text-[11px] block font-bold">
                  Strategic Objective:
                </strong>
                <p className="text-slate-300 leading-relaxed">
                  {currentOp.strategicObjective}
                </p>
              </div>
            </div>

            {/* Major Battles */}
            <div>
              <h3 className="text-base font-bold text-slate-100 mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Decisive Battles of the Campaign</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentOp.majorBattles.map((b, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1 text-xs"
                  >
                    <strong className="text-sm font-bold text-slate-100 block">
                      {b.name}
                    </strong>
                    <span className="text-[11px] text-amber-400 block font-medium">
                      Location: {b.location}
                    </span>
                    <p className="text-slate-400 pt-1 leading-relaxed">
                      {b.significance}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Heroes and Citations */}
            <div>
              <h3 className="text-base font-bold text-slate-100 mb-3 flex items-center gap-2">
                <Medal className="w-4 h-4 text-amber-400" />
                <span>Gallantry Heroes &amp; Citations</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {currentOp.keyHeroes.map((h, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-100 text-sm font-bold">{h.name}</strong>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                        {h.award.split(" ")[0]}
                      </span>
                    </div>
                    <p className="text-slate-400 pt-1 leading-relaxed">
                      {h.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcome & Treaty */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs sm:text-sm space-y-1">
              <strong className="text-slate-200 block font-bold">
                Military Outcome &amp; Strategic Realignment:
              </strong>
              <p className="text-slate-300 leading-relaxed">
                {currentOp.militaryOutcome}
              </p>
              {currentOp.treatyOrSurrender && (
                <p className="text-amber-300/90 pt-1 font-medium">
                  Treaty / Accord: {currentOp.treatyOrSurrender}
                </p>
              )}
            </div>

            {/* Exam Highlights */}
            <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                What CDS / NDA Aspirants Must Remember:
              </span>
              <ul className="text-xs text-emerald-200/90 space-y-1.5">
                {currentOp.examHighlights.map((hi, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{hi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 2. HISTORICAL ERAS TAB */}
      {activeTab === "eras" && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {MILITARY_HISTORY_TIMELINE.map((era, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div>
                  <span className="text-xs font-mono font-bold text-amber-400 block">
                    {era.period}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                    {era.era}
                  </h3>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-950 text-slate-300 border border-slate-800">
                  {era.theme}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {era.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <strong className="text-amber-400 uppercase tracking-wider text-[10px] block font-bold">
                    Military Doctrines &amp; Tactics:
                  </strong>
                  <ul className="space-y-1 text-slate-300">
                    {era.doctrineAndWeapons.map((doc, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-1.5">
                        <span className="text-amber-400">•</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <strong className="text-amber-400 uppercase tracking-wider text-[10px] block font-bold">
                    Key Historical Commanders:
                  </strong>
                  <ul className="space-y-1 text-slate-300">
                    {era.keyFigures.map((fig, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5">
                        <span className="text-amber-400">•</span>
                        <span>{fig}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 text-xs text-emerald-200/90">
                <strong className="text-emerald-400 uppercase tracking-wider text-[10px] block mb-1 font-bold">
                  Exam Takeaways:
                </strong>
                <ul className="space-y-1">
                  {era.examTakeaways.map((take, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-1.5">
                      <span className="text-emerald-400">•</span>
                      <span>{take}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
