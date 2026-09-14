"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Rocket,
  Search,
  Filter,
  Shield,
  Plane,
  Anchor,
  Crosshair,
  ExternalLink,
  ChevronRight,
  Info,
  CheckCircle2,
  GraduationCap
} from "lucide-react";
import { DEFENCE_TECHNOLOGY_DATA, DefenceTechnologyItem } from "@/data/technologies";

export default function TechnologyPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeItemModal, setActiveItemModal] = useState<DefenceTechnologyItem | null>(null);

  const categories = [
    "All",
    "Missiles",
    "Aircraft",
    "Warships & Submarines",
    "Ground Weapons & Armour"
  ];

  const filteredItems = useMemo(() => {
    return DEFENCE_TECHNOLOGY_DATA.filter((item) => {
      const matchCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.developerOrManufacturer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold uppercase tracking-wider">
          <Rocket className="w-3.5 h-3.5 text-cyan-400" />
          <span>Atmanirbhar Bharat &amp; Indigenous Modernization</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
          DEFENCE TECHNOLOGY &amp; WEAPONS LIBRARY
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Comprehensive technical and operational specifications for India&apos;s strategic missiles, supersonic fighters, aircraft carriers, ballistic submarines, and artillery systems.
        </p>
      </div>

      {/* Toolbar: Categories & Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-950/50"
                    : "bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="w-full md:w-72 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search BrahMos, Tejas, Vikrant, Agni..."
              className="w-full bg-slate-950 text-slate-100 placeholder:text-slate-500 text-xs pl-9 pr-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-3xl p-6 shadow-xl transition-all flex flex-col justify-between group"
          >
            <div className="space-y-4">
              {/* Category & Status */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-950 text-cyan-300 border border-slate-800">
                  {item.subCategory}
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {item.status}
                </span>
              </div>

              {/* Title & Origin */}
              <div>
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Origin: <span className="text-slate-300">{item.origin}</span>
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Developer: <span className="text-slate-300">{item.developerOrManufacturer}</span>
                </p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                {item.overview}
              </p>

              {/* Top Key Specs Box */}
              <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-1 text-xs">
                {item.keySpecifications.slice(0, 3).map((spec, idx) => (
                  <div key={idx} className="flex items-start justify-between text-[11px] gap-2">
                    <span className="text-slate-400">{spec.label}:</span>
                    <span className="font-semibold text-slate-200 text-right">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Exam Highlight Tag */}
              {item.examHighlights.length > 0 && (
                <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-[11px] text-emerald-300 line-clamp-2">
                  <strong className="text-emerald-400 font-bold">Exam Note: </strong>
                  {item.examHighlights[0]}
                </div>
              )}
            </div>

            {/* Modal Detail Opener */}
            <div className="pt-5 mt-3 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => setActiveItemModal(item)}
                className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-1.5"
              >
                <span>View Full Specifications &amp; Facts</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-3xl">
          <p className="text-slate-300 font-semibold">No equipment matches this filter.</p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Technology Detail Modal */}
      {activeItemModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
          <div
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto no-scrollbar bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {activeItemModal.category}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {activeItemModal.status}
                </span>
              </div>
              <button
                onClick={() => setActiveItemModal(null)}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-100">
                {activeItemModal.name}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Role: <strong className="text-slate-300">{activeItemModal.role}</strong>
              </p>
              <p className="text-xs text-slate-400">
                Developer / Manufacturer: <span className="text-slate-300">{activeItemModal.developerOrManufacturer}</span>
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activeItemModal.overview}
            </p>

            {/* Specifications Table */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                Full Technical Specifications:
              </h3>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 divide-y divide-slate-800 text-xs">
                {activeItemModal.keySpecifications.map((spec, idx) => (
                  <div key={idx} className="p-3 flex items-start justify-between gap-4">
                    <span className="text-slate-400 font-medium">{spec.label}</span>
                    <span className="text-slate-200 font-semibold text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Combat History & Milestones */}
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs space-y-1">
              <strong className="text-cyan-400 uppercase tracking-wider text-[10px] block font-bold">
                Operational Milestones &amp; Deployment:
              </strong>
              <p className="text-slate-300 leading-relaxed">
                {activeItemModal.combatHistoryOrMilestone}
              </p>
            </div>

            {/* Exam Highlights */}
            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-xs space-y-1.5">
              <strong className="text-emerald-400 uppercase tracking-wider text-[10px] block font-bold">
                What Aspirants Should Remember (CDS / NDA):
              </strong>
              <ul className="space-y-1 text-emerald-200/90">
                {activeItemModal.examHighlights.map((hi, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{hi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
