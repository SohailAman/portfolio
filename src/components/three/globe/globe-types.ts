// Shared constants + types for the interactive globe.
//
// "States" on the globe = the main frameworks, libraries and tools.
// "Continents" group them: Languages / Frontend / Backend / Mobile / Styling /
// Tooling / Data.  Moon = the basics.  Satellites = "extras".

export type GlobeContinent =
  | "languages"   // TypeScript, JavaScript, Node.js, GraphQL
  | "frontend"    // React, Next.js, Vue, Svelte, Angular, Redux, Zustand, …
  | "backend"     // REST, tRPC, PostgreSQL, MongoDB, Supabase, Firebase
  | "mobile"      // React Native, Flutter, PWA, Electron
  | "styling"     // Tailwind, shadcn, MUI, Framer, SCSS
  | "tooling"     // Vite, Webpack, Git, Vercel, Jest, Playwright, Figma
  | "motion"      // GSAP, Lottie, Three.js, R3F, WebGL
  | "markup";     // HTML5, CSS3, SVG

export type GlobeSkill = {
  name: string;
  /** lat in degrees, -90..90 */
  lat: number;
  /** lon in degrees, -180..180 */
  lon: number;
  /** which "continent" this skill belongs to */
  continent: GlobeContinent;
  /** size of the marker — bigger capitals for the tools I lead with */
  size: "capital" | "major" | "minor";
};

export const CONTINENT_STYLE: Record<GlobeContinent, { color: string; label: string }> = {
  languages: { color: "#5578F0", label: "Languages & Runtimes" },
  frontend:  { color: "#22C4CF", label: "Frontend Frameworks" },
  backend:   { color: "#22C55E", label: "Backend & Data" },
  mobile:     { color: "#F06292", label: "Mobile & Desktop" },
  styling:    { color: "#FFD166", label: "Styling & UI" },
  tooling:    { color: "#C48C3A", label: "Tooling & Design" },
  motion:     { color: "#8B5CF6", label: "Motion & 3D" },
  markup:     { color: "#9CA3AF", label: "Markup" },
};

const SIZE_SCALE: Record<GlobeSkill["size"], number> = {
  capital: 0.090,
  major:   0.060,
  minor:   0.038,
};

