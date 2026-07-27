"use client";

import { useState } from "react";
import { Container } from "@/components/common/container";
import { SectionFrame } from "@/components/common/section-frame";
import { SectionHeader } from "@/components/common/section-header";
import { SERVICES } from "@/lib/data";
import { ServiceCard } from "./service-card";
import { ServiceFeatured } from "./service-featured";

export function Services() {
  const featured = SERVICES.find((s) => s.featured) ?? SERVICES[0];
  const rest = SERVICES.filter((s) => s !== featured);

  // the small card the user clicked last — its details are surfaced
  const [open, setOpen] = useState<string | null>(null);
  const openService = rest.find((s) => s.title === open);

  return (
    <SectionFrame id="services" label="Services" surface="default">
      <Container className="flex flex-col gap-8">
        <SectionHeader
          index="03"
          eyebrow="WHAT I BUILD"
          title="Services &"
          highlight="expertise"
          description="Senior-level offerings, not commodity services. Engagements are typically 2-12 weeks with a tight loop: brief → architecture → ship in 5-7 day increments. Click any card to expand."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:row-span-2">
            <ServiceFeatured service={featured} />
          </div>

          {/* 2-col grid of the rest */}
          {rest.map((s) => (
            <ServiceCard
              key={s.title}
              service={s}
              active={open === s.title}
              onClick={() => setOpen((cur) => (cur === s.title ? null : s.title))}
            />
          ))}
        </div>

        {/* Expanded detail panel — slides in when a small card is selected */}
        {openService && (
          <div className="relative rounded-2xl border border-[var(--color-blue)]/25 bg-gradient-to-br from-[var(--color-blue)]/[0.06] via-[var(--color-card)] to-[var(--color-violet)]/[0.04] p-6 lg:p-7 animate-fade-up">
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[var(--color-blue)]/15 blur-3xl pointer-events-none" />
            <div className="relative flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="font-mono text-[10px] text-[var(--color-blue)] tracking-[0.18em] uppercase">
                  / {openService.kind}
                </p>
                <h3 className="font-display font-medium text-white text-[24px] leading-tight mt-1">
                  {openService.title}
                </h3>
                <p className="font-sans text-[13px] text-white/65 leading-[1.7] mt-3 max-w-[640px]">
                  {openService.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="font-mono text-[10px] text-white/50 hover:text-white tracking-[0.14em] uppercase border border-white/10 rounded-full px-3 py-1.5 transition-colors"
              >
                close ✕
              </button>
            </div>

            {openService.points && openService.points.length > 0 && (
              <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                {openService.points.map((p) => (
                  <div
                    key={p}
                    className="px-3 py-2 rounded-lg border border-white/[0.08] bg-[var(--color-bg2)]/40 font-mono text-[10px] text-white/65"
                  >
                    <span className="text-[var(--color-blue)]">›</span> {p}
                  </div>
                ))}
              </div>
            )}

            <div className="relative flex flex-wrap items-center gap-4 mt-5 pt-4 border-t border-white/[0.06]">
              {openService.delivery && (
                <div>
                  <span className="font-mono text-[9px] text-white/35 tracking-[0.18em] uppercase">Delivery</span>
                  <span className="ml-2 text-white/70 text-[11px]">{openService.delivery}</span>
                </div>
              )}
              {openService.duration && (
                <div>
                  <span className="font-mono text-[9px] text-white/35 tracking-[0.18em] uppercase">Duration</span>
                  <span className="ml-2 text-white/70 text-[11px]">{openService.duration}</span>
                </div>
              )}
              {openService.priceHint && (
                <div>
                  <span className="font-mono text-[9px] text-white/35 tracking-[0.18em] uppercase">Starts</span>
                  <span className="ml-2 text-[var(--color-blue)] text-[11px] font-semibold">{openService.priceHint}</span>
                </div>
              )}
              <a
                href="#contact"
                className="ml-auto inline-flex items-center gap-2 h-9 px-4 rounded-full text-[11px] font-semibold bg-[var(--color-blue)] text-white hover:opacity-90 transition-opacity"
              >
                Discuss this <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        )}
      </Container>
    </SectionFrame>
  );
}
