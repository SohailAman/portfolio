import * as React from "react";
import { cn } from "@/lib/utils";
import { GradientText } from "./gradient-text";

/**
 * SectionHeader — the "/ 03 — LABEL" + H2 + subtext block used at the top of every section.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: {
  /** "01", "02", etc. */
  index: string;
  /** uppercase mono label after the slash, e.g. "WHO I AM" */
  eyebrow: string;
  /** title — if `highlight` is set, last word(s) of title become gradient */
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const fullTitle = highlight ? title : title;
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start",
        "max-w-[640px]",
        className,
      )}
    >
      <p className="font-mono text-[10px] text-[var(--color-blue)] tracking-[0.18em] uppercase">
        <span className="text-white/30">/</span> {index} — {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display font-medium tracking-[-0.03em] text-white leading-[1.05]",
          "text-[clamp(28px,4vw,40px)]",
        )}
      >
        {highlight ? (
          <>
            {fullTitle}{" "}
            <GradientText as="span">{highlight}</GradientText>
          </>
        ) : (
          title
        )}
      </h2>
      {description && (
        <p className="font-sans text-[13px] text-white/55 leading-[1.7]">{description}</p>
      )}
    </div>
  );
}
