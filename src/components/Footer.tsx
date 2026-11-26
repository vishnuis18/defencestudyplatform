"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Shield, Medal, BookOpen, GraduationCap, Heart, ExternalLink, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#05080f] border-t border-slate-800/80 text-slate-400 mt-14">
      <div className="tiranga-hairline w-full opacity-75" />
      {/* Patriotic Banner */}
      <div className="bg-gradient-to-r from-amber-950/35 via-slate-900/90 to-emerald-950/35 border-b border-slate-800/60 py-8 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Heart className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>National Military Heritage &amp; Educational Archive</span>
          </div>
          <p className="text-sm md:text-base font-serif italic text-slate-200 leading-relaxed">
            &quot;Our flag does not fly because the wind moves it; it flies with the last breath of each soldier who died protecting it.&quot;
          </p>
          <p className="text-xs text-slate-400">
            Dedicated with eternal gratitude to the martyrs and veterans of the Indian Armed Forces.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand & Vision */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 shrink-0">
                <Image
                  src="/images/veer-bharat-logo.png"
                  alt="Veer Bharat Logo"
                  fill
                  sizes="40px"
                  className="object-contain drop-shadow-[0_2px_8px_rgba(212,175,55,0.25)]"
                />
              </div>
              <span className="text-lg font-black text-slate-100 tracking-wider">
                VEER BHARAT
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              An interactive digital library preserving the supreme sacrifice of India&apos;s fallen heroes while providing high-yield knowledge for CDS, NDA, AFCAT, CAPF, and Agniveer aspirants.
            </p>
            <div className="pt-2">
              <div className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Armed Forces Mottos
              </div>
              <ul className="text-xs space-y-1 text-slate-400">
                <li><span className="text-amber-400 font-medium">Army:</span> Seva Paramo Dharma</li>
                <li><span className="text-cyan-400 font-medium">Navy:</span> Sham No Varunah</li>
                <li><span className="text-sky-400 font-medium">Air Force:</span> Nabhaḥ Sprśaṁ Dīptam</li>
                <li><span className="text-teal-400 font-medium">Coast Guard:</span> Vayam Rakshamah</li>
              </ul>
            </div>
          </div>

          {/* Quick Learning Portals */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              Digital Library
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-amber-300 transition-colors font-semibold text-amber-400/90">
                  About Veer Bharat
                </Link>
              </li>
              <li>
                <Link href="/heroes" className="hover:text-amber-300 transition-colors">
                  Stories of Supreme Sacrifice (Storybooks)
                </Link>
              </li>
              <li>
                <Link href="/armed-forces" className="hover:text-amber-300 transition-colors">
                  Indian Armed Forces Commands &amp; Regiments
                </Link>
              </li>
              <li>
                <Link href="/technology" className="hover:text-amber-300 transition-colors">
                  Defence Tech: Missiles, Aircraft &amp; Ships
                </Link>
              </li>
              <li>
                <Link href="/history-operations" className="hover:text-amber-300 transition-colors">
                  Military History &amp; Major Operations
                </Link>
              </li>
              <li>
                <Link href="/gallantry-awards" className="hover:text-amber-300 transition-colors">
                  Gallantry Awards &amp; Medal Explorer
                </Link>
              </li>
            </ul>
          </div>

          {/* Exam Mode & Strategic Tools */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              Aspirants Hub
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/exam-mode" className="hover:text-emerald-300 transition-colors flex items-center justify-between">
                  <span>Defence Exam Practice Engine</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded">NDA / CDS</span>
                </Link>
              </li>
              <li>
                <Link href="/strategic-map" className="hover:text-emerald-300 transition-colors">
                  Interactive Strategic Defence Map
                </Link>
              </li>
              <li>
                <Link href="/institutions" className="hover:text-emerald-300 transition-colors">
                  Training Academies: NDA, IMA, OTA, INA, AFA
                </Link>
              </li>
              <li>
                <Link href="/ai-tutor" className="hover:text-cyan-300 transition-colors flex items-center justify-between">
                  <span>&quot;Ask Defence AI&quot; Study Mentor</span>
                  <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded">AI Tutor</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Verification & Tributes */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyan-400" />
              Official Memorials
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              We encourage all aspirants and citizens to visit the National War Memorial in New Delhi to pay homage to our bravehearts.
            </p>
            <div className="space-y-2 text-xs">
              <a
                href="https://nationalwarmemorial.gov.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>National War Memorial (Official)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <div>
                <span className="text-[11px] text-slate-500 block">
                  Four Concentric Chakras: Amar Chakra, Veerta Chakra, Tyag Chakra, and Rakshak Chakra.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <div>
            Veer Bharat • Remember the Brave. Learn the Nation. Serve with Knowledge.
          </div>
          <div className="flex items-center gap-3">
            <Link href="/about" className="hover:text-amber-300 text-slate-400 transition-colors">
              About Portal
            </Link>
            <span className="text-slate-700">•</span>
            <span className="text-slate-400 font-mono text-[11px]">Jai Hind 🇮🇳 Vande Mataram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
