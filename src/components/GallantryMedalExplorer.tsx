"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Medal,
  Award,
  Sparkles,
  Shield,
  BookOpen,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Filter
} from "lucide-react";
import { ALL_21_PVC_RECIPIENTS, PVCRecipient, HEROES_DATA, HeroProfile } from "@/data/heroes";
import HeroStorybookModal from "./HeroStorybookModal";

interface MedalInfo {
  id: string;
  name: string;
  hindiName: string;
  category: "Wartime Gallantry" | "Peacetime Gallantry";
  level: "Highest" | "Second Highest" | "Third Highest";
  ribbonGradient: string;
  ribbonDescription: string;
  institutedYear: string;
  designer: string;
  criteria: string;
  medalDescription: string;
  notableFact: string;
}

export const GALLANTRY_MEDALS: MedalInfo[] = [
  {
    id: "pvc",
    name: "Param Vir Chakra (PVC)",
    hindiName: "परमवीर चक्र",
    category: "Wartime Gallantry",
    level: "Highest",
    ribbonGradient: "bg-purple-700",
    ribbonDescription: "Plain purple ribbon, 32 mm width",
    institutedYear: "26 January 1950 (with effect from 15 August 1947)",
    designer: "Mrs. Savitri Khanolkar (Eve Yvonne Maday de Maros)",
    criteria: "Most conspicuous bravery or some daring or pre-eminent act of valour or self-sacrifice in the presence of the enemy, whether on land, at sea, or in the air.",
    medalDescription: "Circular bronze medal. In the center on the obverse is the State Emblem of India surrounded by four replicas of Indra's Vajra (thunderbolt). On the reverse, 'PARAM VIR CHAKRA' is embossed both in Hindi and English with two lotus flowers.",
    notableFact: "Awarded only 21 times in Indian history (14 posthumously). 20 recipients from the Indian Army and 1 from the Indian Air Force."
  },
  {
    id: "mvc",
    name: "Maha Vir Chakra (MVC)",
    hindiName: "महावीर चक्र",
    category: "Wartime Gallantry",
    level: "Second Highest",
    ribbonGradient: "bg-gradient-to-r from-white via-white 50% to-orange-500 50%",
    ribbonDescription: "Half white and half orange ribbon",
    institutedYear: "26 January 1950",
    designer: "Savitri Khanolkar",
    criteria: "Acts of conspicuous gallantry in the presence of the enemy on land, sea, or air.",
    medalDescription: "Standard circular silver medal with a five-pointed heraldic star embossed with the gilded State Emblem in the center.",
    notableFact: "Over 218 awards have been made, including heroes like Maj Kuldip Singh Chandpuri and Col B. Santosh Babu (Galwan)."
  },
  {
    id: "vrc",
    name: "Vir Chakra (VrC)",
    hindiName: "वीर चक्र",
    category: "Wartime Gallantry",
    level: "Third Highest",
    ribbonGradient: "bg-gradient-to-r from-blue-700 via-blue-700 50% to-orange-500 50%",
    ribbonDescription: "Half dark blue and half orange ribbon",
    institutedYear: "26 January 1950",
    designer: "Savitri Khanolkar",
    criteria: "Acts of gallantry in the presence of the enemy, whether on land, at sea, or in the air.",
    medalDescription: "Circular silver medal with a five-pointed star and Ashoka Chakra surrounded by lotus flowers.",
    notableFact: "Awarded to Wing Commander Abhinandan Varthaman for shooting down a PAF F-16 in February 2019."
  },
  {
    id: "ac",
    name: "Ashoka Chakra (AC)",
    hindiName: "अशोक चक्र",
    category: "Peacetime Gallantry",
    level: "Highest",
    ribbonGradient: "bg-gradient-to-r from-emerald-700 via-orange-500 via-10% to-emerald-700",
    ribbonDescription: "Green ribbon with one orange vertical stripe in center",
    institutedYear: "4 January 1952 (originally Ashoka Chakra Class I)",
    designer: "Ministry of Defence",
    criteria: "Most conspicuous bravery, or some daring or pre-eminent act of valour or self-sacrifice other than in the face of the enemy (e.g. counter-terrorism, disaster rescue).",
    medalDescription: "Circular gold-gilt medal with the Ashoka Chakra embossed in the center surrounded by a lotus wreath.",
    notableFact: "Equivalent in status to the Param Vir Chakra. Awarded to heroes like Maj Mohit Sharma, Maj Sandeep Unnikrishnan, and Neerja Bhanot."
  },
  {
    id: "kc",
    name: "Kirti Chakra (KC)",
    hindiName: "कीर्ति चक्र",
    category: "Peacetime Gallantry",
    level: "Second Highest",
    ribbonGradient: "bg-emerald-700",
    ribbonDescription: "Green ribbon divided into three equal segments by two orange vertical stripes",
    institutedYear: "4 January 1952 (originally Ashoka Chakra Class II)",
    designer: "Ministry of Defence",
    criteria: "Conspicuous gallantry other than in the face of the enemy.",
    medalDescription: "Circular silver medal featuring the Ashoka Chakra with a lotus wreath rim.",
    notableFact: "Equivalent in status to the Maha Vir Chakra."
  },
  {
    id: "sc",
    name: "Shaurya Chakra (SC)",
    hindiName: "शौर्य चक्र",
    category: "Peacetime Gallantry",
    level: "Third Highest",
    ribbonGradient: "bg-emerald-700",
    ribbonDescription: "Green ribbon divided into four equal parts by three vertical orange stripes",
    institutedYear: "4 January 1952 (originally Ashoka Chakra Class III)",
    designer: "Ministry of Defence",
    criteria: "Gallantry other than in the face of the enemy.",
    medalDescription: "Circular bronze medal with the Ashoka Chakra pattern.",
    notableFact: "Equivalent in status to the Vir Chakra."
  }
];

