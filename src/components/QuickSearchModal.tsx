"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Search, X, Shield, Medal, Rocket, Flame, BookOpen, Compass, ArrowRight } from "lucide-react";
import { HEROES_DATA } from "@/data/heroes";
import { DEFENCE_TECHNOLOGY_DATA } from "@/data/technologies";
import { MAJOR_WARS_AND_OPERATIONS } from "@/data/historyAndWars";
import { ARMED_FORCES_BRANCHES } from "@/data/armedForces";

interface SearchResultItem {
  id: string;
  title: string;
  subTitle: string;
  category: "Hero" | "Technology" | "War & Operation" | "Armed Forces";
  href: string;
  tag: string;
}

export default function QuickSearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Trigger open handled by parent
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    const results: SearchResultItem[] = [];

    // Search Heroes
    HEROES_DATA.forEach((h) => {
      if (
        h.name.toLowerCase().includes(q) ||
        h.regimentUnit.toLowerCase().includes(q) ||
        h.conflict.toLowerCase().includes(q) ||
        h.gallantryAward.toLowerCase().includes(q) ||
        h.hometown.toLowerCase().includes(q)
      ) {
        results.push({
          id: `hero-${h.id}`,
          title: h.name,
          subTitle: `${h.rank} • ${h.regimentUnit} • ${h.gallantryAward}`,
          category: "Hero",
          href: `/heroes/${h.id}`,
          tag: h.gallantryAward
        });
      }
    });

    // Search Tech & Weapons
    DEFENCE_TECHNOLOGY_DATA.forEach((t) => {
      if (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.role.toLowerCase().includes(q) ||
        t.developerOrManufacturer.toLowerCase().includes(q)
      ) {
        results.push({
          id: `tech-${t.id}`,
          title: t.name,
          subTitle: `${t.category} • ${t.subCategory} • ${t.origin}`,
          category: "Technology",
          href: `/technology?item=${t.id}`,
          tag: t.category
        });
      }
    });

    // Search Wars & Operations
    MAJOR_WARS_AND_OPERATIONS.forEach((w) => {
      if (
        w.name.toLowerCase().includes(q) ||
        w.theatre.toLowerCase().includes(q) ||
        w.strategicObjective.toLowerCase().includes(q) ||
        w.codeName?.toLowerCase().includes(q)
      ) {
        results.push({
          id: `war-${w.id}`,
          title: w.name,
          subTitle: `${w.year} • ${w.theatre}`,
          category: "War & Operation",
          href: `/history-operations#${w.id}`,
          tag: w.year
        });
      }
    });

    // Search Armed Forces
    ARMED_FORCES_BRANCHES.forEach((b) => {
      if (b.name.toLowerCase().includes(q) || b.motto.toLowerCase().includes(q)) {
        results.push({
          id: `branch-${b.id}`,
          title: b.name,
          subTitle: `Motto: "${b.motto}" (${b.mottoTranslation})`,
          category: "Armed Forces",
          href: `/armed-forces#${b.id}`,
          tag: "Service Branch"
        });
      }
    });

    return results.slice(0, 8);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        {/* Search input bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-950/60">
          <Search className="w-5 h-5 text-amber-400 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search heroes, missiles, battles, aircraft, commands... (e.g. Vikram Batra, BrahMos, Kargil)"
            className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 text-base focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-slate-400 hover:text-slate-200 p-1 mr-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 text-xs font-mono bg-slate-800 text-slate-400 rounded border border-slate-700 hover:bg-slate-700"
          >
            ESC
          </button>
        </div>

        {/* Results / Suggestion List */}
        <div className="max-h-[60vh] overflow-y-auto p-3 divide-y divide-slate-800/40">
          {query.trim() === "" ? (
            <div className="p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Trending Search Topics
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "Capt Vikram Batra",
                  "BrahMos Missile",
                  "Agni-V MIRV",
                  "Operation Vijay",
                  "INS Vikrant",
                  "Battle of Basantar",
                  "Indian Army Commands",
                  "Siachen Meghdoot"
                ].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-full text-xs bg-slate-800/80 hover:bg-amber-500/20 hover:text-amber-300 text-slate-300 border border-slate-700/60 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.length > 0 ? (
            searchResults.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/60 transition-colors group"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 p-2 rounded-lg bg-slate-800 border border-slate-700 text-amber-400 group-hover:bg-amber-500/20 group-hover:border-amber-500/40 transition-colors">
                    {item.category === "Hero" && <Medal className="w-4 h-4" />}
                    {item.category === "Technology" && <Rocket className="w-4 h-4" />}
                    {item.category === "War & Operation" && <Flame className="w-4 h-4" />}
                    {item.category === "Armed Forces" && <Shield className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-100 group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </span>
                      <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-slate-800 text-amber-400/90 border border-slate-700">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{item.subTitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
              </Link>
            ))
          ) : (
            <div className="p-8 text-center text-slate-400">
              <p className="text-sm">No exact matches found for &quot;{query}&quot;.</p>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for a hero (e.g. &quot;Bana Singh&quot;), weapon (e.g. &quot;Tejas&quot;), or war (e.g. &quot;1971&quot;).
              </p>
            </div>
          )}
        </div>

        {/* Modal footer */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
          <span>Tip: Press <kbd className="px-1 py-0.5 bg-slate-800 rounded text-slate-300">Ctrl+K</kbd> anywhere to open</span>
          <span className="text-amber-400/80 font-medium">Veer Bharat Knowledge Base</span>
        </div>
      </div>
    </div>
  );
}
