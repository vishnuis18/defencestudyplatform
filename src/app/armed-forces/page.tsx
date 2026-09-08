"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Shield,
  Award,
  BookOpen,
  MapPin,
  ChevronRight,
  GraduationCap,
  Sparkles,
  Layers,
  ArrowRight,
  Flag,
  Anchor,
  Plane,
  Compass
} from "lucide-react";
import {
  ARMED_FORCES_BRANCHES,
  EQUIVALENT_RANKS,
  FAMOUS_REGIMENTS,
  ArmedForceBranch
} from "@/data/armedForces";

export default function ArmedForcesPage() {
  const [selectedBranchId, setSelectedBranchId] = useState<string>("army");
  const [activeTab, setActiveTab] = useState<"branches" | "ranks" | "regiments">("branches");

  const currentBranch =
    ARMED_FORCES_BRANCHES.find((b) => b.id === selectedBranchId) ||
    ARMED_FORCES_BRANCHES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
          <Shield className="w-3.5 h-3.5 text-amber-400" />
          <span>The Guardians of the Republic</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
          INDIAN ARMED FORCES DIRECTORY
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          The complete organizational matrix of the Indian Army, Indian Navy, Indian Air Force, and Indian Coast Guard. Commands, equivalent rank structures, training academies, and legendary regimental battle honors.
        </p>
      </div>

      {/* Main Section Navigation Switcher */}
      <div className="flex justify-center">
        <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-2xl flex flex-wrap gap-1 shadow-lg">
          <button
            onClick={() => setActiveTab("branches")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "branches"
                ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Service Branches</span>
          </button>

          <button
            onClick={() => setActiveTab("ranks")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "ranks"
                ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Equivalent Rank Hierarchy</span>
          </button>

          <button
            onClick={() => setActiveTab("regiments")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "regiments"
                ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Flag className="w-4 h-4" />
            <span>Famous Regiments</span>
          </button>
        </div>
      </div>

      {/* 1. SERVICE BRANCHES TAB */}
      {activeTab === "branches" && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Branch Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ARMED_FORCES_BRANCHES.map((b) => (
              <button
                key={b.id}
                onClick={() => setSelectedBranchId(b.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  selectedBranchId === b.id
                    ? "bg-slate-800 border-amber-500 shadow-xl ring-1 ring-amber-500/50"
                    : "bg-slate-900/70 border-slate-800 hover:bg-slate-800/60"
                }`}
              >
                <div className="flex items-center justify-between text-xs text-amber-400 font-serif mb-1">
                  <span>{b.hindiName}</span>
                  {b.id === "army" && <Shield className="w-4 h-4" />}
                  {b.id === "navy" && <Anchor className="w-4 h-4" />}
                  {b.id === "air-force" && <Plane className="w-4 h-4" />}
                  {b.id === "coast-guard" && <Compass className="w-4 h-4" />}
                </div>
                <h3 className="text-base font-bold text-slate-100">{b.name}</h3>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  &quot;{b.motto}&quot;
                </span>
              </button>
            ))}
          </div>

          {/* Selected Branch Overview Banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    {currentBranch.hindiName}
                  </span>
                  <span className="text-slate-500">•</span>
                  <span className="text-xs text-slate-400">Est. {currentBranch.establishedDate}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-100">
                  {currentBranch.name}
                </h2>
                <p className="text-sm font-serif italic text-amber-300 font-semibold mt-1">
                  Motto: &quot;{currentBranch.motto}&quot; ({currentBranch.mottoTranslation})
                </p>
                <p className="text-[11px] text-slate-400">
                  Origin: {currentBranch.mottoOrigin}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs space-y-1 shrink-0">
                <div>Chief: <strong className="text-slate-200">{currentBranch.currentChiefTitle}</strong></div>
                <div>Headquarters: <strong className="text-slate-200">{currentBranch.headquarters.split(",")[0]}</strong></div>
                <div>Supreme Commander: <strong className="text-amber-400">{currentBranch.supremeCommander}</strong></div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentBranch.historySummary}
            </p>

            {/* Special Forces Callout */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-950/30 via-slate-950 to-slate-950 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-amber-400 block mb-1">
                  Elite Special Force
                </span>
                <h4 className="text-base font-bold text-slate-100">
                  {currentBranch.specialForce.name}
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Motto: &quot;{currentBranch.specialForce.motto}&quot; • Insignia: {currentBranch.specialForce.insignia}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Profile: {currentBranch.specialForce.operationalProfile}
                </p>
              </div>
            </div>

            {/* Operational Commands Matrix */}
            <div>
              <h3 className="text-base font-bold text-slate-100 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Operational Commands &amp; Headquarters ({currentBranch.commands.length})</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {currentBranch.commands.map((cmd, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-sm text-slate-100 font-bold">{cmd.name}</strong>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                        {cmd.hq}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      State / Region: <span className="text-slate-300">{cmd.state}</span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                      {cmd.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Exam Highlights Box */}
            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                Key Exam Points for CDS / NDA:
              </span>
              <ul className="text-xs text-emerald-200/90 space-y-1.5">
                {currentBranch.examHighlights.map((hi, idx) => (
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

      {/* 2. EQUIVALENT RANKS HIERARCHY TAB */}
      {activeTab === "ranks" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-100">
                Inter-Service Equivalent Rank Comparison
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Frequently tested in CDS, NDA, and AFCAT. Commissioned Officer and JCO equivalence table from 5-Star to Second Lieutenant.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-950 border-b border-slate-800 text-slate-300">
                    <th className="p-3.5 font-bold text-amber-400">Indian Army</th>
                    <th className="p-3.5 font-bold text-cyan-400">Indian Navy</th>
                    <th className="p-3.5 font-bold text-sky-400">Indian Air Force</th>
                    <th className="p-3.5 font-bold text-slate-400">Insignia / Badge</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {EQUIVALENT_RANKS.map((rank, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-slate-850/60 transition-colors"
                    >
                      <td className="p-3.5 font-semibold text-slate-100">
                        {rank.army}
                      </td>
                      <td className="p-3.5 text-slate-200">{rank.navy}</td>
                      <td className="p-3.5 text-slate-200">{rank.airForce}</td>
                      <td className="p-3.5 text-slate-400 text-xs">{rank.insigniaDescription}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-1 text-slate-400">
              <strong className="text-amber-400 block font-semibold">Important Exam Mnemonic:</strong>
              <p>Army: 2nd Lt (obsolete) → Lt → Capt → Maj → Lt Col → Col → Brig → Maj Gen → Lt Gen → Gen → Field Marshal.</p>
              <p>Air Force: Flying Officer → Flt Lt → Sqn Ldr → Wing Cdr → Group Capt → Air Cdre → Air Vice Marshal → Air Marshal → Air Chief Marshal → Marshal of the IAF.</p>
            </div>
          </div>
        </div>
      )}

      {/* 3. FAMOUS REGIMENTS TAB */}
      {activeTab === "regiments" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-slate-100">
              Famous Regiments of the Indian Army
            </h2>
            <p className="text-xs text-slate-400">
              Battle honors, war cries, and mottos that have struck fear in adversaries across the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FAMOUS_REGIMENTS.map((reg, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {reg.arm}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      Est. {reg.established.split(" ")[0]}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-100">{reg.name}</h3>

                  <div className="text-xs space-y-1 text-slate-300">
                    <div>Motto: <strong className="text-amber-400">{reg.motto}</strong></div>
                    <div>War Cry: <strong className="text-emerald-400">{reg.warCry}</strong></div>
                    <div>Centre: <span className="text-slate-400">{reg.regimentalCentre}</span></div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed pt-1">
                    {reg.keyFact}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Notable Wars:
                  </span>
                  <div className="flex flex-wrap gap-1 text-[11px] text-slate-300">
                    {reg.notableWars.map((w, wIdx) => (
                      <span key={wIdx} className="px-2 py-0.5 bg-slate-950 rounded border border-slate-800">
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
