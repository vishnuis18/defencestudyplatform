"use client";

import React from "react";
import { Bot, Sparkles, HelpCircle, Shield, BookOpen } from "lucide-react";
import DefenceAITutor from "@/components/DefenceAITutor";

export default function AITutorPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold uppercase tracking-wider">
          <Bot className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interactive Study Mentor</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight">
          &quot;ASK DEFENCE AI&quot; TUTOR
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Powered strictly by our verified military knowledge base to prevent factual hallucinations. Ask conceptual questions, weapon comparison queries, and exam strategy pointers for CDS, NDA, AFCAT, and SSB.
        </p>
      </div>

      {/* Main AI Tutor Interface */}
      <DefenceAITutor />
    </div>
  );
}
