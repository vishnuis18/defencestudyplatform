"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Medal,
  Shield,
  Rocket,
  Flame,
  Award,
  Compass,
  Landmark,
  GraduationCap,
  Bot,
  Music,
  Volume2,
  Menu,
  X
} from "lucide-react";
import TopDownSearch from "./TopDownSearch";

interface NavItem {
  id: string;
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu & search on path change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  }, [pathname]);

  // Ceremonial Bugle Fanfare Synthesizer
  const stopAudio = () => {
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlayingAudio(false);
  };

  const playBugleFanfare = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const now = ctx.currentTime + 0.08;
      const notes = [
        { f: 261.63, d: 0.28 }, // C4
        { f: 329.63, d: 0.28 }, // E4
        { f: 392.0, d: 0.45 }, // G4
        { f: 329.63, d: 0.25 }, // E4
        { f: 392.0, d: 0.25 }, // G4
        { f: 523.25, d: 0.75 } // C5
      ];

      notes.forEach((n, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(n.f, now + idx * 0.3);

        gain.gain.setValueAtTime(0, now + idx * 0.3);
        gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.3 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.3 + n.d);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.3);
        osc.stop(now + idx * 0.3 + n.d);
      });

      setIsPlayingAudio(true);
      setTimeout(() => {
        setIsPlayingAudio(false);
      }, 3200);
    } catch {
      setIsPlayingAudio(false);
    }
  };

  const toggleFanfare = () => {
    if (isPlayingAudio) {
      stopAudio();
    } else {
      playBugleFanfare();
    }
  };

  const navItems: NavItem[] = [
    {
      id: "heroes",
      name: "Heroes",
      href: "/heroes",
      icon: Medal
    },
    {
      id: "armed-forces",
      name: "Armed Forces",
      href: "/armed-forces",
      icon: Shield
    },
    {
      id: "tech-missiles",
      name: "Tech & Missiles",
      href: "/technology",
      icon: Rocket
    },
    {
      id: "wars-operations",
      name: "Wars & Operations",
      href: "/history-operations",
      icon: Flame
    },
    {
      id: "medal-explorer",
      name: "Medal Explorer",
      href: "/gallantry-awards",
      icon: Award
    },
    {
      id: "strategic-map",
      name: "Strategic Map",
      href: "/strategic-map",
      icon: Compass
    },
    {
      id: "institutions",
      name: "Institutions",
      href: "/institutions",
      icon: Landmark
    },
    {
      id: "exam-mode",
      name: "Exam Mode",
      href: "/exam-mode",
      icon: GraduationCap,
      badge: "30",
      badgeColor: "bg-red-600 text-white"
    },
    {
      id: "ai-tutor",
      name: "Ask Defence AI",
      href: "/ai-tutor",
      icon: Bot,
      badge: "AI",
      badgeColor: "bg-cyan-500 text-slate-950"
    }
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#090d14]/95 backdrop-blur-md shadow-2xl shadow-black/80"
          : "bg-[#090d14]/90 backdrop-blur-sm"
      }`}
    >
      {/* Tricolour Accent Line */}
      <div className="tiranga-line w-full" />

      {/* TOP BAR: Brand, Normal Top-Down Search, & Quick Utilities */}
      <div className="border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-emerald-700 flex items-center justify-center shadow-md shadow-amber-950/40 group-hover:scale-105 transition-transform">
                <span className="text-white font-bold text-lg">🇮🇳</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-black tracking-wider text-slate-100 group-hover:text-amber-400 transition-colors">
                    VEER BHARAT
                  </span>
                  <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    वीर भारत
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-medium tracking-wide hidden xs:inline">
                  Defence Library &amp; Exam Prep
                </span>
              </div>
            </Link>

            {/* Normal Inline Top-Down Search Input (No Modal, Direct Top-Down Dropdown) */}
            <div className="hidden md:block flex-1 max-w-md lg:max-w-lg z-30">
              <TopDownSearch />
            </div>

            {/* Right Utility Actions */}
            <div className="flex items-center gap-2.5 shrink-0">
              {/* Bugle Fanfare Button */}
              <button
                onClick={toggleFanfare}
                title={
                  isPlayingAudio
                    ? "Mute Fanfare"
                    : "Play Ceremonial Bugle Fanfare"
                }
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                  isPlayingAudio
                    ? "bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_12px_rgba(251,191,36,0.3)] animate-pulse"
                    : "bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border-slate-750/80 hover:border-amber-500/30"
                }`}
              >
                {isPlayingAudio ? (
                  <Volume2 className="w-4 h-4 text-amber-400" />
                ) : (
                  <Music className="w-4 h-4 text-slate-400" />
                )}
                <span className="hidden sm:inline">
                  {isPlayingAudio ? "Fanfare Playing" : "Fanfare"}
                </span>
                {isPlayingAudio && (
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                )}
              </button>

              {/* Mobile Search Toggle Button */}
              <button
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                className="md:hidden w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white"
                aria-label="Toggle search"
              >
                <Search className="w-4 h-4 text-amber-400" />
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Inline Search Bar (Expands Top-Down on Mobile) */}
        {mobileSearchOpen && (
          <div className="md:hidden px-4 py-2.5 bg-[#0a0e16] border-b border-slate-800 animate-in slide-in-from-top-2 duration-150">
            <TopDownSearch />
          </div>
        )}
      </div>

      {/* SUB-NAV BAR: Dedicated, Clean, Single-Line Navigation Tabs */}
      <div className="hidden lg:block bg-[#0b0f17]/95 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Secondary Navigation Bar"
            className="flex items-center justify-between gap-1 py-1.5 text-xs"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`group relative flex items-center gap-2 px-3.5 py-2 rounded-xl font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-white/[0.08] border border-white/20 text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/10 hover:-translate-y-0.5"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive
                        ? "text-amber-400"
                        : "text-slate-400 group-hover:text-amber-400"
                    }`}
                  />
                  <span>{item.name}</span>

                  {/* Notification Badge */}
                  {item.badge && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[9px] font-black tracking-tight ${
                        item.badgeColor || "bg-red-600 text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}

                  {/* Active Indicator Dot */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Horizontal Sub-Bar for Quick Access */}
      <div className="lg:hidden bg-[#0b0f17]/95 border-b border-slate-800/50 overflow-x-auto no-scrollbar px-4 py-2">
        <div className="flex items-center gap-2 text-xs whitespace-nowrap">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-colors ${
                  isActive
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                    : "bg-slate-900 text-slate-300 border border-slate-800"
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-amber-400" />
                <span>{item.name}</span>
                {item.badge && (
                  <span
                    className={`px-1 py-0.1 rounded-full text-[8px] font-bold ${
                      item.badgeColor || "bg-red-600 text-white"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Expanded Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d1117] border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-center gap-2.5 p-3 rounded-2xl border text-xs font-medium transition-all ${
                    isActive
                      ? "bg-white/10 border-white/30 text-amber-300 font-semibold shadow-inner"
                      : "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]"
                  }`}
                >
                  <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">{item.name}</span>
                  {item.badge && (
                    <span
                      className={`ml-auto px-1.5 py-0.2 rounded-full text-[9px] font-bold ${
                        item.badgeColor || "bg-red-600 text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Fanfare Button */}
          <button
            onClick={toggleFanfare}
            className="w-full py-2.5 rounded-2xl bg-white/[0.05] border border-white/10 text-xs font-medium text-amber-300 flex items-center justify-center gap-2 hover:bg-white/[0.1] transition-colors"
          >
            {isPlayingAudio ? (
              <>
                <Volume2 className="w-4 h-4 animate-pulse" />
                <span>Playing Ceremonial Bugle...</span>
              </>
            ) : (
              <>
                <Music className="w-4 h-4" />
                <span>Play Ceremonial Bugle Fanfare</span>
              </>
            )}
          </button>
        </div>
      )}
    </header>
  );
}
