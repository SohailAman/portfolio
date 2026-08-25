// All site content lives here. Edit anything — sections render from these arrays.

import type {
  AboutProfile,
  ContactInfo,
  Project,
  Service,
  Skill,
  Stat,
  Testimonial,
} from "@/types";
import { seededRandom } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────
// Hero stats strip
// ─────────────────────────────────────────────────────────────

export const STATS: Stat[] = [
  { num: "500",  suffix: "+",   label: "Projects Delivered", sub: "web · desktop · pwa · ai" },
  { num: "4",    suffix: "+",   label: "Years Building",     sub: "since 2021" },
  { num: "100",  suffix: "%",   label: "Job Success",        sub: "verified · 5/5 ratings" },
  { num: "5",    suffix: "★",   label: "Client Rating",      sub: "consistent top scores" },
  { num: "12+",  suffix: "",    label: "Timezones Served",   sub: "us · eu · middle east" },
];

// ─────────────────────────────────────────────────────────────
// Skills
// Curated to FE / BE / web / mobile / Electron. Each entry has a `slug`
// pointing at the brand logo used by the 3D constellation (see
// `components/three/constellation/brand-icons.ts`). Order: PRIMARY at the
// top, MARKUP at the bottom — same seniority ladder as before.
// ─────────────────────────────────────────────────────────────

export const SKILLS: Skill[] = [
  // ── PRIMARY (top of the stack) ──────────────────────────────
  { name: "TypeScript", level: 95, group: "primary", note: "default on every project",         slug: "typescript" },
  { name: "JavaScript", level: 96, group: "primary", note: "since ES5 days",                   slug: "javascript" },
  { name: "Next.js",    level: 93, group: "primary", note: "App Router · RSC · SSR",            slug: "nextdotjs" },
  { name: "React",      level: 96, group: "primary", note: "hooks, suspense, concurrent",      slug: "react" },
  { name: "Node.js",    level: 84, group: "primary", note: "APIs & tooling",                   slug: "nodedotjs" },

  // ── FRAMEWORKS & STATE ──────────────────────────────────────
  { name: "React Native",     level: 78, group: "frameworks", note: "iOS · Android via Expo",   slug: "reactnative" },
  { name: "Zustand",          level: 86, group: "frameworks",                                slug: "zustand" },
  { name: "TanStack Query",   level: 88, group: "frameworks", note: "data-fetching & cache",   slug: "reactquery" },
  { name: "React Hook Form",  level: 88, group: "frameworks", note: "performant forms",        slug: "reacthookform" },
  { name: "tRPC",             level: 80, group: "frameworks", note: "end-to-end typesafe APIs",slug: "trpc" },

  // ── STYLING & UI ───────────────────────────────────────────
  { name: "Tailwind CSS",     level: 97, group: "styling",   note: "utility-first",            slug: "tailwindcss" },
  { name: "shadcn/ui",        level: 90, group: "styling",   note: "Radix + Tailwind",         slug: "shadcnui" },
  { name: "Material UI",      level: 86, group: "styling",                                  slug: "mui" },
  { name: "Bootstrap / RB",   level: 92, group: "styling",   note: "shipped many RB sites",   slug: "bootstrap" },
  { name: "Framer Motion",    level: 84, group: "styling",   note: "declarative motion",      slug: "framer" },

  // ── BACKEND & DATA ─────────────────────────────────────────
  { name: "GraphQL",    level: 78, group: "backend",  slug: "graphql" },
  { name: "PostgreSQL", level: 78, group: "backend",  slug: "postgresql" },
  { name: "Supabase",   level: 82, group: "backend",  note: "auth + pg + realtime", slug: "supabase" },
  { name: "Firebase",   level: 84, group: "backend",  slug: "firebase" },

  // ── TOOLING ────────────────────────────────────────────────
  { name: "Vite",            level: 90, group: "tooling", note: "instant dev server",     slug: "vite" },
  { name: "Git",             level: 92, group: "tooling",                                slug: "git" },
  { name: "GitHub Actions",  level: 82, group: "tooling", note: "CI/CD pipelines",       slug: "githubactions" },
  { name: "Vercel",          level: 92, group: "tooling", note: "deploy + edge",          slug: "vercel" },
  { name: "Jest",            level: 84, group: "tooling",                                slug: "jest" },
  { name: "Playwright",      level: 78, group: "tooling", note: "E2E browser tests",      slug: "playwright" },
  { name: "Electron",        level: 88, group: "tooling", note: "cross-platform desktop", slug: "electron" },
  { name: "PWA",             level: 92, group: "tooling", note: "installable web apps",   slug: "pwa" },

  // ── MOTION / 3D ────────────────────────────────────────────
  { name: "Three.js",     level: 82, group: "motion", note: "WebGL scenes",          slug: "threedotjs" },
  { name: "R3F",          level: 80, group: "motion", note: "declarative Three.js",  slug: "react" },
  { name: "WebGL / GLSL", level: 72, group: "motion", note: "shaders & pipelines",   slug: "webgl" },
  { name: "GSAP",         level: 84, group: "motion", note: "timeline tweens",       slug: "gsap" },

  // ── DESIGN ─────────────────────────────────────────────────
  { name: "Figma",        level: 86, group: "design", note: "design hand-off",       slug: "figma" },

  // ── MARKUP (basics — last) ─────────────────────────────────
  { name: "HTML5",        level: 98, group: "markup", slug: "html5" },
  { name: "CSS3 / SCSS",  level: 96, group: "markup", slug: "css" },
];

