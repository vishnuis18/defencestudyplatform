"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  ChevronLeft,
  ChevronRight,
  Globe,
  X
} from "lucide-react";

export default function LiveDateTime() {
  const [now, setNow] = useState<Date | null>(null);

  // Calendar popover state
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [viewDate, setViewDate] = useState<Date>(() => new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Time info popover state
  const [isTimeInfoOpen, setIsTimeInfoOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      const currentDate = new Date();
      setNow(currentDate);
      setViewDate(currentDate);
      setSelectedDate(currentDate);
    }, 0);

    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
    };
  }, []);

  // Handle click outside and Escape key press
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsCalendarOpen(false);
        setIsTimeInfoOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCalendarOpen(false);
        setIsTimeInfoOpen(false);
      }
    };

    if (isCalendarOpen || isTimeInfoOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCalendarOpen, isTimeInfoOpen]);

  if (!now) {
    return (
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400 font-mono animate-pulse">
        <div className="w-24 h-4 bg-slate-800 rounded"></div>
        <div className="w-20 h-4 bg-slate-800 rounded"></div>
      </div>
    );
  }

  // Header Real-time formatting (ALWAYS displays actual system time)
  const formattedDate = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  const formattedTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });

  const compactTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });

  // Calendar calculation helpers
  const currentMonthIndex = viewDate.getMonth();
  const currentYear = viewDate.getFullYear();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Calculate calendar grid (Mon-Sun)
  const firstDayObj = new Date(currentYear, currentMonthIndex, 1);
  const daysInMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
  const daysInPrevMonth = new Date(currentYear, currentMonthIndex, 0).getDate();

  // getDay(): 0 is Sun, 1 is Mon... convert so Mon is 0, Sun is 6
  const startDayOffset = (firstDayObj.getDay() + 6) % 7;

  interface CalendarCell {
    dayNumber: number;
    monthOffset: -1 | 0 | 1; // -1: prev month, 0: current, 1: next
    fullDate: Date;
  }

  const calendarGrid: CalendarCell[] = [];

  // Previous month trailing days
  for (let i = startDayOffset - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    calendarGrid.push({
      dayNumber: day,
      monthOffset: -1,
      fullDate: new Date(currentYear, currentMonthIndex - 1, day)
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    calendarGrid.push({
      dayNumber: d,
      monthOffset: 0,
      fullDate: new Date(currentYear, currentMonthIndex, d)
    });
  }

  // Next month leading days (fill 35 or 42 cells total)
  const totalCells = calendarGrid.length > 35 ? 42 : 35;
  const nextMonthDaysNeeded = totalCells - calendarGrid.length;
  for (let n = 1; n <= nextMonthDaysNeeded; n++) {
    calendarGrid.push({
      dayNumber: n,
      monthOffset: 1,
      fullDate: new Date(currentYear, currentMonthIndex + 1, n)
    });
  }

  const handlePrevMonth = () => {
    setViewDate(new Date(currentYear, currentMonthIndex - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(currentYear, currentMonthIndex + 1, 1));
  };

  const handleGoToToday = () => {
    const today = new Date();
    setViewDate(today);
    setSelectedDate(today);
  };

  const isSameDay = (d1: Date | null, d2: Date) => {
    if (!d1) return false;
    return (
      d1.getDate() === d2.getDate() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getFullYear() === d2.getFullYear()
    );
  };

  const timeZoneName =
    Intl.DateTimeFormat().resolvedOptions().timeZone || "Local Timezone";

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      {/* Header Bar Pill */}
      <div className="flex items-center gap-2 sm:gap-3 text-xs select-none">
        {/* Desktop / Tablet view */}
        <div className="hidden sm:flex h-9 items-center gap-2 px-2.5 rounded-xl bg-slate-900/75 border border-slate-800 hover:border-amber-500/30 text-slate-200 shadow-inner font-mono transition-colors">
          {/* Interactive Date Button */}
          <button
            onClick={() => {
              setIsCalendarOpen(!isCalendarOpen);
              setIsTimeInfoOpen(false);
            }}
            className={`flex items-center gap-1.5 py-1 px-1.5 rounded-lg transition-all ${
              isCalendarOpen
                ? "bg-amber-500/25 text-amber-300 ring-1 ring-amber-500/50"
                : "text-slate-300 hover:text-amber-300 hover:bg-amber-500/10"
            }`}
            title="Click to open interactive Calendar"
          >
            <CalendarIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="font-medium tracking-tight text-amber-200/90 whitespace-nowrap">
              {formattedDate}
            </span>
          </button>

          <span className="text-slate-700 font-sans">|</span>

          {/* Interactive Time Button */}
          <button
            onClick={() => {
              setIsTimeInfoOpen(!isTimeInfoOpen);
              setIsCalendarOpen(false);
            }}
            className={`flex items-center gap-1.5 py-1 px-1.5 rounded-lg transition-all ${
              isTimeInfoOpen
                ? "bg-emerald-500/25 text-emerald-300 ring-1 ring-emerald-500/50"
                : "text-slate-100 hover:text-emerald-300 hover:bg-emerald-500/10"
            }`}
            title="Click for Timezone & System Clock Info"
          >
            <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0 animate-pulse" />
            <span className="tabular-nums text-emerald-300 tracking-wide font-semibold whitespace-nowrap">
              {formattedTime}
            </span>
          </button>
        </div>

        {/* Mobile compact view */}
        <div className="flex sm:hidden items-center gap-1 px-2 py-1 rounded-lg bg-[#0d131f] border border-amber-500/20 text-[11px] font-mono text-slate-200">
          <button
            onClick={() => {
              setIsCalendarOpen(!isCalendarOpen);
              setIsTimeInfoOpen(false);
            }}
            className="flex items-center gap-1 hover:text-amber-300"
          >
            <CalendarIcon className="w-3 h-3 text-amber-400 shrink-0" />
            <span className="text-amber-200">
              {formattedDate.split(" ").slice(0, 2).join(" ")}
            </span>
          </button>
          <span className="text-slate-600">•</span>
          <button
            onClick={() => {
              setIsTimeInfoOpen(!isTimeInfoOpen);
              setIsCalendarOpen(false);
            }}
            className="flex items-center gap-1 hover:text-emerald-300"
          >
            <Clock className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="tabular-nums text-emerald-400 font-medium">
              {compactTime}
            </span>
          </button>
        </div>
      </div>

      {/* 1. CALENDAR DROPDOWN POPOVER */}
      {isCalendarOpen && (
        <div className="absolute right-0 sm:left-0 sm:right-auto top-full mt-2 w-72 sm:w-80 bg-[#090d14]/98 border border-amber-500/30 rounded-2xl shadow-2xl z-50 p-4 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150 text-slate-200">
          {/* Header & Controls */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <div className="flex items-center gap-1.5">
              <CalendarIcon className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-extrabold tracking-wide text-amber-300">
                {monthNames[currentMonthIndex]} {currentYear}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handlePrevMonth}
                className="p-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
                title="Previous Month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleGoToToday}
                className="px-2 py-1 text-[11px] font-bold rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500/25 transition-colors"
                title="Go to Today"
              >
                Today
              </button>
              <button
                onClick={handleNextMonth}
                className="p-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
                title="Next Month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsCalendarOpen(false)}
                className="p-1 ml-1 text-slate-500 hover:text-slate-300 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday Header */}
          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-slate-400 mb-2">
            {weekDays.map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Day Grid */}
          <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
            {calendarGrid.map((cell, idx) => {
              const isTodayCell = isSameDay(now, cell.fullDate);
              const isSelectedCell = isSameDay(selectedDate, cell.fullDate);
              const isCurrentMonth = cell.monthOffset === 0;

              return (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedDate(cell.fullDate);
                  }}
                  className={`h-8 rounded-xl flex items-center justify-center transition-all relative ${
                    !isCurrentMonth
                      ? "text-slate-600 hover:text-slate-400 hover:bg-slate-900/40"
                      : isSelectedCell
                      ? "bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-900/40 border border-emerald-400/50"
                      : isTodayCell
                      ? "bg-amber-500/20 text-amber-300 font-bold border border-amber-500/60 shadow-[0_0_8px_rgba(245,158,11,0.3)]"
                      : "text-slate-200 hover:bg-slate-800/80 hover:text-white"
                  }`}
                >
                  <span>{cell.dayNumber}</span>
                  {isTodayCell && !isSelectedCell && (
                    <span className="absolute bottom-1 w-1 h-1 rounded-full bg-amber-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Footer selected date display */}
          <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Selected:</span>
            <span className="text-emerald-400 font-semibold">
              {selectedDate
                ? selectedDate.toLocaleDateString("en-GB", {
                    weekday: "short",
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                  })
                : formattedDate}
            </span>
          </div>
        </div>
      )}

      {/* 2. TIME & TIMEZONE INFO POPOVER */}
      {isTimeInfoOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-[#090d14]/98 border border-emerald-500/30 rounded-2xl shadow-2xl z-50 p-4 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150 text-slate-200">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-extrabold tracking-widest text-emerald-400 uppercase">
                System Time &amp; Zone
              </span>
            </div>
            <button
              onClick={() => setIsTimeInfoOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Time Display */}
          <div className="bg-[#05080e] border border-slate-800 rounded-xl p-3 text-center my-2 font-mono">
            <div className="text-2xl font-black text-emerald-300 tracking-wider tabular-nums drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]">
              {formattedTime}
            </div>
            <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-center gap-1 font-sans">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              Live 1-second auto sync
            </div>
          </div>

          <div className="space-y-2 text-xs font-mono text-slate-300 pt-1">
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-400 font-sans">Timezone:</span>
              <span className="text-amber-300 font-bold">{timeZoneName}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/60">
              <span className="text-slate-400 font-sans">Date:</span>
              <span className="text-slate-200">{formattedDate}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400 font-sans">Clock Standard:</span>
              <span className="text-slate-300">12-Hour Local</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
