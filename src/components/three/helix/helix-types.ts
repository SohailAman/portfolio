import { getBrandIcon } from "./brand-icons";
import type { Skill } from "@/types";
import {
  buildHelixLayout,
  type HelixNode,
} from "@/lib/data";

/**
 * Group color per skill. Used as the focused/hovered accent when a node has
 * no brand-specific color (defensive fallback). Desaturated so it doesn't
 * punch through the glass panel.
 */
export const HELIX_GROUP_COLOR: Record<Skill["group"], string> = {
  primary:    "#ff8588",
  frameworks: "#9bd7c7",
  styling:    "#9bd7c7",
  backend:    "#9bd7c7",
  tooling:    "#9bd7c7",
  design:     "#9bd7c7",
  motion:     "#9bd7c7",
  markup:     "#9bd7c7",
};

/** Edge between two node indices — one DNA rung. */
export type HelixEdge = { a: number; b: number };

/** Build the node list once at module load (pure, deterministic). */
export const NODES: ReadonlyArray<HelixNode> = buildHelixLayout(false);
export const COMPACT_NODES: ReadonlyArray<HelixNode> = buildHelixLayout();

/** Build a name → index lookup once. */
export const NAME_TO_INDEX: ReadonlyMap<string, number> = new Map(
  NODES.map((n, i) => [n.name, i]),
);

/**
 * Edges are the DNA rungs. Each rung `(i, i + STRAND_SIZE)` connects the
 * two strands at the same height. Direct 1:1 mapping, no name lookups.
 */
export function edgesFor(nodes: ReadonlyArray<HelixNode>): HelixEdge[] {
  const strandSize = nodes.length / 2;
  return Array.from({ length: strandSize }, (_, a) => ({ a, b: a + strandSize }));
}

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
  return (node.slug && getBrandIcon(node.slug)?.color) || HELIX_GROUP_COLOR[node.group];
}
