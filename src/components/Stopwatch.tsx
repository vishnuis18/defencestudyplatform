"use client";

import React, { useState, useEffect, useRef } from "react";
import { Timer, Play, Pause, RotateCcw, ChevronDown, X } from "lucide-react";

export default function Stopwatch() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const startTimeRef = useRef<number | null>(null);

  // Stopwatch interval timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      startTimeRef.current = Date.now() - elapsedMs;
      interval = setInterval(() => {
        if (startTimeRef.current !== null) {
          setElapsedMs(Date.now() - startTimeRef.current);
        }
      }, 10);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  // Click outside to close popover
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleStartPause = () => {
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedMs(0);
    startTimeRef.current = null;
  };

  // Format HH:MM:SS and milliseconds .ms
  const formatTimeParts = (totalMs: number) => {
    const hours = Math.floor(totalMs / 3600000);
    const minutes = Math.floor((totalMs % 3600000) / 60000);
    const seconds = Math.floor((totalMs % 60000) / 1000);
    const ms = Math.floor((totalMs % 1000) / 10);

    const pad = (n: number) => String(n).padStart(2, "0");
    return {
      hhmmss: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
      ms: pad(ms)
    };
  };

  const { hhmmss, ms } = formatTimeParts(elapsedMs);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Stopwatch Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`h-9 flex items-center gap-1.5 px-3 rounded-xl border text-xs font-semibold transition-all duration-200 ${
          isRunning
            ? "bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.25)] animate-pulse"
            : isOpen
            ? "bg-slate-800 text-amber-300 border-amber-500/40"
            : "bg-slate-900/75 text-slate-200 hover:text-white border-slate-800 hover:border-amber-500/40 hover:bg-slate-900"
        }`}
        aria-label="Toggle Stopwatch"
        title="Defence Exam Stopwatch"
      >
        <Timer className={`w-3.5 h-3.5 shrink-0 ${isRunning ? "text-amber-400 animate-spin" : "text-amber-400"}`} />
        <span className="hidden xl:inline">Stopwatch</span>
        {isRunning && (
          <span className="font-mono text-[11px] text-amber-300 font-bold ml-0.5 tabular-nums">
            {hhmmss.slice(3)}
          </span>
        )}
        <ChevronDown
          className={`w-3 h-3 text-slate-400 transition-transform duration-200 shrink-0 ${
            isOpen ? "rotate-180 text-amber-400" : ""
          }`}
        />
      </button>

      {/* Popover Dropdown Panel */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-[#090d14] border border-amber-500/30 rounded-2xl shadow-2xl z-50 p-4 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span className="text-xs font-extrabold tracking-widest text-amber-400 uppercase">
                Defence Exam Stopwatch
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Digital Timer Screen */}
          <div className="bg-[#05080e] border border-slate-800 rounded-xl p-4 text-center my-2 relative overflow-hidden shadow-inner group">
            {/* Tactical Grid Background overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
            
            <div className="relative z-10 flex items-baseline justify-center font-mono">
              <span className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-wider tabular-nums drop-shadow-[0_0_10px_rgba(52,211,153,0.3)]">
                {hhmmss}
              </span>
              <span className="text-xs font-bold text-emerald-500/80 ml-1 tracking-tight tabular-nums">
                .{ms}
              </span>
            </div>

            <div className="mt-1 text-[10px] text-slate-500 font-medium tracking-wide">
              {isRunning ? "TIMER RUNNING" : elapsedMs > 0 ? "PAUSED" : "READY"}
            </div>
          </div>

          {/* Control Buttons */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={handleStartPause}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-bold text-xs transition-all shadow-md active:scale-95 ${
                isRunning
                  ? "bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/50 shadow-amber-500/10"
                  : "bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400/40 shadow-emerald-600/20"
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{elapsedMs > 0 ? "Resume" : "Start"}</span>
                </>
              )}
            </button>

            <button
              onClick={handleReset}
              disabled={elapsedMs === 0}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-bold text-xs border transition-all active:scale-95 ${
                elapsedMs === 0
                  ? "bg-slate-900 text-slate-600 border-slate-800 cursor-not-allowed"
                  : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700 hover:border-slate-600"
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
