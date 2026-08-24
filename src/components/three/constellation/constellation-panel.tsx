"use client";

import { ArrowUpRight, X, Layers, Code2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SKILLS, PROJECTS } from "@/lib/data";
import type { Skill } from "@/types";
import { brandColorFor, NODES, type FocusState } from "./constellation-types";
import { getBrandIcon } from "./brand-icons";

type Props = {
  focus: FocusState;
  /** Click point in scene-wrapper coords (px from the wrapper's top-left).
   *  When null the panel is not rendered. */
  position: { x: number; y: number } | null;
  /** If true, anchor the panel BELOW the click (top of panel ≈ click y + 18px).
   *  If false, anchor ABOVE (bottom of panel ≈ click y - 18px). The scene
   *  picks this based on the click's viewport Y so the panel rarely runs
   *  off the top of the screen. */
  placeBelow?: boolean;
  onClose: () => void;
  onJumpToSkills: (group: Skill["group"]) => void;
};

export function ConstellationPanel({ focus, position, placeBelow, onClose, onJumpToSkills }: Props) {
  if (!focus) return null;
  const node = NODES[focus.index];
  if (!node) return null;
  const skill = SKILLS.find((s) => s.name === node.name);
  if (!skill) return null;
  const color = brandColorFor(node);
  const icon = node.slug ? getBrandIcon(node.slug) : null;

  // Best-effort match: projects whose tags include the skill name.
  const related = PROJECTS.filter((p) => p.tags.includes(skill.name)).slice(0, 3);

  return (
    <div
      role="dialog"
      aria-label={`${skill.name} details`}
      data-constellation-panel
      className="absolute z-10 pointer-events-auto"
      style={{
        left: position ? `${position.x}px` : "50%",
        top: position ? `${position.y}px` : "50%",
        // Anchor: click point is either the panel's BOTTOM (above) or
        // the panel's TOP (below) with an 18px gap. When `position` is
        // null, center the panel.
        transform: position
          ? placeBelow
            ? "translate(-50%, 18px)"
            : "translate(-50%, calc(-100% - 18px))"
          : "translate(-50%, -50%)",
      }}
    >
      <Card className="glass-strong p-5 flex flex-col gap-4 w-[min(320px,calc(100vw-48px))] constellation-panel-enter">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                aria-hidden
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: color, boxShadow: `0 0 6px ${color}` }}
              />
              <span
                className="font-mono text-[9px] tracking-[0.18em] uppercase"
                style={{ color }}
              >
                {skill.group}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              {icon && (
                <svg
                  viewBox="0 0 24 24"
                  width={22}
                  height={22}
                  fill={color}
                  aria-hidden
                  style={{ flexShrink: 0 }}
                >
                  <path d={icon.d} />
                </svg>
              )}
              <h3 className="font-display font-medium text-white text-[22px] leading-tight">
                {skill.name}
              </h3>
            </div>
            <p className="font-mono text-[10px] text-white/40 mt-1">
              level {skill.level}/100 · {skill.note ?? "core tool"}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close panel"
            onClick={onClose}
            className="w-8 h-8 grid place-items-center rounded-full text-white/40 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Level meter */}
        <div>
          <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${skill.level}%`,
                background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
                boxShadow: `0 0 8px ${color}66`,
              }}
            />
          </div>
        </div>

        {/* Projects using this skill */}
        {related.length > 0 && (
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40 mb-2 flex items-center gap-1.5">
              <Layers size={10} />
              Projects using {skill.name}
            </p>
            <ul className="flex flex-col gap-2">
              {related.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url !== "#" ? p.url : "#projects"}
                    target={p.url !== "#" ? "_blank" : undefined}
                    rel={p.url !== "#" ? "noopener noreferrer" : undefined}
                    className="group block p-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.16] hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-[12px] font-medium text-white truncate">
                        {p.title}
                      </span>
                      {p.url !== "#" ? (
                        <ArrowUpRight size={12} className="text-white/40 group-hover:text-white/80 transition-colors" />
                      ) : null}
                    </div>
                    <p className="font-sans text-[10px] text-white/45 truncate mt-0.5">
                      {p.subtitle}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="pt-2 border-t border-white/[0.06] flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onJumpToSkills(skill.group)}
            className="flex-1 h-9 rounded-full border-white/15 text-white/85 hover:text-white hover:border-white/30"
          >
            <Code2 size={12} className="mr-1.5" />
            View in Skills
          </Button>
          <Badge
            variant="secondary"
            className="bg-white/[0.04] text-white/55 border border-white/[0.08] font-mono text-[9px] tracking-[0.14em] uppercase"
          >
            /now
          </Badge>
        </div>
      </Card>
    </div>
  );
}
