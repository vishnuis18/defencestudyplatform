"use client";

import React from "react";
import Link from "next/link";
import { Medal, Award, Shield, Sparkles, BookOpen, ExternalLink } from "lucide-react";
import GallantryMedalExplorer from "@/components/GallantryMedalExplorer";

export default function GallantryAwardsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
          <Medal className="w-3.5 h-3.5 text-amber-400" />
          <span>Honours and Decorations of the Republic</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
          GALLANTRY AWARDS &amp; MEDAL EXPLORER
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Interactive explorer for India&apos;s wartime decorations (Param Vir Chakra, Maha Vir Chakra, Vir Chakra) and peacetime decorations (Ashoka Chakra, Kirti Chakra, Shaurya Chakra). Explore the official award criteria, ribbon bars, and the roll of honour.
        </p>
      </div>

      {/* Main Medal Explorer Component */}
      <GallantryMedalExplorer />

      {/* National War Memorial Tribute Card */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-emerald-950/40 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
          <Shield className="w-4 h-4" />
          <span>National War Memorial (Rashtriya Samar Smarak)</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-100">
          The Four Concentric Chakras of India&apos;s Living Memorial
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Dedicated to the nation on 25 February 2019 at the India Gate complex in New Delhi, the memorial is structured into four sacred concentric circles symbolizing the journey of a warrior:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs pt-1">
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <strong className="text-amber-400 block font-bold">1. Amar Chakra (Circle of Immortality)</strong>
            <span className="text-slate-300">The 15.5m central obelisk with the eternal flame (Amar Jawan Jyoti) burning 24/7.</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <strong className="text-amber-400 block font-bold">2. Veerta Chakra (Circle of Bravery)</strong>
            <span className="text-slate-300">Sunken gallery with bronze murals depicting the 6 decisive battles across Army, Navy, and Air Force.</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <strong className="text-amber-400 block font-bold">3. Tyag Chakra (Circle of Sacrifice)</strong>
            <span className="text-slate-300">Circular brick walls bearing the names of over 26,000 fallen martyrs inscribed in gold on granite tablets.</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <strong className="text-amber-400 block font-bold">4. Rakshak Chakra (Circle of Protection)</strong>
            <span className="text-slate-300">Dense row of over 600 trees shielding the memorial, symbolizing the armed forces protecting citizens.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
