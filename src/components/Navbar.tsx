"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Medal,
  Shield,
  Rocket,
  Flame,
  Award,
  Compass,
  Landmark,
  GraduationCap,
  Bot,
  Menu,
  X,
  Info,
  Search
} from "lucide-react";
import LiveDateTime from "./LiveDateTime";
import Stopwatch from "./Stopwatch";
import TopDownSearch from "./TopDownSearch";

interface NavItem {
  id: string;
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
  group?: "portal" | "tool";
}

export default function Navbar() {
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [openSearchPath, setOpenSearchPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const mobileMenuOpen = openMenuPath === pathname;
  const mobileSearchOpen = openSearchPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: NavItem[] = [
    {
      id: "heroes",
      name: "Heroes",
      href: "/heroes",
      icon: Medal,
      group: "portal"
    },
    {
      id: "armed-forces",
      name: "Armed Forces",
      href: "/armed-forces",
      icon: Shield,
      group: "portal"
    },
    {
      id: "tech-missiles",
      name: "Tech & Missiles",
      href: "/technology",
      icon: Rocket,
      group: "portal"
    },
    {
      id: "wars-operations",
      name: "Wars & Operations",
      href: "/history-operations",
      icon: Flame,
      group: "portal"
    },
    {
      id: "medal-explorer",
      name: "Medal Explorer",
      href: "/gallantry-awards",
      icon: Award,
      group: "portal"
    },
    {
      id: "strategic-map",
      name: "Strategic Map",
      href: "/strategic-map",
      icon: Compass,
      group: "portal"
    },
    {
      id: "institutions",
      name: "Institutions",
      href: "/institutions",
      icon: Landmark,
      group: "portal"
    },
    {
      id: "exam-mode",
      name: "Exam Mode",
      href: "/exam-mode",
      icon: GraduationCap,
      badge: "30",
      badgeColor: "bg-red-600 text-white",
      group: "tool"
    },
    {
      id: "ai-tutor",
      name: "Ask Defence AI",
      href: "/ai-tutor",
      icon: Bot,
      badge: "AI",
      badgeColor: "bg-cyan-400 text-slate-950",
      group: "tool"
    }
  ];

  const portalNavItems = navItems.filter((item) => item.group === "portal");
  const toolNavItems = navItems.filter((item) => item.group === "tool");

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#070b12]/95 backdrop-blur-xl shadow-2xl shadow-black/80"
          : "bg-[#070b12]/85 backdrop-blur-md"
      }`}
    >
      {/* Subtle Ceremonial Tricolor Hairline */}
      <div className="tiranga-hairline w-full opacity-90" />

      {/* TOP BAR: Brand, Central Search & Quick Utilities */}
      <div className="border-b border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[68px] gap-3 lg:gap-5">
            {/* Left: Brand Emblem & Identity */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full p-0.5 bg-gradient-to-br from-amber-500/25 via-slate-900 to-emerald-500/20 border border-amber-500/30 group-hover:border-amber-400/60 group-hover:scale-105 transition-all">
                <Image
                  src="/images/veer-bharat-logo.png"
                  alt="Veer Bharat Indian Armed Forces Emblem Logo"
                  fill
                  sizes="44px"
                  className="object-contain p-0.5 drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-black tracking-wider text-slate-100 group-hover:text-amber-300 transition-colors">
                    VEER BHARAT
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 leading-none">
                    वीर भारत
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-medium tracking-wide hidden sm:block mt-0.5">
                  Defence Library &amp; Exam Prep
                </span>
              </div>
            </Link>

            {/* Center: Unified Global Search */}
            <div className="hidden md:block flex-1 max-w-sm lg:max-w-md mx-2 lg:mx-4 z-30">
              <TopDownSearch />
            </div>

            {/* Right: Live Clock, Exam Stopwatch & About */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Mobile Search Toggle */}
              <button
                onClick={() => {
                  setOpenSearchPath(mobileSearchOpen ? null : pathname);
                  setOpenMenuPath(null);
                }}
                className={`md:hidden w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
                  mobileSearchOpen
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                    : "bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white"
                }`}
                aria-label="Toggle search"
              >
                <Search className="w-4 h-4 text-amber-400" />
              </button>

              <LiveDateTime />

              <div className="hidden sm:block">
                <Stopwatch />
              </div>

              <Link
                href="/about"
                className={`hidden sm:inline-flex h-9 items-center gap-1.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  pathname === "/about"
                    ? "bg-amber-500/15 text-amber-300 border-amber-500/40"
                    : "text-slate-200 hover:text-white bg-slate-900/75 hover:bg-slate-800 border-slate-800 hover:border-slate-700"
                }`}
                title="About Veer Bharat"
              >
                <Info className="w-3.5 h-3.5 text-amber-400" />
                <span>About</span>
              </Link>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => {
                  setOpenMenuPath(mobileMenuOpen ? null : pathname);
                  setOpenSearchPath(null);
                }}
                className="lg:hidden w-9 h-9 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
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

        {/* Mobile Inline Search Drawer */}
        {mobileSearchOpen && (
          <div className="md:hidden px-4 py-3 bg-[#090e17] border-t border-slate-800/80 animate-in slide-in-from-top-2 duration-150">
            <TopDownSearch />
          </div>
        )}
      </div>

      {/* SUB-NAV BAR: Clean Single-Line Section Portals + Prep Tools */}
      <div className="hidden lg:block bg-[#0a0f18]/95 border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary Section Navigation"
            className="flex items-center justify-between gap-2 py-2 text-[11px] xl:text-xs overflow-x-auto no-scrollbar"
          >
            {/* Archive & Knowledge Portals */}
            <div className="flex items-center gap-0.5 xl:gap-1.5 shrink-0">
              {portalNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`group relative flex items-center gap-1.5 xl:gap-2 px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-xl font-medium transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? "bg-amber-500/[0.12] border border-amber-500/35 text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] font-semibold"
                        : "text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/10"
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-colors ${
                        isActive
                          ? "text-amber-400"
                          : "text-slate-400 group-hover:text-amber-400"
                      }`}
                    />
                    <span>{item.name}</span>

                    {isActive && (
                      <span className="absolute -bottom-[1px] inset-x-3 h-[2px] rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Subtle Divider + Interactive Tools */}
            <div className="flex items-center gap-1.5 pl-2.5 xl:pl-3 border-l border-slate-800/90 shrink-0">
              {toolNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`group relative flex items-center gap-1.5 xl:gap-2 px-2.5 xl:px-3.5 py-1.5 xl:py-2 rounded-xl font-medium transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? "bg-amber-500/[0.12] border border-amber-500/35 text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] font-semibold"
                        : "bg-slate-900/60 text-slate-200 hover:text-white hover:bg-slate-800/80 border border-slate-800/80 hover:border-slate-700"
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-colors ${
                        isActive
                          ? "text-amber-400"
                          : item.id === "ai-tutor"
                          ? "text-cyan-400"
                          : "text-emerald-400"
                      }`}
                    />
                    <span>{item.name}</span>

                    {item.badge && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[9px] font-black tracking-tight leading-none ${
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
          </nav>
        </div>
      </div>

      {/* Mobile Horizontal Sub-Bar for Quick Access */}
      <div className="lg:hidden bg-[#0a0f18]/95 border-b border-slate-800/60 overflow-x-auto no-scrollbar px-4 py-2">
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
                    : "bg-slate-900/90 text-slate-300 border border-slate-800"
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-amber-400" />
                <span>{item.name}</span>
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none ${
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
        <div className="lg:hidden bg-[#0b1019] border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpenMenuPath(null)}
                  className={`flex items-center gap-2.5 p-3 rounded-2xl border text-xs font-medium transition-all ${
                    isActive
                      ? "bg-amber-500/15 border-amber-500/40 text-amber-300 font-semibold shadow-inner"
                      : "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]"
                  }`}
                >
                  <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">{item.name}</span>
                  {item.badge && (
                    <span
                      className={`ml-auto px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none ${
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

          <Link
            href="/about"
            onClick={() => setOpenMenuPath(null)}
            className="flex items-center gap-2.5 p-3 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] text-xs font-medium"
          >
            <Info className="w-4 h-4 text-amber-400 shrink-0" />
            <span>About Veer Bharat</span>
          </Link>

          {/* Mobile Utility Bar (Date, Time & Stopwatch) */}
          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
            <LiveDateTime />
            <Stopwatch />
          </div>
        </div>
      )}
    </header>
  );
}
