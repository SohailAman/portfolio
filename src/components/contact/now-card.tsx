"use client";

/**
 * NowCard — a "what I'm doing right now" panel with animated live indicators.
 * Used to fill the empty space on the left of the contact form.
 */

import { CONTACT } from "@/lib/data";
import { useEffect, useState } from "react";

const BARS = [40, 72, 56, 88, 64, 78, 90, 60, 72, 84, 50, 68, 76, 92, 58, 80];

export function NowCard() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative p-6 lg:p-7 rounded-2xl border border-white/[0.08] bg-[var(--color-card)] overflow-hidden">
      {/* animated gradient backdrop */}
      <div
        aria-hidden
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[var(--color-blue)]/20 blur-3xl"
        style={{ transform: `translate(${tick * 8 % 24}px, ${tick * 4 % 16}px)` }}
      />
      <div
        aria-hidden
        className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[var(--color-violet)]/15 blur-3xl"
        style={{ transform: `translate(${-tick * 6 % 20}px, ${-tick * 3 % 14}px)` }}
      />

      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[10px] text-white/40 tracking-[0.18em] uppercase">
          /now
        </span>
        <span className="flex items-center gap-1.5">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-green)] opacity-60 animate-ping" />
            <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[var(--color-green)]" />
          </span>
          <span className="font-mono text-[9px] text-[var(--color-green)] tracking-[0.18em] uppercase">
            live
          </span>
        </span>
      </div>

      <h3 className="relative font-display font-medium text-white text-[20px] leading-tight mt-3">
        Available for new
        <br />
        <span className="bg-gradient-to-r from-[#5578F0] via-[#8B5CF6] to-[#22C4CF] bg-clip-text text-transparent italic">
          engagements.
        </span>
      </h3>

      <p className="relative font-sans text-[12px] text-white/55 leading-[1.7] mt-3 max-w-[320px]">
        Booking projects starting <span className="text-white">next week</span>. Typical
        lead time on a 4-week engagement is <span className="text-white">5-7 days</span>.
      </p>

      {/* live bar chart */}
      <div className="relative mt-5 flex items-end gap-1 h-16">
        {BARS.map((h, i) => {
          const phase = (tick + i) % BARS.length;
          const live = BARS[phase]!;
          return (
            <span
              key={i}
              className="flex-1 rounded-sm transition-all duration-700"
              style={{
                height: `${live}%`,
                background:
                  "linear-gradient(180deg, rgba(85,120,240,0.7) 0%, rgba(139,92,246,0.5) 100%)",
                boxShadow: "0 0 6px rgba(85,120,240,0.4)",
              }}
            />
          );
        })}
      </div>

      <div className="relative grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-white/[0.06]">
        <div>
          <div className="font-mono text-[9px] text-white/30 tracking-[0.18em] uppercase">
            Response
          </div>
          <div className="font-sans text-[12px] text-white mt-1">&lt; 6 hours</div>
        </div>
        <div>
          <div className="font-mono text-[9px] text-white/30 tracking-[0.18em] uppercase">
            Booked
          </div>
          <div className="font-sans text-[12px] text-white mt-1">40% this month</div>
        </div>
        <div>
          <div className="font-mono text-[9px] text-white/30 tracking-[0.18em] uppercase">
            Capacity
          </div>
          <div className="font-sans text-[12px] text-[var(--color-green)] mt-1">Open</div>
        </div>
      </div>

      <a
        href={`mailto:${CONTACT.email}`}
        className="relative inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-[11px] font-semibold bg-[var(--color-blue)] text-white hover:opacity-90 transition-opacity mt-5"
      >
        Start a conversation <span aria-hidden>→</span>
      </a>
    </div>
  );
}