export const GLOBE_LABELS: GlobeSkill[] = [
  // ── LANGUAGES & RUNTIMES (continent 1, Americas / west) ──────────
  { name: "TypeScript", lat:  42, lon:  -60, continent: "languages", size: "capital" },
  { name: "JavaScript", lat:  30, lon:  -55, continent: "languages", size: "major" },
  { name: "Node.js",    lat:  52, lon:  -50, continent: "languages", size: "major" },
  { name: "GraphQL",    lat:  20, lon:  -68, continent: "languages", size: "minor" },
  { name: "WebSocket",  lat:  62, lon:  -68, continent: "languages", size: "minor" },

  // ── FRONTEND FRAMEWORKS (continent 2, Europe / mid) ───────────────
  { name: "React",      lat:  10, lon:   18, continent: "frontend",  size: "capital" },
  { name: "Next.js",    lat:  -8, lon:   22, continent: "frontend",  size: "capital" },
  { name: "Redux",      lat:  20, lon:   10, continent: "frontend",  size: "major" },
  { name: "Zustand",    lat:  -3, lon:   30, continent: "frontend",  size: "minor" },
  { name: "TanStack",   lat: -16, lon:   12, continent: "frontend",  size: "minor" },
  { name: "React Hook", lat:   6, lon:   32, continent: "frontend",  size: "minor" },
  { name: "Vue",        lat:  18, lon:   35, continent: "frontend",  size: "major" },
  { name: "Svelte",     lat:  -6, lon:   40, continent: "frontend",  size: "minor" },
  { name: "Angular",    lat:  24, lon:   42, continent: "frontend",  size: "minor" },
  { name: "Astro",      lat:  -2, lon:   50, continent: "frontend",  size: "minor" },
  { name: "Remix",      lat: -22, lon:   25, continent: "frontend",  size: "minor" },

  // ── BACKEND & DATA (continent 3, Asia / east) ─────────────────────
  { name: "PostgreSQL", lat: -18, lon:  115, continent: "backend",   size: "major" },
  { name: "MongoDB",    lat: -32, lon:  135, continent: "backend",   size: "major" },
  { name: "Supabase",   lat:  -8, lon:  125, continent: "backend",   size: "minor" },
  { name: "Firebase",   lat:  -4, lon:  140, continent: "backend",   size: "minor" },
  { name: "tRPC",       lat: -22, lon:  108, continent: "backend",   size: "minor" },
  { name: "REST APIs",  lat: -28, lon:  122, continent: "backend",   size: "minor" },
  { name: "Redis",      lat: -36, lon:  150, continent: "backend",   size: "minor" },
  { name: "Prisma",     lat: -10, lon:  100, continent: "backend",   size: "minor" },

  // ── MOBILE & DESKTOP (continent 4, south Atlantic) ───────────────
  { name: "PWA",        lat: -50, lon:  -10, continent: "mobile",    size: "major" },
  { name: "Electron",   lat: -60, lon:  -28, continent: "mobile",    size: "capital" },
  { name: "React Nat.", lat: -42, lon:    0, continent: "mobile",    size: "major" },
  { name: "Flutter",    lat: -55, lon:  -45, continent: "mobile",    size: "minor" },
  { name: "Expo",       lat: -38, lon:  -20, continent: "mobile",    size: "minor" },
  { name: "Tauri",      lat: -65, lon:  -55, continent: "mobile",    size: "minor" },

  // ── STYLING & UI (continent 5, Africa) ───────────────────────────
  { name: "Tailwind",   lat:  10, lon:  -20, continent: "styling",   size: "capital" },
  { name: "shadcn/ui",  lat:  -5, lon:  -12, continent: "styling",   size: "major" },
  { name: "CSS3",       lat:  25, lon:  -10, continent: "styling",   size: "major" },
  { name: "MUI",        lat:  18, lon:  -28, continent: "styling",   size: "minor" },
  { name: "Framer",     lat:  -8, lon:    5, continent: "styling",   size: "minor" },
  { name: "SCSS",       lat:  -2, lon:  -22, continent: "styling",   size: "minor" },
  { name: "Bootstrap",  lat:  32, lon:  -25, continent: "styling",   size: "minor" },

  // ── TOOLING (continent 6, north Asia) ─────────────────────────────
  { name: "Git",        lat:  60, lon:   90, continent: "tooling",   size: "major" },
  { name: "Vite",       lat:  52, lon:   75, continent: "tooling",   size: "major" },
  { name: "Webpack",    lat:  68, lon:  100, continent: "tooling",   size: "minor" },
  { name: "Vercel",     lat:  55, lon:  115, continent: "tooling",   size: "major" },
  { name: "Netlify",    lat:  72, lon:   80, continent: "tooling",   size: "minor" },
  { name: "Figma",      lat:  50, lon:  130, continent: "tooling",   size: "major" },
  { name: "Jest",       lat:  64, lon:  140, continent: "tooling",   size: "minor" },
  { name: "Playwright", lat:  45, lon:  148, continent: "tooling",   size: "minor" },
  { name: "Docker",     lat:  75, lon:  120, continent: "tooling",   size: "minor" },

  // ── MOTION & 3D (continent 7, Pacific) ────────────────────────────
  { name: "Three.js",   lat:  15, lon:  160, continent: "motion",    size: "major" },
  { name: "R3F",        lat:  30, lon:  170, continent: "motion",    size: "major" },
  { name: "GSAP",       lat:   2, lon:  170, continent: "motion",    size: "minor" },
  { name: "Lottie",     lat:  -8, lon:  165, continent: "motion",    size: "minor" },
  { name: "WebGL",      lat:  25, lon:  155, continent: "motion",    size: "minor" },

  // ── MARKUP (basics — spread) ───────────────────────────────────────
  { name: "HTML5",      lat: -75, lon:   45, continent: "markup",    size: "major" },
  { name: "SVG",        lat: -78, lon:  -30, continent: "markup",    size: "minor" },
];

export const GLOBE_RADIUS = 1.55;
export const LABEL_RADIUS = 2.0;
export const PIN_HEIGHT = 0.18;
export const PLANET_LIGHT_DIR: [number, number, number] = [0.6, 0.4, 0.8];

export function sizeFor(s: GlobeSkill) {
  return SIZE_SCALE[s.size];
}
