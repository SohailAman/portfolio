"use client";

/**
 * HeroCopy — the left column of the hero.
 *
 *   • status pill
 *   • scroll-linked parallax on the name (parallax-y on scroll)
 *   • typed-out tagline that cycles every 4s
 *   • value prop
 *   • sub-role / ticker
 *   • CTAs (Upwork · WhatsApp · See my work)
 *   • value pills
 *   • /NOW card
 *
 * The whole block uses `stagger[i]` for cascading fade-up on first paint.
 */

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  MessageCircle,
  ArrowDownRight,
  Sparkles,
  Clock,
  Code2,
  Cpu,
  Star,
  Zap,
  MoveRight,
  Mountain,
  GitBranch,
  Hammer,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GradientText } from "@/components/common/gradient-text";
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

const NOW_FOCUS: { icon: LucideIcon; tag: string; line: string }[] = [
  { icon: Code2,     tag: "shipping",  line: "LLM agent workspace for a US AI studio" },
  { icon: Cpu,       tag: "shipping",  line: "Electron desktop client for a CAD startup" },
  { icon: GitBranch, tag: "exploring", line: "Server-driven UI + streaming RSC patterns" },
];

const VALUE_PILLS: { icon: LucideIcon; label: string }[] = [
  { icon: Code2,    label: "TypeScript" },
  { icon: Zap,      label: "Next.js 15" },
  { icon: Sparkles, label: "AI frontends" },
  { icon: Cpu,      label: "Electron" },
  { icon: Hammer,   label: "Design systems" },
  { icon: Star,     label: "100% job success" },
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
  const [week, setWeek] = useState("");
  const typed = useTypedLine(TYPED_LINES, 36, 1700);
  const nameParallaxRef = useScrollY();

  useEffect(() => {
    setWeek(new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" }));
  }, []);

  return (
    <div className="flex flex-col gap-5 lg:gap-7 max-w-[720px]">
      {/* Status badge row */}
      <div className={cn("flex flex-wrap items-center gap-2.5", stagger[0])}>
        <Badge
          variant="default"
          className="rounded-full px-3 py-1.5 tracking-[0.14em] bg-[var(--color-green)]/15 text-[var(--color-green)] border border-[var(--color-green)]/30"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-green)] animate-pulse" />
          Available · {CONTACT.location}
        </Badge>
        <span className="font-mono text-[10px] text-white/30 tracking-[0.2em] uppercase hidden sm:inline-flex items-center gap-1">
          <Mountain size={10} strokeWidth={1.6} className="text-[var(--color-teal)]" />
          mountains of northern Pakistan
        </span>
      </div>

      {/* The huge name + tagline (with scroll-linked parallax) */}
      <div ref={nameParallaxRef} className={cn("relative will-change-transform", stagger[1])}>
        <p className="font-mono text-[11px] text-[var(--color-teal)] tracking-[0.32em] uppercase mb-4 flex items-center gap-2 min-h-[16px]">
          <Zap size={11} strokeWidth={2} className="text-[var(--color-teal)]" />
          <span className="truncate">
            {typed}
            <span className="inline-block w-[7px] h-[12px] bg-[var(--color-teal)] ml-0.5 align-middle animate-pulse" />
          </span>
        </p>

        <h1 className="relative font-display leading-[0.88] tracking-[-0.05em] select-none">
          {/* Index / eyebrow strip — sits above the name like a serial
              plate. Mono caps + a thin horizontal rule; subtle but
              enough to feel like a designed wordmark. */}
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] text-white/40 tracking-[0.22em] uppercase">
              <span className="w-1 h-1 rounded-full bg-[var(--color-teal)] animate-pulse" />
              identity.mark
            </span>
            <span className="h-px w-12 bg-white/15" />
            <span className="font-mono text-[10px] text-white/30 tracking-[0.18em] uppercase">
              v01
            </span>
          </div>

          {/* Wordmark — first name light + tight, second name bold +
              italic gradient with a slight left-indent. The negative
              top margin pulls the two lines visually together; the
              indent on "Aman" gives the stack a deliberate, designed
              cadence instead of a centered two-line block. */}
          <div className="grid">
            <span className="block text-white font-light text-[clamp(54px,11vw,124px)] leading-[0.88] tracking-[-0.04em]">
              Sohail
            </span>
            <span className="block text-[clamp(72px,14.5vw,168px)] leading-[0.86] tracking-[-0.05em] -mt-2 pl-[0.16em]">
              <GradientText className="font-bold italic">Aman</GradientText>
              <span className="text-[var(--color-blue)] font-bold">.</span>
            </span>
          </div>

          {/* Hairline accent — a thin gradient line under the wordmark
              that visually links the two lines. Fades to transparent
              so it never feels boxed-in. */}
          <div
            aria-hidden
            className="mt-4 h-px w-2/3 max-w-[420px] bg-gradient-to-r from-[var(--color-blue)]/70 via-[var(--color-violet)]/40 to-transparent"
          />
        </h1>

        <p className="mt-5 max-w-[600px] font-display text-[clamp(17px,2vw,22px)] text-white/85 leading-[1.3] tracking-[-0.015em]">
          The frontend engineer you call when the AI chat surface, the realtime
          dashboard, or the installable app has to <span className="text-[var(--color-teal)]">actually ship</span>.
        </p>

        {/* Decorative dot ring */}
        <svg
          className="absolute -right-4 -top-2 w-24 h-24 text-white/[0.07] hidden lg:block"
          viewBox="0 0 96 96"
          fill="none"
          aria-hidden
        >
          <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 6" />
          <circle cx="88" cy="48" r="3" fill="var(--color-blue)" opacity="0.6" />
        </svg>
      </div>

      {/* Sub-role line */}
      <div className={cn("space-y-2", stagger[2])}>
        <p className="font-mono text-[11px] sm:text-[12px] text-white/45 tracking-[0.18em] uppercase flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-white/70">Senior Frontend Engineer</span>
          <span className="opacity-30">/</span>
          <span>React</span>
          <span className="opacity-30">/</span>
          <span>Next.js</span>
          <span className="opacity-30">/</span>
          <span>Electron</span>
        </p>

        <p className="font-sans text-[13px] text-white/50 leading-[1.7] max-w-[580px]">
          4+ years shipping. 500+ projects delivered. <span className="text-white">100% job success</span> on Upwork, 5★ average across
          every review. Remote-first from the Karakoram, building for clients in 12+ timezones.
        </p>
      </div>

      {/* CTAs */}
      <div className={cn("flex flex-wrap items-center gap-2.5 pt-1", stagger[3])}>
        <a
          href={CONTACT.upwork}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-target="action"
          className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-[12px] font-semibold transition-all bg-[var(--color-blue)] text-white hover:bg-[var(--color-blue)]/90 shadow-[0_8px_32px_-8px_rgba(85,120,240,0.55)] hover:shadow-[0_12px_40px_-8px_rgba(85,120,240,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue)]/40"
        >
          Hire me on Upwork
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <a
          href={`https://wa.me/${CONTACT.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-target="action"
          className="group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full text-[12px] font-semibold transition-all border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/40"
        >
          <MessageCircle className="size-4" />
          WhatsApp
        </a>
        <a
          href="#projects"
          data-cursor-target="action"
          className="group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full text-[12px] font-semibold transition-all border border-white/15 text-white/75 hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        >
          See my work
          <ArrowDownRight className="size-4 transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* Value pills row */}
      <div className={cn("flex flex-wrap items-center gap-1.5 pt-1", stagger[4])}>
        {VALUE_PILLS.map((p) => {
          const Icon = p.icon;
          return (
            <span
              key={p.label}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/[0.08] bg-[var(--color-card)]/50 text-[10.5px] text-white/70"
            >
              <Icon size={11} strokeWidth={1.6} className="text-[var(--color-teal)]" />
              {p.label}
            </span>
          );
        })}
      </div>

      {/* Now working on card */}
      <div
        className={cn(
          "relative rounded-xl border border-white/[0.08] bg-[var(--color-card)]/40 backdrop-blur-sm overflow-hidden",
          stagger[5],
        )}
      >
        <div
          aria-hidden
          className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[var(--color-blue)]/10 blur-2xl pointer-events-none"
        />
        <div className="relative px-4 py-3 flex items-center gap-2.5 border-b border-white/[0.06] bg-[var(--color-bg2)]/40">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-blue)] opacity-60 animate-ping" />
            <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[var(--color-blue)]" />
          </span>
          <span className="font-mono text-[10px] text-white/55 tracking-[0.18em] uppercase">
            /now
          </span>
          {week ? (
            <span className="font-mono text-[9px] text-white/30 ml-auto tracking-[0.16em] uppercase hidden sm:inline-flex items-center gap-1">
              <Clock size={9} strokeWidth={1.6} />
              week of {week}
            </span>
          ) : null}
        </div>
        <ul className="relative flex flex-col">
          {NOW_FOCUS.map((f, i) => {
            const Icon = f.icon;
            return (
              <li
                key={f.line}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5",
                  i < NOW_FOCUS.length - 1 && "border-b border-white/[0.04]",
                )}
              >
                <Icon size={14} strokeWidth={1.6} className="text-[var(--color-blue)] flex-shrink-0" />
                <span className="font-mono text-[9px] text-white/40 uppercase tracking-[0.14em] w-16 flex-shrink-0">
                  {f.tag}
                </span>
                <span className="font-sans text-[12px] text-white/75 truncate">{f.line}</span>
                <MoveRight size={12} strokeWidth={1.6} className="text-white/20 flex-shrink-0 ml-auto" />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}