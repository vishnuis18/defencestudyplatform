import React from "react";
import Link from "next/link";
import {
  Medal,
  Compass,
  GraduationCap,
  Rocket,
  Heart,
  BookOpen,
  ArrowRight,
  Users,
  Target
} from "lucide-react";

export const metadata = {
  title: "About Veer Bharat (वीर भारत) — National Defence Heritage & Aspirants Library",
  description:
    "Learn about Veer Bharat, our mission to preserve the valor of Indian Armed Forces martyrs, and our commitment to empowering defence aspirants with high-yield learning tools."
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Hero / Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400/30" />
          <span>National Military Heritage &amp; Education</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight leading-tight">
          ABOUT VEER BHARAT
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
          <strong className="text-amber-400 font-semibold">Veer Bharat (वीर भारत)</strong> is a dedicated digital portal built to immortalize the supreme sacrifices of India&apos;s Armed Forces heroes while providing a clean, high-yield learning resource for defence exam aspirants.
        </p>
      </div>

      {/* Core Mission Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100">Our Mission</h2>
            <p className="text-xs text-slate-400">Remember the Brave. Learn the Nation. Serve with Knowledge.</p>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          Every generation of Indians owes its peace and democratic freedom to the brave soldiers who stand vigil on freezing Himalayan glaciers, patrol dense border jungles, navigate the deep oceans, and guard our skies. Veer Bharat was created with a two-fold purpose:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-3">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Medal className="w-4 h-4 shrink-0" />
              <span>1. Preserving Military Valor</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              We present the life stories, operations, and final battles of Param Vir Chakra, Maha Vir Chakra, and Ashok Chakra recipients in rich, readable chapters—ensuring their courage remains a living inspiration for all citizens.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/80 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>2. High-Yield Aspirant Learning</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              We condense vital defense knowledge into structured exam highlights, interactive quizzes, and map briefings specifically designed for CDS, NDA, AFCAT, CAPF, and SSB interview preparation.
            </p>
          </div>
        </div>
      </div>

      {/* Key Pillars */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-100">
            What You Can Explore
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            A comprehensive, clean, and distraction-free suite of military learning resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 transition-all space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-100">Hero Storybooks</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Immersive chapter-wise reading of legendary battles—from Rezang La to Kargil and Siachen—with authentic historical quotes and key SSB leadership lessons.
              </p>
            </div>
            <Link
              href="/heroes"
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300 pt-2"
            >
              <span>Explore Heroes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-100">Strategic Defence Map</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Tactical geospatial situation grid displaying high-altitude battlefronts, historical war theatres, border nodes, missile test ranges, and naval bastions.
              </p>
            </div>
            <Link
              href="/strategic-map"
              className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 pt-2"
            >
              <span>Open Tactical Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Rocket className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-100">Technology &amp; Weapons</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Detailed technical specifications on India&apos;s indigenous missile families, supersonic fighter jets, aircraft carriers, and frontline battle tanks.
              </p>
            </div>
            <Link
              href="/technology"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 pt-2"
            >
              <span>View Tech Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Who This Is For */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2 text-slate-200 font-bold text-base">
          <Users className="w-5 h-5 text-amber-400" />
          <span>Who Is Veer Bharat For?</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1.5">
            <span className="font-bold text-slate-200 block text-sm">Aspirants</span>
            <p className="text-slate-400 leading-relaxed">
              Preparing for NDA, CDS, AFCAT, CAPF, Agniveer, and SSB interviews with authentic military knowledge.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1.5">
            <span className="font-bold text-slate-200 block text-sm">Students &amp; Citizens</span>
            <p className="text-slate-400 leading-relaxed">
              Looking to learn the authentic history, wars, and gallantry citations of India&apos;s defense forces.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1.5">
            <span className="font-bold text-slate-200 block text-sm">Veterans &amp; Families</span>
            <p className="text-slate-400 leading-relaxed">
              Honoring regimental traditions, heroic deeds, and the enduring ethos of Indian service personnel.
            </p>
          </div>
        </div>
      </div>

      {/* Armed Forces Mottos Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950/20 via-slate-900 to-emerald-950/20 border border-slate-800 text-center space-y-4">
        <div className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
          Honoring All Wings of Defence
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60">
            <span className="block font-bold text-amber-400 text-sm">Indian Army</span>
            <span className="text-slate-400 text-[11px] italic">Seva Paramo Dharma</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60">
            <span className="block font-bold text-cyan-400 text-sm">Indian Navy</span>
            <span className="text-slate-400 text-[11px] italic">Sham No Varunah</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60">
            <span className="block font-bold text-sky-400 text-sm">Air Force</span>
            <span className="text-slate-400 text-[11px] italic">Nabhaḥ Sprśaṁ Dīptam</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60">
            <span className="block font-bold text-teal-400 text-sm">Coast Guard</span>
            <span className="text-slate-400 text-[11px] italic">Vayam Rakshamah</span>
          </div>
        </div>
      </div>

      {/* Patriotic Closing Quote */}
      <div className="text-center pt-4 space-y-2">
        <p className="text-sm font-serif italic text-slate-300">
          &quot;Shaheedon ki chitaaon par lagenge har baras mele, Watan par marne walon ka yahi baaqi nishaan hoga.&quot;
        </p>
        <p className="text-xs font-mono text-amber-400 font-bold">
          Jai Hind 🇮🇳 Vande Mataram
        </p>
      </div>
    </div>
  );
}
