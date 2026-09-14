"use client";

import React, { useState, useEffect, useRef } from "react";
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
  Info
} from "lucide-react";
import LiveDateTime from "./LiveDateTime";
import Stopwatch from "./Stopwatch";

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
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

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
      {/* TOP BAR: Brand & Quick Utilities */}
      <div className="border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 group-hover:scale-105 transition-transform">
                <Image
                  src="/images/veer-bharat-logo.png"
                  alt="Veer Bharat Indian Armed Forces Emblem Logo"
                  fill
                  sizes="48px"
                  className="object-contain drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]"
                  priority
                />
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

            {/* Right Utility Actions */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <LiveDateTime />
              <Stopwatch />

              <Link
                href="/about"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-800 transition-colors"
                title="About Veer Bharat"
              >
                <Info className="w-3.5 h-3.5 text-amber-400" />
                <span>About</span>
              </Link>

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

          <Link
            href="/about"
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
