"use client";

/** SectionDock — floating glass dock at the bottom of the viewport. */
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { NAV_SECTIONS, type NavSectionId } from "./sections";

export function SectionDock() {
  const [active, setActive] = useState<NavSectionId>("hero");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const els = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id as NavSectionId);
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-30% 0px -30% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
      <div
        className={cn(
          "flex items-center gap-1 p-1.5 rounded-full",
          "border border-white/[0.08] bg-[var(--color-card)]/80 backdrop-blur-md",
          "shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)] pointer-events-auto",
        )}
      >
        {NAV_SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={active === s.id ? "page" : undefined}
            className={cn(
              "relative px-3.5 py-1.5 rounded-full text-[11px] font-medium transition-colors",
              "text-white/45 hover:text-white",
              active === s.id && "text-white",
            )}
          >
            {s.label}
            <span
              className={cn(
                "absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1 h-1 rounded-full bg-[var(--color-blue)]",
                "shadow-[0_0_8px_var(--color-blue)]",
                "transition-transform",
                active === s.id ? "scale-100" : "scale-0",
              )}
            />
          </a>
        ))}
      </div>
    </nav>
  );
}
