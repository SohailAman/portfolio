import type { Skill } from "@/types";
import {
  buildConstellationLayout,
  SKILL_CONNECTIONS,
  type ConstellationNode,
} from "@/lib/data";

/**
 * Group color per skill. These only show as the focused/hovered accent on a
 * node — at rest every node is white. Values are slightly desaturated from
 * the design spec's pure palette so they don't punch through the glass panel.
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

/**
 * Per-skill short text label used as the "logo" for each node.
 * Max 4 characters; targeted at glanceable recognition, not full wordmarks.
 * Keys must match `Skill.name` from `@/lib/data` exactly.
 */
const SKILL_ABBREVIATIONS: Record<string, string> = {
  "TypeScript":       "TS",
  "JavaScript":       "JS",
  "Next.js":          "Next",
  "React":            "R",
  "Node.js":          "Node",
  "Redux Toolkit":    "RTK",
  "Zustand":          "Zus",
  "TanStack Query":   "TQ",
  "React Hook Form":  "RHF",
  "React Router":     "RR",
  "Express":          "Xpr",
  "tRPC":             "tRPC",
  "Tailwind CSS":     "TW",
  "shadcn/ui":        "sh",
  "Material UI":      "MUI",
  "Bootstrap / RB":   "Bs",
  "Framer Motion":    "FM",
  "REST APIs":        "API",
  "GraphQL":          "GQL",
  "PostgreSQL":       "PG",
  "MongoDB":          "Mon",
  "Supabase":         "Sup",
  "Firebase":         "FB",
  "Vite":             "Vite",
  "Turbopack":        "Tb",
  "Webpack":          "Wp",
  "Git":              "Git",
  "GitHub Actions":   "GH",
  "Vercel":           "Vc",
  "Netlify":          "Nf",
  "Jest":             "Jst",
  "Playwright":       "PW",
  "PWA":              "PWA",
  "Electron":         "Ele",
  "React Native":     "RN",
  "Figma":            "Fig",
  "Adobe XD":         "XD",
  "Photoshop":        "Ps",
  "GSAP":             "GSAP",
  "Lottie":           "Lt",
  "Three.js":         "3js",
  "R3F":              "R3F",
  "WebGL / GLSL":     "GLSL",
  "HTML5":            "HTML",
  "CSS3 / SCSS":      "CSS",
  "SVG":              "SVG",
};

/** Returns the short text label for a skill name. Falls back to the first
 *  three characters uppercased if no abbreviation is defined — defensive
 *  guard for any future skills added without updating the map. */
export function abbreviate(name: string): string {
  return SKILL_ABBREVIATIONS[name] ?? name.slice(0, 3).toUpperCase();
}
