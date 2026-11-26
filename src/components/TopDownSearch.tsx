"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  X,
  Medal,
  Rocket,
  Flame,
  Shield,
  Landmark,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { HEROES_DATA } from "@/data/heroes";
import { DEFENCE_TECHNOLOGY_DATA } from "@/data/technologies";
import { MAJOR_WARS_AND_OPERATIONS } from "@/data/historyAndWars";
import { ARMED_FORCES_BRANCHES } from "@/data/armedForces";
import { DEFENCE_INSTITUTIONS_DATA } from "@/data/institutions";

export interface SearchResultItem {
  id: string;
  title: string;
  subTitle: string;
  category: "Hero" | "Technology" | "War & Operation" | "Armed Forces" | "Institution";
  href: string;
  tag: string;
}

export default function TopDownSearch({ className = "" }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut: Ctrl+K or / to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Multi-token robust search algorithm
  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const tokens = trimmed.split(/\s+/).filter(Boolean);
    const results: SearchResultItem[] = [];

    // 1. Search Defence Technologies & Missiles (including Agni-V MIRV, BrahMos, etc.)
    DEFENCE_TECHNOLOGY_DATA.forEach((t) => {
      const specText = t.keySpecifications.map((s) => `${s.label} ${s.value}`).join(" ");
      const fullText = [
        t.name,
        t.category,
        t.subCategory,
        t.role,
        t.origin,
        t.developerOrManufacturer,
        t.overview,
        specText,
        ...(t.examHighlights || [])
      ]
        .join(" ")
        .toLowerCase();

      const allMatch = tokens.every((token) => fullText.includes(token));
      if (allMatch) {
        results.push({
          id: `tech-${t.id}`,
          title: t.name,
          subTitle: `${t.category} • ${t.role}`,
          category: "Technology",
          href: `/technology?item=${t.id}`,
          tag: t.category
        });
      }
    });

    // 2. Search Heroes
    HEROES_DATA.forEach((h) => {
      const fullText = [
        h.name,
        h.rank,
        h.regimentUnit,
        h.conflict,
        h.gallantryAward,
        h.hometown,
        h.shortBio,
        h.mottoOrCallsign,
        h.examFacts.operation,
        h.examFacts.keyPeakOrSector,
        ...(h.examFacts.notableTrivia || [])
      ]
        .join(" ")
        .toLowerCase();

      const allMatch = tokens.every((token) => fullText.includes(token));
      if (allMatch) {
        results.push({
          id: `hero-${h.id}`,
          title: h.name,
          subTitle: `${h.rank} • ${h.regimentUnit} • ${h.conflict}`,
          category: "Hero",
          href: `/heroes/${h.id}`,
          tag: h.gallantryAward
        });
      }
    });

    // 3. Search Wars & Operations
    MAJOR_WARS_AND_OPERATIONS.forEach((w) => {
      const battleText = w.majorBattles.map((b) => `${b.name} ${b.location}`).join(" ");
      const fullText = [
        w.name,
        w.year,
        w.theatre,
        w.strategicObjective,
        w.codeName || "",
        w.background,
        battleText,
        ...(w.examHighlights || [])
      ]
        .join(" ")
        .toLowerCase();

      const allMatch = tokens.every((token) => fullText.includes(token));
      if (allMatch) {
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

    // 4. Search Defence Institutions
    DEFENCE_INSTITUTIONS_DATA.forEach((inst) => {
      const fullText = [
        inst.name,
        inst.hindiName,
        inst.type,
        inst.location,
        inst.state,
        inst.overview,
        inst.motto,
        inst.mottoTranslation,
        ...(inst.examHighlights || [])
      ]
        .join(" ")
        .toLowerCase();

      const allMatch = tokens.every((token) => fullText.includes(token));
      if (allMatch) {
        results.push({
          id: `inst-${inst.id}`,
          title: inst.name,
          subTitle: `${inst.type} • ${inst.location}`,
          category: "Institution",
          href: `/institutions#${inst.id}`,
          tag: inst.type.split(" ")[0]
        });
      }
    });

    // 5. Search Armed Forces Branches
    ARMED_FORCES_BRANCHES.forEach((b) => {
      const fullText = [
        b.name,
        b.hindiName,
        b.motto,
        b.mottoTranslation,
        b.specialForce.name,
        b.specialForce.operationalProfile
      ]
        .join(" ")
        .toLowerCase();

      const allMatch = tokens.every((token) => fullText.includes(token));
      if (allMatch) {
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

  const trendingSearches = [
    "Agni-V MIRV",
    "Capt Vikram Batra",
    "BrahMos Missile",
    "Operation Vijay",
    "National Defence Academy",
    "INS Vikrant"
  ];

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Normal Inline Search Input */}
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          placeholder="Search heroes, missiles, battles, medals..."
          className="w-full h-9 pl-9 pr-16 rounded-xl bg-slate-900/80 hover:bg-slate-900 focus:bg-slate-900 border border-slate-700/70 focus:border-amber-500/60 text-slate-100 placeholder:text-slate-400/80 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all shadow-inner"
        />

        <Search className="absolute left-3 w-4 h-4 text-amber-400 pointer-events-none" />

        <div className="absolute right-2.5 flex items-center gap-1">
          {query ? (
            <button
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 pointer-events-none">
              Ctrl+K
            </kbd>
          )}
        </div>
      </div>

      {/* Top-Down Dropdown Menu (Directly Below Input) */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-[#0e131d]/98 border border-slate-700/80 rounded-2xl shadow-2xl shadow-black/90 backdrop-blur-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          {query.trim() === "" ? (
            // Suggested Searches
            <div className="p-3">
              <div className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Suggested Searches</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1.5">
                {trendingSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQuery(term);
                      inputRef.current?.focus();
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs bg-slate-800/80 hover:bg-amber-500/20 hover:text-amber-300 text-slate-300 border border-slate-700/60 transition-colors text-left"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.length > 0 ? (
            // Search Results List
            <div className="max-h-[380px] overflow-y-auto divide-y divide-slate-800/50 p-1.5">
              <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-500 tracking-wider flex items-center justify-between">
                <span>Matching Items</span>
                <span className="text-amber-400/90">{searchResults.length} Results</span>
              </div>

              {searchResults.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setIsOpen(false);
                    setQuery("");
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800/70 transition-colors group"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="mt-0.5 p-1.5 rounded-lg bg-slate-800/90 border border-slate-700 text-amber-400 group-hover:bg-amber-500/20 group-hover:border-amber-500/40 transition-colors shrink-0">
                      {item.category === "Hero" && <Medal className="w-3.5 h-3.5" />}
                      {item.category === "Technology" && <Rocket className="w-3.5 h-3.5" />}
                      {item.category === "War & Operation" && <Flame className="w-3.5 h-3.5" />}
                      {item.category === "Armed Forces" && <Shield className="w-3.5 h-3.5" />}
                      {item.category === "Institution" && <Landmark className="w-3.5 h-3.5" />}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-100 group-hover:text-amber-300 transition-colors truncate">
                          {item.title}
                        </span>
                        <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-slate-800 text-amber-400/90 border border-slate-700 shrink-0 leading-none">
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">
                        {item.subTitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                </Link>
              ))}
            </div>
          ) : (
            // No Results
            <div className="p-5 text-center text-slate-400">
              <p className="text-xs font-semibold text-slate-300">
                No matches found for &quot;{query}&quot;
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Try &quot;Agni-V&quot;, &quot;Vikram Batra&quot;, &quot;BrahMos&quot;, or &quot;Kargil&quot;.
              </p>
            </div>
          )}

          {/* Clean Dropdown Footer */}
          <div className="px-3 py-1.5 bg-slate-950/70 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500">
            <span>Press <kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-300">ESC</kbd> to close</span>
            <span className="text-amber-400/80 font-medium">Veer Bharat Search</span>
          </div>
        </div>
      )}
    </div>
  );
}
