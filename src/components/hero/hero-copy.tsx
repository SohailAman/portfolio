"use client";

/**
 * HeroCopy — the left column of the hero.
 *
 *   • scroll-linked parallax on the name (parallax-y on scroll)
 *   • typed-out tagline that cycles every 4s
 *   • value prop
 *   • CTAs (Upwork · WhatsApp · See my work)
 *
 * The whole block uses `stagger[i]` for cascading fade-up on first paint.
 */

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, ArrowDownRight, Zap } from "lucide-react";
import { CONTACT } from "@/lib/data";
import { cn } from "@/lib/utils";

const stagger = [
  "animate-fade-up [animation-delay:0ms]",
  "animate-fade-up [animation-delay:80ms]",
  "animate-fade-up [animation-delay:160ms]",
  "animate-fade-up [animation-delay:240ms]",
  "animate-fade-up [animation-delay:320ms]",
  "animate-fade-up [animation-delay:400ms]",
];

const TYPED_LINES = [
  "// building products that feel inevitable",
  "// shipping AI surfaces that don't hallucinate",
  "// turning Figma into installable apps in days",
  "// the frontend engineer you call when it's on fire",
];

/** Hook: type-out animation that cycles through a list of strings. */
function useTypedLine(lines: string[], speed = 38, hold = 1800) {
  const [text, setText] = useState("");
  useEffect(() => {
    let mounted = true;
    let i = 0;
    let lineIdx = 0;
    let mode: "type" | "hold" | "erase" = "type";
    const tick = () => {
      if (!mounted) return;
      const current = lines[lineIdx] ?? "";
      if (mode === "type") {
        if (i < current.length) {
          setText(current.slice(0, i + 1));
          i++;
          setTimeout(tick, speed);
        } else {
          mode = "hold";
          setTimeout(() => { mode = "erase"; tick(); }, hold);
        }
      } else if (mode === "erase") {
        if (i > 0) {
          setText(current.slice(0, i - 1));
          i--;
          setTimeout(tick, Math.max(14, speed * 0.45));
        } else {
          lineIdx = (lineIdx + 1) % lines.length;
          mode = "type";
          setTimeout(tick, 220);
        }
      }
    };
    tick();
    return () => { mounted = false; };
  }, [lines, speed, hold]);
  return text;
}

/** Hook: simple scroll-y multiplier (uses ref, never setState in scroll handler). */
function useScrollY() {
  const ref = useRef(0);
  const elRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      ref.current = window.scrollY;
      if (elRef.current) {
        const t = Math.min(1, window.scrollY / 360);
        elRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.18}px, 0)`;
        elRef.current.style.opacity = String(Math.max(0, 1 - t * 0.55));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return elRef;
}

export function HeroCopy() {
  const typed = useTypedLine(TYPED_LINES, 36, 1700);
  const nameParallaxRef = useScrollY();

  return (
    <div className="flex max-w-[660px] flex-col gap-5 lg:gap-6">
      {/* The huge name + tagline (with scroll-linked parallax) */}
      <div ref={nameParallaxRef} className={cn("relative will-change-transform", stagger[0])}>
        <p className="mb-5 flex min-h-[16px] items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-teal sm:text-[11px]">
          <Zap size={11} strokeWidth={2} className="shrink-0 text-teal" />
          <span className="truncate">
            {typed}
            <span className="inline-block w-[7px] h-[12px] bg-teal ml-0.5 align-middle animate-pulse" />
          </span>
        </p>

        <h1 className="relative select-none font-display uppercase leading-[0.86] tracking-[-0.04em]">
          <span className="mb-3 block font-mono text-[10px] font-medium tracking-[0.28em] text-white/40">
            SOHAIL AMAN <span className="text-teal">/</span> FRONTEND SYSTEMS
          </span>
          <span className="block text-[clamp(58px,7.4vw,118px)] font-semibold text-white">
            Sohail
          </span>
          <span className="-mt-1 block text-[clamp(70px,9.8vw,126px)] font-extrabold text-teal">
            Aman<span className="text-blue">.</span>
          </span>

          {/* Hairline accent — a thin gradient line under the wordmark
              that visually links the two lines. Fades to transparent
              so it never feels boxed-in. */}
          <div
            aria-hidden
            className="mt-5 h-px w-3/4 max-w-[430px] bg-gradient-to-r from-teal/80 via-blue/50 to-transparent"
          />
        </h1>

        <p className="mt-5 max-w-[570px] font-display text-[clamp(16px,1.35vw,20px)] leading-[1.35] text-white/85">
          The frontend engineer you call when the AI chat surface, the realtime
          dashboard, or the installable app has to <span className="text-teal">actually ship</span>.
        </p>

      </div>

      {/* CTAs */}
      <div className={cn("flex flex-wrap items-center gap-2.5 pt-1", stagger[1])}>
        <a
          href={CONTACT.upwork}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-target="action"
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-blue px-5 text-[12px] font-semibold text-white shadow-[0_8px_32px_-8px_rgba(85,120,240,0.55)] transition-all hover:bg-blue/90 hover:shadow-[0_12px_40px_-8px_rgba(85,120,240,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40"
        >
          Hire me on Upwork
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <a
          href={`https://wa.me/${CONTACT.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-target="action"
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#25D366]/50 px-5 text-[12px] font-semibold text-[#25D366] transition-all hover:bg-[#25D366]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/40"
        >
          <MessageCircle className="size-4" />
          WhatsApp
        </a>
        <a
          href="#projects"
          data-cursor-target="action"
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-[12px] font-semibold text-white/75 transition-all hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        >
          See my work
          <ArrowDownRight className="size-4 transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>

    </div>
  );
}