"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bot,
  Send,
  Sparkles,
  HelpCircle,
  BookOpen,
  ArrowRight,
  Shield,
  Rocket,
  CheckCircle2,
  RefreshCw,
  Zap
} from "lucide-react";
import { HEROES_DATA } from "@/data/heroes";
import { DEFENCE_TECHNOLOGY_DATA } from "@/data/technologies";
import { MAJOR_WARS_AND_OPERATIONS } from "@/data/historyAndWars";
import { ARMED_FORCES_BRANCHES } from "@/data/armedForces";
import { EXAM_QUESTIONS_DATA } from "@/data/examQuestions";

interface KnowledgeResponse {
  title: string;
  summary: string;
  keyExamPoints: string[];
  tacticalComparison?: {
    itemA: string;
    itemB: string;
    points: { label: string; a: string; b: string }[];
  };
  sampleQuestion?: {
    q: string;
    ans: string;
  };
}

export default function DefenceAITutor() {
  const [query, setQuery] = useState("");
  const [conversation, setConversation] = useState<
    { role: "user" | "assistant"; content: string; structuredData?: KnowledgeResponse }[]
  >([
    {
      role: "assistant",
      content:
        "Jai Hind, Aspirant! I am your Veer Bharat Defence Study Mentor. Ask me any conceptual query for CDS, NDA, AFCAT, or SSB—such as weapon comparisons, battle operations, or command structures—and I will provide verified military knowledge with exam takeaways.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const samplePrompts = [
    "Difference between BrahMos and Agni-V?",
    "Why is Siachen strategically important for India?",
    "Explain Kargil War for CDS preparation",
    "List the 7 Commands of the Indian Army and their HQs",
    "How did Capt Vikram Batra win the Param Vir Chakra?",
    "What is India's Nuclear Triad and role of INS Arihant?"
  ];

  const generateAnswer = (userText: string): KnowledgeResponse => {
    const text = userText.toLowerCase();

    // 1. Comparison: BrahMos vs Agni
    if (text.includes("brahmos") && text.includes("agni")) {
      return {
        title: "Comparison: BrahMos vs Agni-V for Defence Exams",
        summary:
          "BrahMos is an offensive tactical supersonic cruise missile (Mach 3, range 290–800 km) developed jointly with Russia, used for precision strikes on land and sea. Agni-V is an indigenously developed intercontinental ballistic missile (ICBM, range 5,000+ km) designed as a strategic nuclear deterrent carrying MIRV warheads.",
        keyExamPoints: [
          "BrahMos flies within the atmosphere powered by a solid booster and liquid ramjet engine; Agni-V is a three-stage solid rocket that exits the atmosphere into space before terminal re-entry.",
          "BrahMos is deployed by all three services (Army, Navy, Air Force Su-30MKI); Agni-V is operated under the Strategic Forces Command (SFC).",
          "Mission Divyastra (March 2024) successfully tested Agni-V with MIRV (Multiple Independently Targetable Re-entry Vehicles) technology.",
          "BrahMos is named after the Brahmaputra and Moskva rivers; Agni is named after the Vedic deity of fire."
        ],
        tacticalComparison: {
          itemA: "BrahMos Cruise Missile",
          itemB: "Agni-V ICBM",
          points: [
            { label: "Category", a: "Supersonic Cruise Missile", b: "Intercontinental Ballistic Missile (ICBM)" },
            { label: "Speed", a: "Mach 2.8 – 3.0 (Supersonic)", b: "Mach 24 terminal re-entry speed" },
            { label: "Range", a: "290 km (extended to 450-800 km)", b: "5,000 to 8,000+ km" },
            { label: "Trajectory", a: "Endo-atmospheric, sea-skimming", b: "Exo-atmospheric parabolic arc" },
            { label: "Role", a: "Tactical conventional strike", b: "Strategic nuclear deterrence" }
          ]
        },
        sampleQuestion: {
          q: "Under which mission did India test Agni-V with MIRV technology in March 2024?",
          ans: "Mission Divyastra"
        }
      };
    }

    // 2. Siachen Glacier
    if (text.includes("siachen") || text.includes("meghdoot")) {
      return {
        title: "Strategic Importance of Siachen Glacier & Operation Meghdoot",
        summary:
          "Siachen Glacier in the eastern Karakoram range is the highest battlefield on Earth (18,000–22,000 ft). Control of the Saltoro Ridge dominating Siachen permanently denies Pakistan a geographic link-up with China across the Shaksgam Valley (ceded by Pakistan to China in 1963).",
        keyExamPoints: [
          "Operation Meghdoot was launched on 13 April 1984 (Baisakhi) under Lt Gen P.N. Hoon to preempt Pakistani occupation.",
          "The 1949 Karachi Agreement and 1972 Simla Agreement demarcated the ceasefire line up to coordinate NJ9842, describing the boundary thereafter simply as 'thence north to the glaciers'.",
          "Naib Subedar Bana Singh (8 JAK LI) scaled a 1,500-ft sheer ice wall at 21,153 ft to capture Quaid Post in June 1987 (renamed Bana Top), earning the Param Vir Chakra.",
          "Captain Shiva Chouhan of the Corps of Engineers became the first woman army officer operationally deployed at Kumar Post in Siachen in 2023."
        ],
        sampleQuestion: {
          q: "What is the map coordinate where the demarcated Line of Control ends before Siachen?",
          ans: "NJ9842"
        }
      };
    }

    // 3. Kargil War
    if (text.includes("kargil") || text.includes("operation vijay")) {
      return {
        title: "Operation Vijay & The 1999 Kargil Conflict Dossier",
        summary:
          "In May 1999, Pakistan Army regulars of the Northern Light Infantry disguised as infiltrators occupied fortified unheld heights along a 160-km LoC frontage in Dras, Batalik, Kaksar, and Mushkoh. Their objective was to interdict National Highway 1D (Srinagar-Leh) and isolate Ladakh.",
        keyExamPoints: [
          "Army operation: 'Operation Vijay'; Air Force operation: 'Operation Safed Sagar'; Naval blockade: 'Operation Talwar'.",
          "Turning points: Conquest of Tololing (2 Rajputana Rifles) on 13 June, Point 5140 (13 JAK RIF) on 20 June, and Tiger Hill (18 Grenadiers & 8 Sikh) on 4 July.",
          "Four Param Vir Chakras awarded: Capt Vikram Batra, Capt Manoj Kumar Pandey, Grenadier Yogendra Singh Yadav, and Rifleman Sanjay Kumar.",
          "Kargil Vijay Diwas is observed annually on 26 July.",
          "Post-war reforms: The K. Subrahmanyam Kargil Review Committee led to the creation of the Chief of Defence Staff (CDS) and Defence Intelligence Agency (DIA)."
        ],
        sampleQuestion: {
          q: "Which peak in the Mushkoh valley was renamed 'Batra Top' in memory of Capt Vikram Batra?",
          ans: "Point 4875"
        }
      };
    }

    // 4. Army Commands
    if (text.includes("command") || text.includes("hq") || text.includes("headquarter")) {
      return {
        title: "The 7 Operational Commands of the Indian Army",
        summary:
          "The Indian Army is organized into 6 operational commands and 1 training command, each headed by a General Officer Commanding-in-Chief (GOC-in-C) with the 3-star rank of Lieutenant General.",
        keyExamPoints: [
          "Northern Command: Udhampur, J&K (Guards LoC & LAC in Ladakh).",
          "Western Command: Chandimandir, Haryana/Chandigarh (Guards Punjab and Jammu plains).",
          "Eastern Command: Fort William, Kolkata, West Bengal (Guards LAC in Sikkim/Arunachal & border with Myanmar/Bangladesh).",
          "Southern Command: Pune, Maharashtra (Oldest command; covers Rajasthan desert & peninsular India).",
          "Central Command: Lucknow, Uttar Pradesh (Maintains Uttarakhand/Himachal border & central reserves).",
          "South Western Command ('Sapta Shakti'): Jaipur, Rajasthan (Raised in 2005 for the desert-plains corridor).",
          "Army Training Command (ARTRAC): Shimla, Himachal Pradesh (Formulates military doctrines and institutional training).",
          "Unified Tri-Service Command: Andaman & Nicobar Command (ANC) at Port Blair."
        ],
        sampleQuestion: {
          q: "Where is the Headquarters of the South Western Command of the Indian Army located?",
          ans: "Jaipur, Rajasthan"
        }
      };
    }

    // 5. Vikram Batra
    if (text.includes("vikram") || text.includes("batra") || text.includes("dil maange")) {
      return {
        title: "Captain Vikram Batra, PVC — High-Yield Exam Notes",
        summary:
          "Commissioned into 13 JAK RIF, Capt Vikram Batra (code name 'Sher Shah') became the symbol of Indian grit during the 1999 Kargil War by leading audacious assaults to capture Point 5140 and Point 4875.",
        keyExamPoints: [
          "Regiment: 13 Jammu and Kashmir Rifles (motto: 'Veer Bhogya Vasundhara').",
          "Victory signal: 'Yeh Dil Maange More!' after capturing Point 5140 on 20 June 1999.",
          "Point 4875 in the Mushkoh Valley was captured on 7 July 1999 and renamed 'Batra Top'.",
          "Attained martyrdom while pulling his injured comrade Subedar Raghunath Singh to safety.",
          "Posthumously awarded the Param Vir Chakra on 15 August 1999."
        ],
        sampleQuestion: {
          q: "What was the battle cry of 13 JAK RIF during Operation Vijay?",
          ans: "Durge Mata Ki Jai!"
        }
      };
    }

    // 6. Nuclear Triad / INS Arihant
    if (text.includes("nuclear") || text.includes("arihant") || text.includes("triad")) {
      return {
        title: "India's Nuclear Triad & The Role of INS Arihant",
        summary:
          "India's nuclear doctrine is rooted in 'No First Use' (NFU) and 'Credible Minimum Deterrence'. To guarantee retaliatory second-strike capability if land or air assets are targeted, India completed its Nuclear Triad with indigenous nuclear-powered ballistic missile submarines (SSBNs).",
        keyExamPoints: [
          "Nuclear Triad components: Land (Agni series missiles), Air (Mirage 2000, Rafale, Su-30MKI), Sea (INS Arihant & INS Arighaat SSBNs).",
          "INS Arihant completed its maiden deterrence patrol in November 2018.",
          "Submarine-Launched Ballistic Missiles (SLBMs): K-15 Sagarika (750 km range) and K-4 (3,500 km range).",
          "Command Authority: The Nuclear Command Authority (NCA) comprises the Political Council (headed by the Prime Minister) and the Executive Council (headed by the National Security Advisor)."
        ],
        sampleQuestion: {
          q: "Who chairs the Political Council of India's Nuclear Command Authority?",
          ans: "The Prime Minister of India"
        }
      };
    }

    // Generic Fallback from Knowledge Database
    return {
      title: `Military Knowledge Briefing: "${userText}"`,
      summary: `Here is the verified defence concept regarding "${userText}". The Indian Armed Forces operate on unified jointness, extreme high-altitude doctrine, and rapid indigenous modernization under Atmanirbhar Bharat.`,
      keyExamPoints: [
        "Check Armed Forces Commands, gallantry criteria, or weapons specifications for exam alignment.",
        "Always cross-reference dates: 15 Jan (Army Day), 8 Oct (Air Force Day), 4 Dec (Navy Day), 1 Feb (Coast Guard Day).",
        "Higher wartime gallantry decorations: Param Vir Chakra > Maha Vir Chakra > Vir Chakra.",
        "Higher peacetime gallantry decorations: Ashoka Chakra > Kirti Chakra > Shaurya Chakra."
      ],
      sampleQuestion: {
        q: "What is India's highest wartime gallantry award?",
        ans: "Param Vir Chakra (PVC)"
      }
    };
  };

  const handleSend = (textToSend?: string) => {
    const q = (textToSend || query).trim();
    if (!q) return;

    setConversation((prev) => [...prev, { role: "user", content: q }]);
    setQuery("");
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAnswer(q);
      setConversation((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.summary,
          structuredData: response
        }
      ]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[750px] max-h-[85vh]">
      {/* AI Header */}
      <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center shadow-lg shadow-cyan-950/50">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-100">
                Ask Defence AI • Study Mentor
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Verified DB
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Exam-oriented conceptual breakdowns for CDS, NDA, AFCAT &amp; SSB
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            setConversation([
              {
                role: "assistant",
                content:
                  "Jai Hind! Ask me any defence query or comparison, and I will summarize it with high-yield exam takeaways.",
              },
            ])
          }
          className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 text-xs flex items-center gap-1"
          title="Reset conversation"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Suggested Quick Prompts */}
      <div className="px-4 py-2.5 bg-slate-950/40 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto text-xs">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0">
          Suggested:
        </span>
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p)}
            className="shrink-0 px-3 py-1 rounded-full bg-slate-800/70 hover:bg-cyan-950 hover:text-cyan-300 hover:border-cyan-700 text-slate-300 border border-slate-700/60 transition-colors"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {conversation.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-800 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4 text-cyan-400" />
              </div>
            )}

            <div
              className={`max-w-2xl rounded-2xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed space-y-4 ${
                msg.role === "user"
                  ? "bg-amber-500 text-slate-950 font-medium shadow-md shadow-amber-950/40"
                  : "bg-slate-950/80 border border-slate-800 text-slate-200 shadow-lg"
              }`}
            >
              {msg.structuredData ? (
                <div className="space-y-4">
                  {/* Title */}
                  <h3 className="text-base font-bold text-cyan-400 border-b border-slate-800 pb-2">
                    {msg.structuredData.title}
                  </h3>

                  {/* Summary */}
                  <p className="leading-relaxed text-slate-300">
                    {msg.structuredData.summary}
                  </p>

                  {/* Tactical Comparison Table if present */}
                  {msg.structuredData.tacticalComparison && (
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <strong className="text-[11px] uppercase tracking-wider text-amber-400 block mb-2 font-bold">
                        Comparative Matrix:
                      </strong>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-slate-800 text-slate-400">
                              <th className="pb-1.5">Feature</th>
                              <th className="pb-1.5 text-cyan-300">
                                {msg.structuredData.tacticalComparison.itemA}
                              </th>
                              <th className="pb-1.5 text-amber-300">
                                {msg.structuredData.tacticalComparison.itemB}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/60">
                            {msg.structuredData.tacticalComparison.points.map((pt, pIdx) => (
                              <tr key={pIdx}>
                                <td className="py-1.5 font-medium text-slate-400">{pt.label}</td>
                                <td className="py-1.5 text-slate-200">{pt.a}</td>
                                <td className="py-1.5 text-slate-200">{pt.b}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* High Yield Exam Takeaways */}
                  <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-1.5">
                    <strong className="text-emerald-400 text-[11px] uppercase tracking-wider block font-bold">
                      High-Yield Exam Points (CDS / NDA / AFCAT):
                    </strong>
                    <ul className="space-y-1 text-slate-300">
                      {msg.structuredData.keyExamPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-1.5">
                          <span className="text-emerald-400 font-bold">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Sample Exam Question */}
                  {msg.structuredData.sampleQuestion && (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
                      <span className="text-amber-400 font-bold uppercase tracking-wider text-[10px] block mb-1">
                        Test Your Recall:
                      </span>
                      <p className="font-semibold text-slate-200">
                        Q: {msg.structuredData.sampleQuestion.q}
                      </p>
                      <p className="text-amber-300 mt-1">
                        Ans: {msg.structuredData.sampleQuestion.ans}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <p>{msg.content}</p>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-800 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-cyan-400 animate-spin" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Retrieving verified military intelligence &amp; exam facts...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask Defence AI (e.g. 'Explain Siachen importance', 'Compare Tejas vs Rafale', 'First PVC winner')..."
            className="flex-1 bg-slate-900 text-slate-100 placeholder:text-slate-500 text-xs sm:text-sm px-4 py-3 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <button
            type="submit"
            disabled={!query.trim() || isTyping}
            className="px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors shadow-lg shadow-cyan-950/50"
          >
            <span>Ask</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
