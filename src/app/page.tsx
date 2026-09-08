"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Medal,
  Shield,
  Rocket,
  Flame,
  Award,
  Compass,
  Landmark,
  GraduationCap,
  Bot
} from "lucide-react";
import { HOMEPAGE_VISUAL_CARDS, HomepageSectionCard } from "@/data/homepageCards";

const ICON_MAP: Record<string, React.ElementType> = {
  heroes: Medal,
  "armed-forces": Shield,
  "tech-missiles": Rocket,
  "wars-operations": Flame,
  "medal-explorer": Award,
  "strategic-map": Compass,
  institutions: Landmark,
  "exam-mode": GraduationCap,
  "ai-tutor": Bot
};

export default function HomePage() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#070b12] text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Background Ambient Radial Lights */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-amber-500/10 via-orange-500/5 to-transparent rounded-full blur-[120px] opacity-70" />
        <div className="absolute bottom-1/4 -right-40 w-[600px] h-[500px] bg-emerald-600/5 rounded-full blur-[140px] opacity-50" />
        <div className="absolute top-1/3 -left-40 w-[600px] h-[500px] bg-cyan-600/5 rounded-full blur-[140px] opacity-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-20 space-y-10 sm:space-y-12">
        {/* Minimalist Dignified Header */}
        <header className="text-center max-w-4xl mx-auto space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-amber-500/30 text-amber-300/90 text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-inner">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>Digital Museum &amp; Interactive Defence Library</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase font-sans">
              VEER BHARAT
              <span className="block text-xl sm:text-2xl lg:text-3xl font-serif font-normal text-amber-400/90 tracking-normal mt-1">
                वीर भारत
              </span>
            </h1>
          </div>

          <p className="text-sm sm:text-base lg:text-lg text-slate-300/90 font-serif italic max-w-2xl mx-auto leading-relaxed">
            &quot;Remember the Brave. Learn the Nation. Serve with Knowledge.&quot;
          </p>

          <p className="text-xs sm:text-sm text-slate-400/80 max-w-xl mx-auto">
            A visual gateway into India&apos;s military history, armed forces, strategic technology, and the eternal courage of our fallen heroes.
          </p>
        </header>

        {/* Asymmetric Visual Gallery Grid */}
        <section aria-label="Visual Library Sections">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
            {HOMEPAGE_VISUAL_CARDS.map((card, index) => {
              const Icon = ICON_MAP[card.id] || Medal;
              const isHovered = hoveredCardId === card.id;

              return (
                <Link
                  key={card.id}
                  href={card.href}
                  onMouseEnter={() => setHoveredCardId(card.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-800/80 hover:border-amber-500/50 transition-all duration-500 flex flex-col justify-end p-6 sm:p-8 shadow-2xl shadow-black/80 bg-slate-950 ${card.gridClasses} ${card.minHeightClass}`}
                >
                  {/* Card Background Image with Smooth Hover Zoom */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <Image
                      src={card.imageUrl}
                      alt={card.imageAlt}
                      fill
                      priority={index < 2}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 60vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.75] contrast-[1.1] group-hover:brightness-[0.85]"
                    />

                    {/* Rich Dark Cinematic Gradient Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/20" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/30" />
                    
                    {/* Subtle Top Saffron Accent Light on Hover */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500/0 via-amber-400/60 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Top Floating Badge & Icon */}
                  <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-10 flex items-center justify-between pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-slate-950/80 text-amber-300/90 border border-slate-800/80 backdrop-blur-md shadow-md group-hover:border-amber-500/40 group-hover:bg-slate-900/90 transition-colors">
                      <Icon className="w-3.5 h-3.5 text-amber-400" />
                      <span>{card.tag}</span>
                    </span>

                    {/* Subtle Explore Arrow Indicator */}
                    <div className="w-8 h-8 rounded-full bg-slate-950/70 border border-slate-700/60 text-slate-300 flex items-center justify-center backdrop-blur-md group-hover:border-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300 group-hover:scale-110">
                      <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>

                  {/* Card Main Typography (Strictly Section Name + 1 Short Description) */}
                  <div className="relative z-10 space-y-2 mt-auto">
                    <div className="space-y-0.5">
                      <span className="text-xs font-serif text-amber-400/80 tracking-wide font-medium block">
                        {card.hindiTitle}
                      </span>
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white group-hover:text-amber-300 transition-colors duration-300 uppercase">
                        {card.title}
                      </h2>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300/95 font-medium leading-relaxed max-w-xl">
                      {card.shortDescription}
                    </p>

                    {/* Subtle "Explore →" Indicator that slides smoothly on hover */}
                    <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-amber-400 group-hover:text-amber-300 transition-all">
                      <span className="tracking-wider uppercase text-[11px]">Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Dignified Footer Quote Banner */}
        <footer className="pt-6 pb-2 text-center border-t border-slate-850">
          <div className="inline-flex items-center gap-2 text-xs text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>National Defence Visual Archive &bull; An Educational Tribute to the Armed Forces of India</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          </div>
        </footer>
      </div>
    </main>
  );
}
