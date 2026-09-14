"use client";

import React, { useState } from "react";
import {
  MapPin,
  Shield,
  Crosshair,
  Medal
} from "lucide-react";
import { STRATEGIC_MAP_LOCATIONS } from "@/data/mapLocations";

export default function StrategicDefenceMap() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    STRATEGIC_MAP_LOCATIONS[0].id
  );

  const categories = [
    "All",
    "High-Altitude Battlefield",
    "Historical War Theatre",
    "Strategic Border Node",
    "Naval & Maritime Bastion",
    "Missile Test Range & Airbase"
  ];

  // Filter locations according to selectedCategory
  const filteredLocations =
    selectedCategory === "All"
      ? STRATEGIC_MAP_LOCATIONS
      : STRATEGIC_MAP_LOCATIONS.filter((loc) => loc.category === selectedCategory);

  // Active location is either the currently selected one if it is in filteredLocations,
  // or the first one in filteredLocations
  const activeLocation =
    filteredLocations.find((loc) => loc.id === selectedLocationId) ||
    filteredLocations[0] ||
    STRATEGIC_MAP_LOCATIONS[0];

  // Category switch handler: updates category and sets active location to the first location in that category
  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    const newFiltered =
      cat === "All"
        ? STRATEGIC_MAP_LOCATIONS
        : STRATEGIC_MAP_LOCATIONS.filter((loc) => loc.category === cat);
    if (newFiltered.length > 0) {
      setSelectedLocationId(newFiltered[0].id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategorySelect(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-950/40"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Station Selector Sub-pills (clean selection within the active category) */}
      <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800">
        <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5 px-2">
          <Crosshair className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="font-semibold uppercase tracking-wider text-[11px]">
            {selectedCategory === "All" ? "All Strategic Stations" : selectedCategory} ({filteredLocations.length}):
          </span>
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {filteredLocations.map((loc) => {
            const isSelected = activeLocation.id === loc.id;
            return (
              <button
                key={loc.id}
                onClick={() => setSelectedLocationId(loc.id)}
                className={`px-3 py-1 rounded-xl text-xs transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/50 font-bold shadow-sm"
                    : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isSelected ? "bg-amber-400 animate-pulse" : "bg-slate-600"
                  }`}
                />
                <span>{loc.name.split(" (")[0].split(" —")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map & Intelligence Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Tactical Map Container (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-4 sm:p-6 relative overflow-hidden shadow-2xl flex flex-col items-center justify-center min-h-[500px]">
          {/* Radar Background Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:32px_32px] opacity-20 pointer-events-none" />

          {/* Compass & Tactical HUD Badges */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <div className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5 shadow">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>DEFENCE SITUATION GRID: ACTIVE</span>
            </div>
          </div>

          <div className="absolute top-4 right-4 z-10 text-[11px] font-mono text-slate-400 hidden sm:block">
            COORDINATES: {activeLocation.latitude.toFixed(2)}°N, {activeLocation.longitude.toFixed(2)}°E
          </div>

          {/* India Tactical Map SVG */}
          <div className="relative w-full max-w-[480px] aspect-[4/5] my-2">
            <svg
              viewBox="0 0 500 620"
              className="w-full h-full drop-shadow-[0_0_20px_rgba(11,25,44,0.8)]"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer boundary silhouette of India (Stylized Tactical Path) */}
              <path
                d="M 175 40 
                   Q 195 20 220 20 
                   Q 250 25 270 50 
                   L 285 80 
                   L 305 95 
                   L 300 130 
                   L 265 150 
                   L 280 180 
                   L 345 190 
                   Q 370 170 410 180 
                   L 440 190 
                   L 435 220 
                   L 395 230 
                   L 370 250 
                   L 380 280 
                   L 330 290 
                   L 340 330 
                   L 310 360 
                   L 290 410 
                   L 270 460 
                   L 245 530 
                   L 225 580 
                   L 215 540 
                   L 190 480 
                   L 170 420 
                   L 155 360 
                   L 145 320 
                   L 100 310 
                   L 90 280 
                   L 125 240 
                   L 115 190 
                   L 140 140 
                   L 150 90 
                   Z"
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="2.5"
                strokeDasharray="4 2"
              />

              {/* Internal Tactical Range Rings */}
              <circle cx="225" cy="280" r="120" fill="none" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 4" />
              <circle cx="225" cy="280" r="200" fill="none" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 4" />

              {/* Radar Rotating Sweep Line */}
              <line
                x1="225"
                y1="280"
                x2="380"
                y2="150"
                stroke="#d4af37"
                strokeWidth="1.5"
                className="animate-radar origin-[225px_280px] opacity-40"
              />

              {/* Interactive Location Markers */}
              {filteredLocations.map((loc) => {
                const isSelected = activeLocation.id === loc.id;
                // Scale svgCoords (0-100) to SVG viewbox (500x620)
                const cx = (loc.svgCoords.x / 100) * 500;
                const cy = (loc.svgCoords.y / 100) * 620;

                return (
                  <g
                    key={loc.id}
                    onClick={() => setSelectedLocationId(loc.id)}
                    className="cursor-pointer group"
                  >
                    {/* Animated Pulsing Ring */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? "14" : "9"}
                      fill="none"
                      stroke={isSelected ? "#ff9933" : "#38bdf8"}
                      strokeWidth={isSelected ? "2" : "1.5"}
                      className="animate-ping opacity-60"
                    />

                    {/* Outer Solid Ring */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? "9" : "6"}
                      fill={isSelected ? "#ff9933" : "#0284c7"}
                      stroke="#ffffff"
                      strokeWidth="2"
                      className="transition-all group-hover:scale-125"
                    />

                    {/* Location Name Label */}
                    <text
                      x={cx + 12}
                      y={cy + 4}
                      fill={isSelected ? "#ffb366" : "#cbd5e1"}
                      fontSize={isSelected ? "12" : "10"}
                      fontWeight={isSelected ? "bold" : "normal"}
                      fontFamily="monospace"
                      className="transition-colors group-hover:fill-amber-300 pointer-events-none drop-shadow-md"
                    >
                      {loc.name.split(" ")[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Map Helper Prompt */}
          <p className="text-[11px] text-slate-500 font-mono mt-2 text-center">
            Click any pulsating hotspot above or station pill to open military intelligence briefing
          </p>
        </div>

        {/* Intelligence Briefing Dossier (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Sector Category Pill */}
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {activeLocation.category}
              </span>
              {activeLocation.altitudeOrSeaDepth && (
                <span className="text-xs font-mono text-slate-400">
                  Alt: {activeLocation.altitudeOrSeaDepth}
                </span>
              )}
            </div>

            {/* Title & Region */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-100 flex items-center gap-2">
                <Crosshair className="w-5 h-5 text-amber-400 shrink-0" />
                <span>{activeLocation.name}</span>
              </h2>
              <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{activeLocation.region}</span>
                {activeLocation.hindiName && (
                  <span className="text-slate-500">({activeLocation.hindiName})</span>
                )}
              </div>
            </div>

            {/* Strategic Importance Brief */}
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Shield className="w-4 h-4" />
                <span>Strategic Military Significance</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeLocation.strategicImportance}
              </p>
            </div>

            {/* Major Operations Fought Here */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Major Operations &amp; Battles:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeLocation.majorOperationsAndWars.map((op, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-200"
                  >
                    {op}
                  </span>
                ))}
              </div>
            </div>

            {/* Associated Heroes & Param Vir Chakras */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Associated Heroes of Valor:
              </span>
              <div className="space-y-2">
                {activeLocation.associatedHeroes.map((hero, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/80 flex items-start gap-2.5 text-xs"
                  >
                    <Medal className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-slate-200">{hero.name}</strong>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
                          {hero.award}
                        </span>
                      </div>
                      <p className="text-slate-400 mt-0.5">{hero.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Exam Takeaways Box */}
            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                What CDS / NDA Aspirants Must Remember:
              </span>
              <ul className="text-xs text-emerald-200/90 space-y-1">
                {activeLocation.examHighlights.map((hi, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{hi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
