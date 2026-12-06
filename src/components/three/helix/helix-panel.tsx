"use client";

import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X, Layers, Code2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SKILLS, PROJECTS } from "@/lib/data";
import type { Skill } from "@/types";
import { NODES, type FocusState } from "./helix-types";
import { getBrandIcon } from "./brand-icons";

type Props = {
  focus: FocusState;
  position: { x: number; y: number } | null;
  onClose: () => void;
  onJumpToSkills: (group: Skill["group"]) => void;
};

export function HelixPanel({ focus, position, onClose, onJumpToSkills }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel || !position) return;

    const viewport = window.visualViewport;
    const left = viewport?.offsetLeft ?? 0;
    const top = viewport?.offsetTop ?? 0;
    const right = left + (viewport?.width ?? document.documentElement.clientWidth);
    const bottom = top + (viewport?.height ?? document.documentElement.clientHeight);
    const gutter = 12;
    const gap = 14;

    panel.style.maxWidth = Math.max(0, right - left - gutter * 2) + "px";
    panel.style.maxHeight = Math.max(0, bottom - top - gutter * 2) + "px";

    const { width, height } = panel.getBoundingClientRect();
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));
    const below = position.y + gap;
    const y = below + height <= bottom - gutter ? below : position.y - gap - height;
    panel.style.left = clamp(position.x - width / 2, left + gutter, right - gutter - width) + "px";
    panel.style.top = clamp(y, top + gutter, bottom - gutter - height) + "px";
  }, [focus, position]);

  if (!focus || !position) return null;
  const node = NODES[focus.index];
  if (!node) return null;
  const skill = SKILLS.find((s) => s.name === node.name);
  if (!skill) return null;
  const color = "var(--color-blue)";
  const icon = node.slug ? getBrandIcon(node.slug) : null;

  // Best-effort match: projects whose tags include the skill name.
  const related = PROJECTS.filter((p) => p.tags.includes(skill.name)).slice(0, 3);

  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-label={`${skill.name} details`}
      data-helix-panel
      className="fixed z-50 w-[280px] overflow-y-auto overscroll-contain rounded-xl pointer-events-auto"
    >
      <Card className="glass-strong p-3.5 flex flex-col gap-3 w-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                aria-hidden
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: color, boxShadow: `0 0 6px ${color}` }}
              />
              <span
                className="font-mono text-xs tracking-[0.18em] uppercase"
                style={{ color }}
              >
                {skill.group}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {icon && (
                <svg
                  viewBox="0 0 24 24"
                  width={18}
                  height={18}
                  fill={color}
                  aria-hidden
                  style={{ flexShrink: 0 }}
                >
                  <path d={icon.d} />
                </svg>
              )}
              <h3 className="font-display font-medium text-foreground text-[17px] leading-tight">
                {skill.name}
              </h3>
            </div>
            <p className="font-mono text-xs text-muted-foreground mt-1">
              level {skill.level}/100 · {skill.note ?? "core tool"}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close panel"
            onClick={onClose}
            className="w-7 h-7 grid place-items-center rounded-full text-muted-foreground hover:text-foreground hover:bg-foreground/6 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Level meter */}
        <div>
          <div className="h-1 rounded-full bg-foreground/6 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${skill.level}%`,
                background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
                boxShadow: `0 0 8px color-mix(in srgb, ${color} 40%, transparent)`,
              }}
            />
          </div>
        </div>

        {/* Projects using this skill */}
        {related.length > 0 && (
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1.5 flex items-center gap-1.5">
              <Layers size={10} />
              Projects using {skill.name}
            </p>
            <ul className="flex flex-col gap-1.5">
              {related.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url !== "#" ? p.url : "#projects"}
                    target={p.url !== "#" ? "_blank" : undefined}
                    rel={p.url !== "#" ? "noopener noreferrer" : undefined}
                    className="group block p-2 rounded-lg border border-foreground/6 bg-foreground/[0.02] hover:border-foreground/[0.16] hover:bg-foreground/4 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-xs font-medium text-foreground truncate">
                        {p.title}
                      </span>
                      {p.url !== "#" ? (
                        <ArrowUpRight size={12} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                      ) : null}
                    </div>
                    <p className="font-sans text-xs text-muted-foreground truncate mt-0.5">
                      {p.subtitle}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="pt-2 border-t border-foreground/6 flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onJumpToSkills(skill.group)}
            className="flex-1 h-8 rounded-full border-foreground/15 text-foreground hover:text-foreground hover:border-foreground/30"
          >
            <Code2 size={12} className="mr-1.5" />
            View in Skills
          </Button>
          <Badge
            variant="secondary"
            className="bg-foreground/4 text-muted-foreground border border-foreground/8 font-mono text-xs tracking-[0.14em] uppercase"
          >
            /now
          </Badge>
        </div>
      </Card>
    </div>,
    document.body,
  );
}
