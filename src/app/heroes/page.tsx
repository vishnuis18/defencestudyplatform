"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Medal,
  Search,
  BookOpen,
  Filter,
  ArrowRight,
  Shield,
  Award,
  Sparkles,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import { HEROES_DATA, HeroProfile, ALL_21_PVC_RECIPIENTS } from "@/data/heroes";
import HeroStorybookModal from "@/components/HeroStorybookModal";

export default function HeroesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedConflict, setSelectedConflict] = useState("All");
  const [selectedAward, setSelectedAward] = useState("All");
  const [selectedHero, setSelectedHero] = useState<HeroProfile | null>(null);

  const conflicts = [
    "All",
    "Kargil War (Operation Vijay)",
    "Indo-Pakistani War of 1971",
    "Operation Meghdoot (Siachen Glacier)",
    "Sino-Indian War of 1962",
    "Indo-Pakistani War of 1947–1948",
    "Kupwara Counter-Insurgency",
    "Operation Black Tornado (26/11 Mumbai Attacks)"
  ];

  const awards = [
    "All",
    "Param Vir Chakra",
    "Maha Vir Chakra",
    "Ashoka Chakra"
  ];

  const filteredHeroes = useMemo(() => {
    return HEROES_DATA.filter((hero) => {
      const matchSearch =
        hero.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hero.regimentUnit.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hero.hometown.toLowerCase().includes(searchQuery.toLowerCase());
      const matchConflict =
        selectedConflict === "All" || hero.conflict === selectedConflict;
      const matchAward =
        selectedAward === "All" || hero.gallantryAward === selectedAward;
      return matchSearch && matchConflict && matchAward;
    });
  }, [searchQuery, selectedConflict, selectedAward]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
          <Medal className="w-3.5 h-3.5 text-amber-400" />
          <span>Digital Library of Valor</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
          STORIES OF SUPREME SACRIFICE
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Interactive digital storybooks honoring the bravehearts who laid down their lives for the Republic. Each hero profile is presented as a chronological manuscript with combat maps, famous quotes, and exam revision facts.
        </p>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hero by name, unit, or hometown (e.g. Vikram Batra, 13 JAK RIF)..."
              className="w-full bg-slate-950 text-slate-100 placeholder:text-slate-500 text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>

          {/* Conflict Filter */}
          <div className="w-full md:w-64">
            <select
              value={selectedConflict}
              onChange={(e) => setSelectedConflict(e.target.value)}
              className="w-full bg-slate-950 text-slate-200 border border-slate-800 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-500"
            >
              <option value="All">All Conflicts &amp; Operations</option>
              {conflicts.filter((c) => c !== "All").map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Award Filter */}
          <div className="w-full md:w-52">
            <select
              value={selectedAward}
              onChange={(e) => setSelectedAward(e.target.value)}
              className="w-full bg-slate-950 text-slate-200 border border-slate-800 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-500"
            >
              <option value="All">All Gallantry Awards</option>
              {awards.filter((a) => a !== "All").map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Heroes Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHeroes.map((hero) => (
          <div
            key={hero.id}
            className="bg-slate-900 border border-slate-800 hover:border-amber-500/60 rounded-3xl p-6 shadow-xl transition-all flex flex-col justify-between group"
          >
            <div className="space-y-4">
              {/* Top Meta */}
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {hero.gallantryAward}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {hero.conflictYear}
                </span>
              </div>

              {/* Title & Hindi name */}
              <div>
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                  {hero.name}
                </h3>
                {hero.hindiName && (
                  <span className="text-xs text-slate-400 font-serif block">
                    {hero.hindiName}
                  </span>
                )}
                <p className="text-xs text-amber-400/90 font-medium mt-1">
                  {hero.rank} • {hero.regimentUnit}
                </p>
              </div>

              {/* Hometown & Conflict */}
              <div className="text-xs text-slate-400 space-y-0.5">
                <div>Conflict: <strong className="text-slate-300">{hero.conflict}</strong></div>
                <div>Hometown: <span className="text-slate-300">{hero.hometown}</span></div>
              </div>

              {/* Motto or Quote */}
              {hero.mottoOrCallsign && (
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs italic font-serif text-slate-300">
                  &quot;{hero.mottoOrCallsign}&quot;
                </div>
              )}

              {/* Short Bio */}
              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                {hero.shortBio}
              </p>

              {/* Chapter count badge */}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-[11px] font-semibold text-slate-400 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800">
                  📖 {hero.chapters.length} Digital Chapters
                </span>
                {hero.posthumous && (
                  <span className="text-[11px] font-semibold text-rose-300 bg-rose-950/50 px-2 py-1 rounded-lg border border-rose-800/40">
                    Posthumous Award
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <button
                onClick={() => setSelectedHero(hero)}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow transition-all flex items-center justify-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Open Storybook</span>
              </button>

              <Link
                href={`/heroes/${hero.id}`}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                title="Open dedicated reader page"
              >
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredHeroes.length === 0 && (
        <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-3xl">
          <p className="text-slate-300 font-semibold">No heroes match the selected criteria.</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedConflict("All");
              setSelectedAward("All");
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Param Vir Chakra Complete Roll of Honour */}
      <div className="pt-10 border-t border-slate-800/80 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-bold text-slate-100">
              Param Vir Chakra: The 21 Immortals
            </h2>
          </div>
          <Link
            href="/gallantry-awards"
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
          >
            <span>Explore Medal History</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_21_PVC_RECIPIENTS.map((rec) => (
            <div
              key={rec.number}
              onClick={() => {
                if (rec.slug) {
                  const h = HEROES_DATA.find((x) => x.id === rec.slug);
                  if (h) setSelectedHero(h);
                }
              }}
              className={`p-3 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                rec.slug
                  ? "bg-slate-900 border-slate-800 hover:border-amber-500/50 cursor-pointer"
                  : "bg-slate-950/60 border-slate-800/80"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-purple-900/40 text-purple-300 font-mono font-bold flex items-center justify-center shrink-0 border border-purple-700/50">
                  {rec.number}
                </span>
                <div>
                  <strong className="text-slate-200 block">{rec.name}</strong>
                  <span className="text-[11px] text-slate-400">{rec.conflict} ({rec.year})</span>
                </div>
              </div>
              {rec.slug && (
                <span className="text-[10px] font-bold text-amber-400 uppercase">
                  Story →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Storybook Modal */}
      {selectedHero && (
        <HeroStorybookModal
          hero={selectedHero}
          isOpen={!!selectedHero}
          onClose={() => setSelectedHero(null)}
        />
      )}
    </div>
  );
}
