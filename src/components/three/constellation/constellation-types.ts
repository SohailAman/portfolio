import type { Skill } from "@/types";
import {
  buildConstellationLayout,
  SKILL_CONNECTIONS,
  type ConstellationNode,
} from "@/lib/data";

/** Group color per skill, mirrors the continent palette. */
export const CONSTELLATION_GROUP_COLOR: Record<Skill["group"], string> = {
  primary:    "#5578F0",
  frameworks: "#8B5CF6",
  styling:    "#22C4CF",
  backend:    "#22C55E",
  tooling:    "#C48C3A",
  design:     "#F06292",
  motion:     "#FFD166",
  markup:     "#9CA3AF",
};

/** Edge between two node indices. */
export type ConstellationEdge = { a: number; b: number };

/** Build the node list once at module load (pure, deterministic). */
export const NODES: ReadonlyArray<ConstellationNode> = buildConstellationLayout();

/** Build a name → index lookup once. */
export const NAME_TO_INDEX: ReadonlyMap<string, number> = new Map(
  NODES.map((n, i) => [n.name, i]),
);

/**
 * Build edges from name-pairs to index-pairs. Unknown names are silently
 * dropped — the brief for Task 1 explicitly allowed this (e.g. "Service
 * Worker", "Prisma", "Redis", "Docker", "Expo", "Storybook" don't exist
 * in SKILLS).
 */
export const EDGES: ReadonlyArray<ConstellationEdge> = (() => {
  const out: ConstellationEdge[] = [];
  for (const [from, to] of SKILL_CONNECTIONS) {
    const a = NAME_TO_INDEX.get(from);
    const b = NAME_TO_INDEX.get(to);
    if (a !== undefined && b !== undefined) out.push({ a, b });
  }
  return out;
})();

/** Visual size derived from skill level. */
export function sizeForLevel(level: number): number {
  return 0.04 + (level / 100) * 0.12;
}

/** Focused-node state, or null. */
export type FocusState = { index: number } | null;
