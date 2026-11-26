"use client";

export default function AudioAtmosphere() {
  return null;
}

/* Commented out Fanfare / Ceremonial Bugle audio control
import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Radio, Sparkles } from "lucide-react";

export function AudioAtmospherePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);

  const stopAudio = () => {
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    isPlayingRef.current = false;
    setIsPlaying(false);
  };

  const playCeremonialBugleNote = (
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    gainVal: number = 0.12
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Brass-like harmonic overtone
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(gainVal, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  };

  const playBugleFanfare = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const now = ctx.currentTime + 0.1;
      // Traditional Military Bugle notes: G3 (196Hz), C4 (261.6Hz), E4 (329.6Hz), G4 (392Hz), C5 (523.2Hz)
      const notes = [
        { f: 261.63, d: 0.28, pause: 0.32 }, // C4
        { f: 329.63, d: 0.28, pause: 0.32 }, // E4
        { f: 392.00, d: 0.45, pause: 0.50 }, // G4
        { f: 329.63, d: 0.25, pause: 0.28 }, // E4
        { f: 392.00, d: 0.25, pause: 0.28 }, // G4
        { f: 523.25, d: 0.75, pause: 0.85 }, // C5 High victory flourish
      ];

      let t = now;
      notes.forEach((n) => {
        playCeremonialBugleNote(ctx, n.f, t, n.d);
        t += n.pause;
      });

      // After fanfare, schedule wind ambience
      setTimeout(() => {
        if (isPlayingRef.current) {
          setIsPlaying(false);
        }
      }, (t - now + 0.5) * 1000);
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      setIsPlaying(true);
      isPlayingRef.current = true;
      playBugleFanfare();
    }
  };

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      title={isPlaying ? "Mute Ceremonial Fanfare" : "Play Ceremonial Bugle Fanfare"}
      className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all ${
        isPlaying
          ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-[0_0_12px_rgba(212,175,55,0.3)]"
          : "bg-slate-800/80 text-slate-300 hover:text-amber-300 border border-slate-700/60 hover:border-amber-500/30"
      }`}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="hidden sm:inline">Ceremonial Bugle</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
        </>
      ) : (
        <>
          <Radio className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden sm:inline">Fanfare</span>
        </>
      )}
    </button>
  );
}
*/
