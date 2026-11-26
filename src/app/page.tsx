"use client";

import React from "react";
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
  Bot,
  BookOpen,
  Info,
  Sparkles
} from "lucide-react";
import { HOMEPAGE_VISUAL_CARDS, HomepageSectionCard } from "@/data/homepageCards";
import DailyQuestionCard from "@/components/DailyQuestionCard";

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

const ACCENT_STYLES: Record<
  HomepageSectionCard["accent"],
  {
    borderHover: string;
    topLine: string;
    badgeClasses: string;
    iconText: string;
    hindiText: string;
    titleHover: string;
    ctaHover: string;
  }
> = {
  amber: {
    borderHover: "hover:border-amber-400/60 hover:shadow-[0_24px_55px_-15px_rgba(245,158,11,0.22)]",
    topLine: "via-amber-400",
    badgeClasses: "bg-amber-500/15 text-amber-200 border-amber-400/35",
    iconText: "text-amber-300",
    hindiText: "text-amber-300",
    titleHover: "group-hover:text-amber-300",
    ctaHover: "group-hover:bg-amber-400 group-hover:text-slate-950 group-hover:border-amber-300"
  },
  orange: {
    borderHover: "hover:border-orange-400/60 hover:shadow-[0_24px_55px_-15px_rgba(251,146,60,0.22)]",
    topLine: "via-orange-400",
    badgeClasses: "bg-orange-500/15 text-orange-200 border-orange-400/35",
    iconText: "text-orange-300",
    hindiText: "text-orange-300",
    titleHover: "group-hover:text-orange-300",
    ctaHover: "group-hover:bg-orange-400 group-hover:text-slate-950 group-hover:border-orange-300"
  },
  cyan: {
    borderHover: "hover:border-cyan-400/60 hover:shadow-[0_24px_55px_-15px_rgba(34,211,238,0.22)]",
    topLine: "via-cyan-400",
    badgeClasses: "bg-cyan-500/15 text-cyan-200 border-cyan-400/35",
    iconText: "text-cyan-300",
    hindiText: "text-cyan-300",
    titleHover: "group-hover:text-cyan-300",
    ctaHover: "group-hover:bg-cyan-400 group-hover:text-slate-950 group-hover:border-cyan-300"
  },
  emerald: {
    borderHover: "hover:border-emerald-400/60 hover:shadow-[0_24px_55px_-15px_rgba(52,211,153,0.22)]",
    topLine: "via-emerald-400",
    badgeClasses: "bg-emerald-500/15 text-emerald-200 border-emerald-400/35",
    iconText: "text-emerald-300",
    hindiText: "text-emerald-300",
    titleHover: "group-hover:text-emerald-300",
    ctaHover: "group-hover:bg-emerald-400 group-hover:text-slate-950 group-hover:border-emerald-300"
  },
  purple: {
    borderHover: "hover:border-purple-400/60 hover:shadow-[0_24px_55px_-15px_rgba(192,132,252,0.22)]",
    topLine: "via-purple-400",
    badgeClasses: "bg-purple-500/15 text-purple-200 border-purple-400/35",
    iconText: "text-purple-300",
    hindiText: "text-purple-300",
    titleHover: "group-hover:text-purple-300",
    ctaHover: "group-hover:bg-purple-400 group-hover:text-slate-950 group-hover:border-purple-300"
  }
};

