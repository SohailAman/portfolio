"use client";

/**
 * Preloader — futuristic full-screen brand loader shown on the very first
 * paint. Renders a rotating wireframe globe, the "VibeDev" wordmark and a
 * progress dot, then fades out on `appReady` (fired by the main app once
 * the canvas + fonts have settled).
 *
 * Locked behind `useState` so the markup is identical on SSR + first
 * hydration — no hydration mismatch.
 */

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Preloader({ onDone }: { onDone?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Minimum visible time so the brand moment registers (700ms).
    const minTime = setTimeout(() => setExiting(true), 700);
    // Auto-dismiss after 2.4s even if the caller never calls onDone.
    const maxTime = setTimeout(() => {
      setExiting(true);
      onDone?.();
    }, 2400);
    return () => {
      clearTimeout(minTime);
      clearTimeout(maxTime);
    };
  }, [onDone]);

  useEffect(() => {
    if (!exiting) return;
    const t = setTimeout(() => setVisible(false), 500); // matches fade-out duration
    return () => clearTimeout(t);
  }, [exiting]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading VibeDev"
      className={cn(
        "fixed inset-0 z-[100] grid place-items-center",
        "bg-[var(--color-bg)] transition-opacity duration-500",
        exiting ? "opacity-0 pointer-events-none" : "opacity-100",
      )}
    >
      {/* Soft radial glow */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(85,120,240,0.10) 0%, transparent 60%)",
        }}
      />

      <div className="relative flex flex-col items-center gap-7">
        {/* Animated wireframe globe */}
        <div
          aria-hidden
          className="relative w-[120px] h-[120px] animate-float"
        >
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <defs>
              <linearGradient id="pl-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5578F0" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22C4CF" />
              </linearGradient>
            </defs>
            {/* Equator + 4 latitudes + 6 meridians */}
            {[0, 30, -30, 60, -60].map((lat) => (
              <ellipse
                key={`lat-${lat}`}
                cx="60"
                cy="60"
                rx="48"
                ry={48 * Math.cos((lat * Math.PI) / 180)}
                fill="none"
                stroke="url(#pl-grad)"
                strokeWidth="0.8"
                opacity={lat === 0 ? 0.9 : 0.5}
              />
            ))}
            {Array.from({ length: 6 }, (_, i) => (
              <ellipse
                key={`lon-${i}`}
                cx="60"
                cy="60"
                rx={48 * Math.abs(Math.cos((i * 30 * Math.PI) / 180))}
                ry="48"
                fill="none"
                stroke="url(#pl-grad)"
                strokeWidth="0.8"
                opacity="0.5"
                transform={`rotate(${i * 30} 60 60)`}
              />
            ))}
            {/* Highlight node */}
            <circle cx="60" cy="12" r="2.5" fill="#22C4CF" />
          </svg>
        </div>

        {/* Wordmark */}
        <div className="text-center">
          <p className="font-mono text-[10px] tracking-[0.32em] text-[var(--color-teal)] uppercase mb-1.5">
            // loading
          </p>
          <p className="font-display font-bold text-[28px] tracking-tight text-white">
            Vibe<span className="bg-gradient-to-r from-[#5578F0] via-[#8B5CF6] to-[#22C4CF] bg-clip-text text-transparent">Dev</span>
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-40 h-[2px] rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full",
              "bg-gradient-to-r from-[#5578F0] via-[#8B5CF6] to-[#22C4CF]",
              "animate-[preloader-bar_1.6s_ease-in-out_forwards]",
            )}
          />
        </div>
      </div>
    </div>
  );
}
