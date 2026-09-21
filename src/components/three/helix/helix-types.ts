import type { Skill } from "@/types";
import {
  buildHelixLayout,
  SKILL_RUNGS,
  type HelixNode,
} from "@/lib/data";
import { getBrandIcon } from "./brand-icons";

/**
 * Group color per skill. Used as the focused/hovered accent when a node has
 * no brand-specific color (defensive fallback). Desaturated so it doesn't
 * punch through the glass panel.
 */
export const HELIX_GROUP_COLOR: Record<Skill["group"], string> = {
  primary:    "#6B82E8",
  frameworks: "#9675D6",
  styling:    "#3FB0B8",
  backend:    "#45B872",
  tooling:    "#B89566",
  design:     "#E07A9F",
  motion:     "#E0BC72",
  markup:     "#9CA3AF",
};

/** Edge between two node indices — one DNA rung. */
export type HelixEdge = { a: number; b: number };

/** Build the node list once at module load (pure, deterministic). */
export const NODES: ReadonlyArray<HelixNode> = buildHelixLayout();

/** Build a name → index lookup once. */
export const NAME_TO_INDEX: ReadonlyMap<string, number> = new Map(
  NODES.map((n, i) => [n.name, i]),
);

/**
 * Edges are the DNA rungs. Each rung `(i, i + STRAND_SIZE)` connects the
 * two strands at the same height. Direct 1:1 mapping, no name lookups.
 */
export const EDGES: ReadonlyArray<HelixEdge> = SKILL_RUNGS.map(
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
export function brandColorFor(node: HelixNode): string {
  const slug = node.slug;
  if (slug) {
    const icon = getBrandIcon(slug);
    if (icon) return icon.color;
  }
  return HELIX_GROUP_COLOR[node.group];
}
