"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Landmark, GraduationCap, Building2, MapPin, Award, ArrowRight, ExternalLink } from "lucide-react";
import { DEFENCE_INSTITUTIONS_DATA } from "@/data/institutions";

export default function InstitutionsPage() {
  const [selectedType, setSelectedType] = useState<string>("All");

  const types = [
    "All",
    "Premier Officer Academy",
    "R&D Organization"
  ];

  const filteredInstitutions = DEFENCE_INSTITUTIONS_DATA.filter(
    (inst) => selectedType === "All" || inst.type === selectedType
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
          <Landmark className="w-3.5 h-3.5 text-amber-400" />
          <span>Cradles of Military Leadership</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
          DEFENCE INSTITUTIONS &amp; ACADEMIES
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          The premier commissioning academies that shape Gentlemen and Lady Cadets into officers of the Indian Armed Forces. Entry routes, training timelines, mottos, and passing-out parade traditions.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex justify-center gap-2">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedType(t)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedType === t
                ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-950/40"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Institutions Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredInstitutions.map((inst) => (
          <div
            key={inst.id}
            className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-xl transition-all space-y-5 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {inst.type}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Est. {inst.established.split(" ")[0]}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-100">
                  {inst.name}
                </h3>
                <span className="text-xs text-amber-400 font-serif block mt-0.5">
                  {inst.hindiName}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>{inst.location}, {inst.state}</span>
                </div>
              </div>

              {/* Motto callout */}
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs space-y-0.5">
                <strong className="text-amber-400 font-serif block">
                  Motto: &quot;{inst.motto}&quot;
                </strong>
                <span className="text-slate-400">({inst.mottoTranslation})</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {inst.overview}
              </p>

              {/* Entry Routes */}
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                  Entry Routes for Aspirants:
                </span>
                <ul className="text-xs text-slate-200 space-y-1">
                  {inst.entryRoutes.map((r, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Training Duration */}
              {inst.trainingDuration && (
                <div className="text-xs text-slate-400">
                  Training Duration: <strong className="text-slate-200">{inst.trainingDuration}</strong>
                </div>
              )}

              {/* Traditions & Symbols */}
              <div className="p-3 rounded-2xl bg-slate-950/50 border border-slate-800 text-xs space-y-1">
                <strong className="text-slate-300 block font-semibold text-[10px] uppercase">
                  Notable Traditions:
                </strong>
                <ul className="space-y-1 text-slate-400">
                  {inst.traditionsAndSymbols.slice(0, 2).map((trad, idx) => (
                    <li key={idx} className="line-clamp-2 leading-relaxed">
                      • {trad}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Exam Highlights */}
            <div className="pt-4 border-t border-slate-800">
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 block mb-1">
                Aspirant Exam Takeaway:
              </span>
              <p className="text-xs text-emerald-200/90 leading-relaxed">
                {inst.examHighlights[0]}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Defence Public Sector Undertakings (DPSUs) Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-bold text-slate-100">
            India&apos;s Defence Industrial Ecosystem (DPSUs)
          </h2>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Major Defence Public Sector Undertakings powering indigenous hardware under Make in India:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs pt-1">
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <strong className="text-cyan-400 block font-bold">Hindustan Aeronautics Ltd (HAL)</strong>
            <span className="text-slate-300">HQ: Bengaluru. Manufactures Tejas fighter, Su-30MKI, LCH Prachand, ALH Dhruv.</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <strong className="text-cyan-400 block font-bold">Bharat Dynamics Ltd (BDL)</strong>
            <span className="text-slate-300">HQ: Hyderabad. Primary manufacturer of Astra, Akash, and anti-tank guided missiles.</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <strong className="text-cyan-400 block font-bold">Mazagon Dock Shipbuilders (MDL)</strong>
            <span className="text-slate-300">HQ: Mumbai. Premier naval shipyard constructing P15B destroyers and Scorpene submarines.</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <strong className="text-cyan-400 block font-bold">Bharat Electronics Ltd (BEL)</strong>
            <span className="text-slate-300">HQ: Bengaluru. Supplies radars, electronic warfare systems, avionics, and naval sonars.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