// ─────────────────────────────────────────────────────────────
// Projects — copy/extend this list freely; UI renders whatever is here.
// Adding a new project = adding one entry below.
// ─────────────────────────────────────────────────────────────

export const PROJECTS: Project[] = [
  {
    id: "ameerpetit",
    title: "Ameerpet IT",
    subtitle: "Training institute platform",
    url: "https://ameerpetit.com",
    tags: ["Next.js", "TypeScript", "Tailwind", "Lead-gen"],
    category: "Next",
    featured: true,
    year: 2025,
    role: "Lead frontend",
    duration: "8 weeks",
    blurb: "Marketing site + lead-gen dashboard for a Hyderabad-based IT training brand.",
    highlights: [
      "40+ form-to-CRM flows with validation",
      "Lighthouse perf 96 across pages",
      "Landing + course catalog + admin",
    ],
    stats: [
      { label: "Leads / mo", value: "1.2k" },
      { label: "Lighthouse", value: "96" },
      { label: "Bounce rate", value: "-38%" },
    ],
  },
  {
    id: "madmuscles",
    title: "MadMuscles Fitness",
    subtitle: "Progressive web app · installable",
    url: "https://sohailaman.github.io/MadMuscles.com",
    tags: ["React", "PWA", "TypeScript", "Redux"],
    category: "PWA",
    featured: true,
    year: 2024,
    role: "Solo build",
    duration: "6 weeks",
    blurb: "Installable fitness PWA with offline workouts, push notifications, custom workout builder.",
    highlights: [
      "Offline-first with service worker",
      "Push notifications via Web Push API",
      "Workout builder with auto-progression",
    ],
    stats: [
      { label: "Lighthouse", value: "98" },
      { label: "Install size", value: "62kb" },
      { label: "Offline", value: "100%" },
    ],
  },
  {
    id: "beladed",
    title: "Beladed Dashboard",
    subtitle: "Private client · admin console",
    url: "#",
    tags: ["React", "MUI", "TypeScript", "Charts"],
    category: "Dashboard",
    featured: true,
    year: 2024,
    role: "Frontend lead",
    duration: "10 weeks",
    blurb: "Multi-tenant operations console with real-time analytics, RBAC and complex data tables.",
    highlights: [
      "Multi-tenant RBAC with route guards",
      "Realtime WebSocket order stream",
      "60+ virtualised data tables",
    ],
    stats: [
      { label: "Tables", value: "60+" },
      { label: "Tenants", value: "12" },
      { label: "TTFB p95", value: "180ms" },
    ],
  },
  {
    id: "nebula-ai",
    title: "Nebula AI",
    subtitle: "AI chat workspace",
    url: "#",
    tags: ["Next.js", "AI", "Streaming", "TypeScript"],
    category: "AI",
    featured: true,
    year: 2025,
    role: "Frontend lead",
    duration: "7 weeks",
    blurb: "LLM chat workspace with streaming responses, conversation history, shareable threads.",
    highlights: [
      "Token-streaming UI with abort/cancel",
      "Tool-use trace panel with collapsible nodes",
      "Thread sharing via signed magic links",
    ],
  },
  {
    id: "atlasdash",
    title: "AtlasDash",
    subtitle: "Real-time analytics suite",
    url: "#",
    tags: ["Next.js", "Dashboard", "WebSockets", "Charts"],
    category: "Dashboard",
    year: 2025,
    role: "Solo build",
    duration: "5 weeks",
    blurb: "Live KPI dashboards with WebSocket streams, alerts and exportable reports.",
    highlights: [
      "Custom Recharts wrappers for streaming data",
      "Anomaly alerts with toast + audio cues",
      "CSV / PDF export pipeline",
    ],
  },
  {
    id: "ghostdesktop",
    title: "Ghost Desktop",
    subtitle: "Cross-platform desktop client",
    url: "#",
    tags: ["Electron", "React", "IPC", "Auto-update"],
    category: "Electron",
    year: 2024,
    role: "Solo build",
    duration: "6 weeks",
    blurb: "Electron shell wrapping a React renderer with native menus, tray and auto-updates.",
    highlights: [
      "Context-isolated IPC bridge",
      "Native macOS / Windows menus",
      "Auto-update via electron-updater",
    ],
  },
  {
    id: "fameshop",
    title: "FameShop",
    subtitle: "E-commerce storefront",
    url: "https://fameshop.netlify.app",
    tags: ["React", "Redux", "CSS", "Stripe"],
    category: "React",
    year: 2023,
    role: "Solo build",
    duration: "4 weeks",
    blurb: "Headless commerce frontend with cart, checkout and order tracking flows.",
    highlights: [
      "Stripe checkout integration",
      "Persistent cart with optimistic updates",
      "Order tracking timeline UI",
    ],
  },
  {
    id: "velvstar",
    title: "VelvStar",
    subtitle: "Animated landing page",
    url: "https://sohailaman.github.io/velvStar",
    tags: ["Landing", "HTML", "GSAP"],
    category: "Landing",
    year: 2023,
    role: "Solo build",
    duration: "2 weeks",
    blurb: "Scroll-driven hero with parallax, image sequences and section reveals.",
    highlights: [
      "ScrollTrigger timeline",
      "Image sequence at 24fps",
      "Lazy-loaded section reveals",
    ],
  },
  {
    id: "sponsorportalen",
    title: "SponsorPortalen",
    subtitle: "Sponsorship marketplace",
    url: "https://sohailaman.github.io/SponsorPortalen",
    tags: ["Landing", "Tailwind", "Next.js"],
    category: "Next",
    year: 2024,
    role: "Solo build",
    duration: "3 weeks",
    blurb: "Nordic sponsorship marketplace landing with multi-step onboarding wizard.",
    highlights: [
      "5-step onboarding with progress save",
      "Typeform-style conditional fields",
      "SEO-tuned for Norwegian keywords",
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// Services
// ─────────────────────────────────────────────────────────────

export const SERVICES: Service[] = [
  {
    kind: "AI",
    title: "AI & LLM Frontend",
    description:
      "Production-grade interfaces for AI products — streaming chat, agent traces, retrieval UIs, prompt tooling.",
    featured: true,
    points: ["Streaming UIs", "Tool-use panels", "RAG interfaces", "Multi-modal input"],
    delivery: "Weekly increments",
    duration: "3-6 weeks",
    priceHint: "from $1.5k",
  },
  {
    kind: "WEB",
    title: "Enterprise SaaS Frontends",
    description:
      "Design-system-driven React/Next.js applications that scale across teams, products and geographies.",
    points: ["Design systems", "RBAC", "Multi-tenant", "i18n / a11y"],
    delivery: "Embedded or fixed-scope",
    duration: "4-12 weeks",
    priceHint: "from $4k",
  },
  {
    kind: "DASH",
    title: "Real-time Dashboards",
    description:
      "Operational dashboards with live data, complex data grids, charting and WebSocket-driven updates.",
    points: ["WebSockets / SSE", "TanStack Table", "D3 / Recharts", "Optimistic UI"],
    duration: "3-8 weeks",
    priceHint: "from $3k",
  },
  {
    kind: "DESIGN",
    title: "Design Systems & UI Kits",
    description:
      "Tokenised, themeable component libraries with documentation, Storybook and rollout playbooks.",
    points: ["Tokens & themes", "Storybook", "shadcn / Radix", "Headless + styled"],
    duration: "3-6 weeks",
    priceHint: "from $2.5k",
  },
  {
    kind: "PERF",
    title: "Performance Audits & Migrations",
    description:
      "Lighthouse, Core Web Vitals and bundle-size investigations, then the migration plan to fix them.",
    points: ["Lighthouse", "Bundle audit", "SSR / RSC", "Code-splitting"],
    duration: "1-3 weeks",
    priceHint: "from $900",
  },
  {
    kind: "PWA",
    title: "PWA Architecture",
    description:
      "Installable PWAs with offline support, push notifications, background sync and app-shell patterns.",
    points: ["Service workers", "Offline-first", "Push", "Install prompts"],
    duration: "2-5 weeks",
    priceHint: "from $1.8k",
  },
  {
    kind: "ELECTRON",
    title: "Electron & Desktop",
    description:
      "Cross-platform desktop clients — Electron + React with native menus, tray, auto-update and packaging.",
    points: ["IPC architecture", "Auto-update", "Native UX", "Code signing"],
    duration: "4-10 weeks",
    priceHint: "from $3.5k",
  },
  {
    kind: "RESCUE",
    title: "Codebase Rescue & Refactors",
    description:
      "Take over a fragile Next.js / React codebase and ship a stabilisation, refactor and migration plan.",
    points: ["Tech-debt audit", "Type safety", "Test coverage", "Incremental rewrites"],
    duration: "2-6 weeks",
    priceHint: "from $2k",
  },
  {
    kind: "MIGRATE",
    title: "Migrations & Upgrades",
    description:
      "Migrate CRA → Next, Pages → App Router, JS → TS, or Vue → React with zero-downtime rollout.",
    points: ["CRA → Next", "Pages → RSC", "JS → TS", "Vue → React"],
    duration: "1-4 weeks",
    priceHint: "from $1.2k",
  },
  {
    kind: "COFOUND",
    title: "Technical Co-founding",
    description:
      "Embedded product engineering partner for early-stage teams — architecture, hiring and shipping.",
    points: ["Architecture", "Roadmap", "Hiring loops", "Ship weekly"],
    duration: "Monthly retainer",
    priceHint: "from $6k/mo",
  },
];

// ─────────────────────────────────────────────────────────────
// Testimonials
// ─────────────────────────────────────────────────────────────

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "davud",
    name: "Davud Gurda",
    platform: "Upwork",
    initials: "DG",
    rating: 5,
    featured: true,
    date: "2025",
    source: "https://www.upwork.com/",
    quote:
      "An absolute pleasure to work with Sohail. He developed a website for my business that exceeded my expectations. Professional, knowledgeable, and responsive from start to finish. Would happily hire again.",
  },
  {
    id: "kira",
    name: "Kira Mendoza",
    role: "Head of Product, Northwind Labs",
    platform: "Direct",
    initials: "KM",
    rating: 5,
    featured: true,
    date: "2025",
    quote:
      "Sohail took our half-broken Next.js app, migrated it to the App Router and lifted our Lighthouse score from 41 to 96 in two weeks. Then he shipped a real-time dashboard on top of it. Senior engineer energy.",
  },
  {
    id: "arjun",
    name: "Arjun Patel",
    role: "CTO, Stratosphere AI",
    platform: "Direct",
    initials: "AP",
    rating: 5,
    date: "2025",
    quote:
      "We needed a senior frontend who could build the AI chat surface for our product. Sohail designed and shipped the streaming UI, tool-use traces and history sidebar in under three weeks.",
  },
  {
    id: "nouman",
    name: "Muhammad Nouman",
    platform: "Upwork",
    initials: "MN",
    rating: 5,
    date: "2025",
    quote:
      "Excellent quality work, delivered exactly what I requested. Highly recommended!! A++++ — Sohail understood the brief immediately and shipped fast.",
  },
  {
    id: "josyafr",
    name: "josyafr",
    platform: "Fiverr",
    initials: "JF",
    rating: 5,
    date: "2024",
    quote:
      "Very nice and humble developer, most talented seller I have come across. Will hire again and again.",
  },
  {
    id: "agency",
    name: "web_agencyy",
    platform: "Fiverr",
    initials: "WA",
    rating: 5,
    date: "2024",
    quote:
      "Really professional. I got more than what I expected. Will use his services again on our next project.",
  },
];

// ─────────────────────────────────────────────────────────────
// Marquee ticker
// ─────────────────────────────────────────────────────────────

export const TICKER_ITEMS = [
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "shadcn/ui",
  "Framer Motion",
  "R3F",
  "Three.js",
  "GSAP",
  "Electron",
  "PWA",
  "Node.js",
  "PostgreSQL",
  "tRPC",
  "Supabase",
  "Vite",
  "Vercel",
  "Storybook",
  "Playwright",
  "Figma",
];

// ─────────────────────────────────────────────────────────────
// About profile
// Photo at /public/images/me.jpg — drop your image in and the page picks it up.
// ─────────────────────────────────────────────────────────────

export const ABOUT: AboutProfile = {
  photo: "/images/me.jpg", // optional — falls back to a styled initials avatar
  altNames: ["Sohail Aman", "VibeDev", "Vibe Coder"],
  socials: [
    { label: "View Resume", href: "#" },
    { label: "GitHub",     href: "https://github.com/SohailAman" },
    { label: "LinkedIn",   href: "https://www.linkedin.com/in/sohail-aman-a8ab8622a/" },
    { label: "Instagram",  href: "https://www.instagram.com/i_vibe_coder/" },
  ],
  facts: [
    { k: "Email",    v: "sohailaman121@gmail.com", tone: "blue" },
    { k: "Phone",    v: "+92 3444 321 653" },
    { k: "Status",   v: "Available", tone: "green" },
    { k: "Location", v: "Gilgit Baltistan, Pakistan" },
    { k: "Timezone", v: "PKT · UTC+5", tone: "muted" },
    { k: "Languages", v: "English · Urdu", tone: "muted" },
  ],
};

// ─────────────────────────────────────────────────────────────
// Contact
// ─────────────────────────────────────────────────────────────

export const CONTACT: ContactInfo = {
  email: "sohailaman121@gmail.com",
  phone: "+92 3444 321 653",
  whatsapp: "923444321653",
  location: "Gilgit Baltistan, Pakistan",
  upwork: "https://www.upwork.com/freelancers/~01f8267c7b73f1becb",
  fiverr: "https://www.fiverr.com/sohailaman121",
  github: "https://github.com/SohailAman",
  linkedin: "https://www.linkedin.com/in/sohail-aman-a8ab8622a/",
  instagram: "https://www.instagram.com/i_vibe_coder/",
};

// ─────────────────────────────────────────────────────────────
// Constellation hero — skill-to-skill relationships.
// Real, opinionated connections. Undirected. References must match a
// `name` in SKILLS above (unknowns are silently dropped by the
// constellation builder — see `constellation-types.ts`).
// ─────────────────────────────────────────────────────────────

export const SKILL_CONNECTIONS: ReadonlyArray<readonly [string, string]> = [
  // ── Language family ──────────────────────────────────────
  ["TypeScript", "JavaScript"],

  // ── Primary stack ↔ core tools (the spine) ────────────────
  // TypeScript + JavaScript are the typed + untyped language pair.
  ["TypeScript", "React"],
  ["TypeScript", "Next.js"],
  ["TypeScript", "Node.js"],
  ["TypeScript", "Vite"],
  ["JavaScript", "React"],
  ["JavaScript", "Node.js"],

  // React is the UI layer; it composes with these libraries.
  ["React", "Next.js"],
  ["React", "React Hook Form"],
  ["React", "TanStack Query"],
  ["React", "Zustand"],
  ["React", "Framer Motion"],
  ["React", "shadcn/ui"],
  ["React", "Material UI"],
  ["React", "React Native"],
  ["React", "Three.js"],
  ["React", "PWA"],

  // Next.js is the framework; it deploys to Vercel and talks to
  // the data layer.
  ["Next.js", "Vercel"],
  ["Next.js", "tRPC"],
  ["Next.js", "Tailwind CSS"],
  ["Next.js", "PostgreSQL"],

  // Node.js is the runtime for the backend + tooling.
  ["Node.js", "tRPC"],
  ["Node.js", "Supabase"],
  ["Node.js", "Electron"],
  ["Node.js", "Jest"],
  ["Node.js", "PWA"],

  // ── Tool ↔ tool (the ecosystem) ───────────────────────────
  // The UI triangle: shadcn/ui sits on Tailwind, both sit next
  // to Framer Motion for animation.
  ["shadcn/ui", "Tailwind CSS"],
  ["shadcn/ui", "Framer Motion"],
  ["Tailwind CSS", "Framer Motion"],

  // Data layer.
  ["TanStack Query", "tRPC"],
  ["TanStack Query", "Supabase"],
  ["Supabase", "PostgreSQL"],
  ["tRPC", "PostgreSQL"],

  // 3D + motion.
  ["R3F", "Three.js"],
  ["GSAP", "Framer Motion"],

  // Design hand-off.
  ["Figma", "Tailwind CSS"],
  ["Figma", "shadcn/ui"],

  // Build / deploy chain.
  ["Vite", "React"],
  ["Git", "GitHub Actions"],
  ["GitHub Actions", "Vercel"],

  // Testing.
  ["Playwright", "Jest"],

  // Cross-platform.
  ["React Native", "TypeScript"],
  ["HTML5", "CSS3 / SCSS"],
];

export type ConstellationNode = {
  name: string;
  group: Skill["group"];
  level: number;
  /** Skill slug — used by the constellation to look up the brand icon. */
  slug?: string;
  position: [number, number, number];
};

// Radius bands per skill group. The primary stack sits close to the core;
// markup/design live on the outer shell. With IDLE_RADIUS=8.5 the outer
// band at ~4.0 projects well within the right column, so the cluster
// fits the visible area without the peripheral icons being clipped.
const RADIUS_BANDS: Record<Skill["group"], [number, number]> = {
  primary:    [0.6, 1.2],
  frameworks: [1.6, 2.4],
  styling:    [2.0, 2.8],
  backend:    [2.4, 3.2],
  tooling:    [2.8, 3.4],
  design:     [3.0, 3.6],
  motion:     [3.0, 3.6],
  markup:     [3.4, 4.0],
};

// Band assignment per skill group. The 32 skills are split into three
// concentric rings so the visual hierarchy reads at a glance: the
// primary stack sits in the centre as the hero, the frameworks/styling/
// backend wrap a middle ring, and tooling/design/motion/markup form
// the outer ring. Even theta per band (no random placement) prevents
// the "clustered at centre / far at the edges" the user called out.
const BAND_BY_GROUP: Record<Skill["group"], "inner" | "middle" | "outer"> = {
  primary:    "inner",
  frameworks: "middle",
  styling:    "middle",
  backend:    "middle",
  tooling:    "outer",
  design:     "outer",
  motion:     "outer",
  markup:     "outer",
};

// Per-band configuration. Radius in world units (camera IDLE=9,
// FOCUSED=5.5). `phiMin` / `phiMax` give the band a HEIGHT RANGE in
// radians — the previous build used a single `phi` value per band
// (1.45 / 1.30 / 1.15 rad), which put every node in the band at
// roughly the same latitude. That's what was producing the "rows" the
// user saw. With wide phi ranges each band is a 3D shell of nodes
// scattered across the full vertical extent.
const BAND_CFG = {
  inner:  { rMin: 0.5, rMax: 0.9, phiMin: 0.35, phiMax: Math.PI - 0.35 },
  middle: { rMin: 1.7, rMax: 2.4, phiMin: 0.30, phiMax: Math.PI - 0.30 },
  outer:  { rMin: 2.7, rMax: 3.3, phiMin: 0.25, phiMax: Math.PI - 0.25 },
} as const;

/**
 * Deterministic 3D layout for the constellation — same on SSR + first CSR.
 *
 * Theta is evenly distributed within each band (no more random-theta
 * clusters). Phi is spread across the band's HEIGHT range so the
 * nodes are scattered vertically, not stacked at one latitude. The
 * higher-level skills sit a touch further from the centre within the
 * band (linear in the level), giving a subtle inner→outer gradient.
 */
export function buildConstellationLayout(): ConstellationNode[] {
  const rng = seededRandom(0xc0ffee);
  const buckets: Record<keyof typeof BAND_CFG, Skill[]> = {
    inner:  [],
    middle: [],
    outer:  [],
  };
  for (const s of SKILLS) {
    buckets[BAND_BY_GROUP[s.group]].push(s);
  }

  const out: ConstellationNode[] = [];
  for (const band of ["inner", "middle", "outer"] as const) {
    const skills = buckets[band];
    const cfg = BAND_CFG[band];
    const n = skills.length;
    for (let i = 0; i < n; i++) {
      const s = skills[i]!;
      // Even theta with a small deterministic jitter.
      const thetaBase = (i / n) * Math.PI * 2;
      const thetaJitter = (rng() - 0.5) * 0.16;
      const theta = thetaBase + thetaJitter;
      // Even phi across the band's full vertical range, with the same
      // jitter style. This is what scatters the band in 3D — no
      // single-latitude "rows" anymore.
      const phiBase = cfg.phiMin + (i / n) * (cfg.phiMax - cfg.phiMin);
      const phiJitter = (rng() - 0.5) * 0.20;
      const phi = Math.max(0.15, Math.min(Math.PI - 0.15, phiBase + phiJitter));
      // Subtle radius offset from level (higher → a touch further out
      // within the band).
      const tLevel = (s.level - 70) / 30;
      const r = cfg.rMin + Math.max(0, Math.min(1, tLevel)) * (cfg.rMax - cfg.rMin);
      out.push({
        name: s.name,
        group: s.group,
        level: s.level,
        slug: s.slug,
        position: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta),
        ],
      });
    }
  }
  return out;
}