const QUICK_LAUNCH_ITEMS = [
  {
    title: "Hero Storybooks",
    subtitle: "Chapter-wise tributes to Param Vir Chakra legends",
    href: "/heroes",
    icon: BookOpen,
    accentClass: "text-amber-400 bg-amber-500/10 border-amber-500/25"
  },
  {
    title: "Strategic Defence Map",
    subtitle: "Explore Siachen, Kargil, LAC & naval bastions",
    href: "/strategic-map",
    icon: Compass,
    accentClass: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25"
  },
  {
    title: "Ask Defence AI Mentor",
    subtitle: "Weapon comparisons, doctrines & SSB prep notes",
    href: "/ai-tutor",
    icon: Bot,
    accentClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25"
  },
  {
    title: "About Veer Bharat",
    subtitle: "Our mission, service mottos & memorial tributes",
    href: "/about",
    icon: Info,
    accentClass: "text-orange-400 bg-orange-500/10 border-orange-500/25"
  }
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#070b12] text-slate-100">
      {/* Background Atmospheric Grid & Radial Lights */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 tactical-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_80%)]" />
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[960px] h-[440px] bg-gradient-to-b from-amber-500/12 via-orange-500/5 to-transparent rounded-full blur-[120px] opacity-80" />
        <div className="absolute bottom-1/4 -right-40 w-[560px] h-[480px] bg-emerald-600/[0.06] rounded-full blur-[140px] opacity-60" />
        <div className="absolute top-1/3 -left-40 w-[560px] h-[480px] bg-cyan-600/[0.06] rounded-full blur-[140px] opacity-60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-8 space-y-14 sm:space-y-16">
        {/* Ceremonial Hero Banner */}
        <section
          aria-label="Veer Bharat Introduction"
          className="relative text-center max-w-4xl mx-auto pt-2 sm:pt-4 pb-2 space-y-6"
        >
          {/* Subtle Concentric Museum Crest Rings Behind Title */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[520px] h-[360px] sm:h-[520px] rounded-full border border-amber-500/[0.06] -z-10" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] sm:w-[360px] h-[240px] sm:h-[360px] rounded-full border border-slate-400/[0.05] -z-10" />

          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/85 border border-amber-500/30 text-amber-300/95 text-[11px] sm:text-xs font-semibold tracking-widest uppercase backdrop-blur-md shadow-[0_0_25px_rgba(245,158,11,0.1)]">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>Digital Museum &amp; Interactive Defence Library</span>
          </div>

          {/* Monumental Title & Hindi Crest */}
          <div className="space-y-2.5">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight uppercase leading-[1.02]">
              <span className="bg-gradient-to-b from-white via-slate-100 to-slate-300 bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(255,255,255,0.08)]">
                VEER BHARAT
              </span>
            </h1>

            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <span className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-amber-500/60" />
              <span className="text-xl sm:text-2xl lg:text-3xl font-serif text-amber-400 tracking-wide">
                वीर भारत
              </span>
              <span className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-amber-500/60" />
            </div>

            <div className="tiranga-hairline w-24 sm:w-32 mx-auto rounded-full opacity-85 pt-0.5" />
          </div>

          {/* Motto & Gateway Intro */}
          <div className="space-y-2.5 max-w-2xl mx-auto">
            <p className="text-base sm:text-lg lg:text-xl text-slate-200 font-serif italic leading-relaxed">
              &quot;Remember the Brave. Learn the Nation. Serve with Knowledge.&quot;
            </p>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
              A visual gateway into India&apos;s military history, armed forces, strategic technology, and the eternal courage of our fallen heroes.
            </p>
          </div>

          {/* Primary Call-To-Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
            <Link
              href="/heroes"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_8px_24px_rgba(245,158,11,0.28)] hover:shadow-[0_12px_28px_rgba(245,158,11,0.38)] hover:-translate-y-0.5 transition-all"
            >
              <Medal className="w-4 h-4" />
              <span>Explore Fallen Heroes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/exam-mode"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-slate-900/85 hover:bg-slate-800 text-slate-100 border border-slate-700/80 hover:border-emerald-500/50 font-semibold text-xs sm:text-sm backdrop-blur-md hover:-translate-y-0.5 transition-all"
            >
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              <span>Practice Exam Mode</span>
            </Link>
          </div>

          {/* Balanced Metrics / Highlights Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto pt-3">
            <div className="px-4 py-3 rounded-2xl bg-slate-900/55 border border-slate-800/80 backdrop-blur-sm">
              <div className="text-lg sm:text-xl font-black text-amber-400 font-mono">21</div>
              <div className="text-[11px] text-slate-400 font-medium mt-0.5">Param Vir Chakras</div>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-900/55 border border-slate-800/80 backdrop-blur-sm">
              <div className="text-lg sm:text-xl font-black text-orange-400 font-mono">4</div>
              <div className="text-[11px] text-slate-400 font-medium mt-0.5">Service Wings</div>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-900/55 border border-slate-800/80 backdrop-blur-sm">
              <div className="text-lg sm:text-xl font-black text-emerald-400 font-mono">30+</div>
              <div className="text-[11px] text-slate-400 font-medium mt-0.5">Exam Mock MCQs</div>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-900/55 border border-slate-800/80 backdrop-blur-sm">
              <div className="text-lg sm:text-xl font-black text-cyan-400 font-mono">24/7</div>
              <div className="text-[11px] text-slate-400 font-medium mt-0.5">Defence AI Mentor</div>
            </div>
          </div>
        </section>

        {/* Visual Gallery Portals */}
        <section aria-label="Visual Library Sections" className="space-y-6 sm:space-y-7">
          {/* Clean Section Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-slate-800/75">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400/90 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Visual Archives</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Curated Defence Portals
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              9 interactive galleries &bull; Select a wing to enter
            </p>
          </div>

          {/* Structured 3-Column Museum Exhibition Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {HOMEPAGE_VISUAL_CARDS.map((card, index) => {
              const Icon = ICON_MAP[card.id] || Medal;
              const theme = ACCENT_STYLES[card.accent] || ACCENT_STYLES.amber;
              const isLastCard = index === HOMEPAGE_VISUAL_CARDS.length - 1;

              return (
                <Link
                  key={card.id}
                  href={card.href}
                  className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-700/80 ring-1 ring-inset ring-white/[0.06] hover:ring-white/[0.16] transition-all duration-300 flex flex-col shadow-[0_20px_45px_-15px_rgba(0,0,0,0.85)] bg-[#0c1322] hover:bg-[#10192d] hover:-translate-y-1.5 ${
                    theme.borderHover
                  } ${isLastCard ? "md:col-span-2 lg:col-span-1" : ""}`}
                >
                  {/* Unobstructed Top Artwork Stage (Zero Text Over Image) */}
                  <div
                    className={`relative w-full overflow-hidden bg-slate-950 shrink-0 ${
                      isLastCard
                        ? "aspect-[5/4] md:aspect-[16/9] lg:aspect-[5/4]"
                        : "aspect-[5/4]"
                    }`}
                  >
                    <Image
                      src={card.imageUrl}
                      alt={card.imageAlt}
                      fill
                      priority={index < 3}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`object-cover ${
                        card.imagePositionClass || "object-center"
                      } transition-transform duration-700 ease-out group-hover:scale-105 brightness-100 contrast-[1.03]`}
                    />

                    {/* Subtle Bottom Edge Seam Blend into Editorial Body */}
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0c1322] to-transparent pointer-events-none" />
                  </div>

                  {/* Bold High-Contrast Editorial Body */}
                  <div className="relative flex-1 flex flex-col justify-between p-5 sm:p-6 border-t border-slate-800/90 bg-[#0c1322] group-hover:bg-[#10192d] transition-colors">
                    {/* Crisp Top Accent Hairline on Hover */}
                    <div
                      className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent ${theme.topLine} to-transparent opacity-70 group-hover:opacity-100 transition-opacity`}
                    />

                    <div className="space-y-3">
                      {/* Tag Pill + Subtle Corner Arrow */}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${theme.badgeClasses}`}
                        >
                          <Icon className={`w-3.5 h-3.5 shrink-0 ${theme.iconText}`} />
                          <span className="truncate max-w-[230px]">{card.tag}</span>
                        </span>

                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </div>

                      {/* Bold Readable Heading & Description */}
                      <div className="space-y-1.5">
                        <span
                          className={`text-xs sm:text-[13px] font-serif font-semibold tracking-wide block ${theme.hindiText}`}
                        >
                          {card.hindiTitle}
                        </span>
                        <h3
                          className={`text-xl sm:text-2xl font-black tracking-tight text-white uppercase leading-tight transition-colors ${theme.titleHover}`}
                        >
                          {card.title}
                        </h3>
                        <p className="text-sm text-slate-200/95 font-medium leading-relaxed">
                          {card.shortDescription}
                        </p>
                      </div>
                    </div>

                    {/* Bold Interactive Action Strip */}
                    <div className="pt-4 mt-5 border-t border-slate-800/80">
                      <div
                        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-100 transition-all duration-300 ${theme.ctaHover}`}
                      >
                        <span>Explore {card.title}</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Interactive Aspirant Spotlight */}
        <section aria-label="Aspirant Daily Challenge and Quick Launch" className="space-y-6 sm:space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-slate-800/75">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400/90 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Aspirant Briefing</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Daily GK Drill &amp; Quick Launch
              </h2>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              High-yield preparation for NDA &bull; CDS &bull; AFCAT &bull; SSB
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Daily Question Interactive Card */}
            <div className="lg:col-span-7">
              <DailyQuestionCard />
            </div>

            {/* Quick Launch Companion Panel */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800/90 p-6 sm:p-7 shadow-xl flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                    Study Companion
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-100 mt-1">
                    Fast-Track Learning Portals
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Jump directly into interactive storybooks, tactical maps, or AI-assisted exam prep.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {QUICK_LAUNCH_ITEMS.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-950/75 hover:bg-slate-800/75 border border-slate-800/90 hover:border-amber-500/40 transition-all"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${item.accentClass}`}>
                            <ItemIcon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors truncate">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Seva Paramo Dharma</span>
                <span className="text-amber-400/90 font-semibold">Jai Hind</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