export default function GallantryMedalExplorer() {
  const [selectedMedal, setSelectedMedal] = useState<MedalInfo>(GALLANTRY_MEDALS[0]);
  const [filterEra, setFilterEra] = useState<string>("All");
  const [activeHeroModal, setActiveHeroModal] = useState<HeroProfile | null>(null);

  const filteredRecipients = ALL_21_PVC_RECIPIENTS.filter((r) => {
    if (filterEra === "All") return true;
    if (filterEra === "Posthumous") return r.posthumous;
    if (filterEra === "1947-48") return r.conflict.includes("1947");
    if (filterEra === "1962") return r.conflict.includes("1962");
    if (filterEra === "1965") return r.conflict.includes("1965");
    if (filterEra === "1971") return r.conflict.includes("1971");
    if (filterEra === "Kargil") return r.conflict.includes("Kargil");
    return true;
  });

  const handleOpenRecipientStory = (slug?: string) => {
    if (slug) {
      const hero = HEROES_DATA.find((h) => h.id === slug);
      if (hero) {
        setActiveHeroModal(hero);
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* 6 Gallantry Medals Selector Cards */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
          <Medal className="w-4 h-4 text-amber-400" />
          <span>Select Gallantry Decoration</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {GALLANTRY_MEDALS.map((medal) => {
            const isSelected = selectedMedal.id === medal.id;
            return (
              <button
                key={medal.id}
                onClick={() => setSelectedMedal(medal)}
                className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between ${
                  isSelected
                    ? "bg-slate-800/90 border-amber-500 shadow-lg shadow-amber-950/40 ring-1 ring-amber-500/50"
                    : "bg-slate-900/60 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700"
                }`}
              >
                {/* Ribbon Bar Preview */}
                <div className="w-full h-3.5 rounded mb-3 border border-black/30 overflow-hidden shadow-inner">
                  {medal.id === "pvc" && <div className="w-full h-full bg-purple-700" />}
                  {medal.id === "mvc" && (
                    <div className="w-full h-full flex">
                      <div className="w-1/2 bg-white" />
                      <div className="w-1/2 bg-orange-600" />
                    </div>
                  )}
                  {medal.id === "vrc" && (
                    <div className="w-full h-full flex">
                      <div className="w-1/2 bg-blue-700" />
                      <div className="w-1/2 bg-orange-600" />
                    </div>
                  )}
                  {medal.id === "ac" && (
                    <div className="w-full h-full bg-emerald-700 flex justify-center">
                      <div className="w-1/6 h-full bg-orange-500" />
                    </div>
                  )}
                  {medal.id === "kc" && (
                    <div className="w-full h-full bg-emerald-700 flex justify-center gap-1">
                      <div className="w-1/12 h-full bg-orange-500" />
                      <div className="w-1/12 h-full bg-orange-500" />
                    </div>
                  )}
                  {medal.id === "sc" && (
                    <div className="w-full h-full bg-emerald-700 flex justify-center gap-1">
                      <div className="w-1/12 h-full bg-orange-500" />
                      <div className="w-1/12 h-full bg-orange-500" />
                      <div className="w-1/12 h-full bg-orange-500" />
                    </div>
                  )}
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-400/90 block">
                    {medal.category}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-100 line-clamp-1">
                    {medal.name.split("(")[0]}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-0.5">
                    {medal.level}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Medal Dossier & Specification */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Medal Details Left (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {selectedMedal.category} • {selectedMedal.level}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Instituted: {selectedMedal.institutedYear}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-100">
              {selectedMedal.name}{" "}
              <span className="text-lg font-normal text-amber-400/80">
                ({selectedMedal.hindiName})
              </span>
            </h2>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1 text-xs sm:text-sm">
              <strong className="text-amber-400 uppercase tracking-wider text-[11px] block font-bold">
                Official Award Criteria
              </strong>
              <p className="text-slate-300 leading-relaxed">{selectedMedal.criteria}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950/40 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Ribbon Specification
                </span>
                <p className="text-slate-200">{selectedMedal.ribbonDescription}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/40 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Medal Designer
                </span>
                <p className="text-slate-200">{selectedMedal.designer}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-200/90 leading-relaxed">
              <strong className="text-emerald-400 block mb-0.5 uppercase tracking-wider text-[11px]">
                Exam Highlight &amp; Trivia:
              </strong>
              {selectedMedal.notableFact}
            </div>
          </div>

          {/* Right Visual Emblems Box (4 cols) */}
          <div className="lg:col-span-4 bg-slate-950/80 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-amber-500/20 to-amber-700/20 border-2 border-amber-500/50 flex items-center justify-center shadow-lg shadow-amber-950/50">
              <Medal className="w-12 h-12 text-amber-400" />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-100 block">
                {selectedMedal.name}
              </span>
              <span className="text-xs text-slate-400 block mt-1">
                {selectedMedal.medalDescription}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Complete Index of All 21 Param Vir Chakra Recipients */}
      {selectedMedal.id === "pvc" && (
        <div className="space-y-4 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                <span>The 21 Immortals: Param Vir Chakra Recipients</span>
              </h3>
              <p className="text-xs text-slate-400">
                Click on any recipient to explore their storybook chapters or exam summary
              </p>
            </div>

            {/* Filter Era */}
            <div className="flex flex-wrap gap-1.5">
              {["All", "1947-48", "1962", "1965", "1971", "Kargil", "Posthumous"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilterEra(f)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    filterEra === f
                      ? "bg-amber-500 text-slate-950 font-bold"
                      : "bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of 21 PVCs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredRecipients.map((rec) => (
              <div
                key={rec.number}
                onClick={() => handleOpenRecipientStory(rec.slug)}
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between group ${
                  rec.slug
                    ? "bg-slate-900/90 border-slate-800 hover:border-amber-500/60 hover:bg-slate-800/90 cursor-pointer shadow-md"
                    : "bg-slate-950/60 border-slate-800/80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-purple-900/40 text-purple-300 font-mono font-bold text-xs flex items-center justify-center border border-purple-700/50">
                      {rec.number}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {rec.posthumous && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-950/60 text-rose-300 font-semibold border border-rose-800/40">
                          Posthumous
                        </span>
                      )}
                      <span className="text-[10px] font-mono text-slate-500">
                        {rec.year}
                      </span>
                    </div>
                  </div>

                  <h4 className="text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                    {rec.name}
                  </h4>
                  <p className="text-xs text-amber-400/90 font-medium mt-0.5">
                    {rec.rank} • {rec.unit}
                  </p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {rec.briefCitation}
                  </p>
                </div>

                {rec.slug && (
                  <div className="mt-3 pt-2.5 border-t border-slate-800/60 flex items-center justify-between text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                    <span>Read Storybook</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Storybook Modal when a hero is clicked */}
      {activeHeroModal && (
        <HeroStorybookModal
          hero={activeHeroModal}
          isOpen={!!activeHeroModal}
          onClose={() => setActiveHeroModal(null)}
        />
      )}
    </div>
  );
}
