"use client";

import React from "react";
import { Compass, Crosshair, MapPin, Shield } from "lucide-react";
import StrategicDefenceMap from "@/components/StrategicDefenceMap";

export default function StrategicMapPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
          <Compass className="w-3.5 h-3.5 text-amber-400" />
          <span>Tactical Radar &amp; Geospatial Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
          INTERACTIVE STRATEGIC DEFENCE MAP
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Explore key battlefronts, strategic choke points, missile testing ranges, and forward operating bases across India. Click any tactical station to view terrain analysis, associated heroes, and exam facts.
        </p>
      </div>

      {/* Main Interactive Map */}
      <StrategicDefenceMap />
    </div>
  );
}
