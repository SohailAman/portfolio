import type { Skill } from "@/types";
import {
  buildConstellationLayout,
  SKILL_RUNGS,
  type ConstellationNode,
} from "@/lib/data";
import { getBrandIcon } from "./brand-icons";

/**
 * Group color per skill. Used as the focused/hovered accent when a node has
 * no brand-specific color (defensive fallback). Desaturated so it doesn't
 * punch through the glass panel.
 */
export const CONSTELLATION_GROUP_COLOR: Record<Skill["group"], string> = {
  primary:    "#6B82E8",
  frameworks: "#9675D6",
  styling:    "#3FB0B8",
  backend:    "#45B872",
  tooling:    "#B89566",
  design:     "#E07A9F",
  motion:     "#E0BC72",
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
 * Build edges from the DNA rungs. Each rung is `(i, i + STRAND_SIZE)`,
 * so this is a direct 1:1 mapping — no name lookups needed.
 *
 * Replaces the previous curated 43-edge `SKILL_CONNECTIONS` list, which
 * was kept as a scatter-overlay and made the structure unreadable. The
 * curated list is still in `data.ts` for future use; the scene now
 * shows only the 17 DNA rungs.
 */
export const EDGES: ReadonlyArray<ConstellationEdge> = SKILL_RUNGS.map(
  ([a, b]) => ({ a, b }),
);

/** Visual size derived from skill level. */
export function sizeForLevel(level: number): number {
  return 0.04 + (level / 100) * 0.12;
}

/** Focused-node state, or null. */
export type FocusState = { index: number } | null;

/**
 * Per-node brand color used to tint the card on hover/focus. Falls back to
 * the group color when the skill has no brand-specific hex.
 */
export function brandColorFor(node: ConstellationNode): string {
  const slug = node.slug;
  if (slug) {
    const icon = getBrandIcon(slug);
    if (icon) return icon.color;
  }
  return CONSTELLATION_GROUP_COLOR[node.group];
}

