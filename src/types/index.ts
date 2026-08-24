// All TypeScript types for the VibeDev portfolio.

export type Stat = { num: string; suffix: string; label: string; sub: string };

/**
 * Skill groups are ordered by seniority — main expertise (TypeScript, Next, React, Node)
 * comes first; markup basics (HTML, CSS) are intentionally last.
 */
export type SkillGroup = "primary" | "frameworks" | "styling" | "backend" | "tooling" | "design" | "motion" | "markup";

export type Skill = {
  name: string;
  /** 1-100 — years of professional use + project breadth, not a self-rating */
  level: number;
  group: SkillGroup;
  /** Optional short note shown on hover */
  note?: string;
  /**
   * Key into `BRAND_ICONS` (or `CUSTOM_ICONS`) — used by the 3D
   * constellation to render the actual brand logo as the node's
   * silhouette instead of an abbreviation. Optional so the data type
   * stays portable for non-constellation consumers.
   */
  slug?: string;
};

export type ProjectCategory =
  | "React"
  | "Next"
  | "Landing"
  | "Dashboard"
  | "PWA"
  | "Electron"
  | "AI"
  | "Mobile";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  tags: string[];
  category: ProjectCategory;
  featured?: boolean;
  year?: number;
  blurb?: string;
  /** Bullet points shown in the case-study panel */
  highlights?: string[];
  /** Optional cover image path under /public */
  cover?: string;
  /** Role in the project */
  role?: string;
  /** Duration (free text) */
  duration?: string;
  /** Headline metrics shown in a stat strip */
  stats?: { label: string; value: string }[];
};

export type ServiceKind =
  | "AI"
  | "WEB"
  | "DASH"
  | "DESIGN"
  | "LAND"
  | "ECOM"
  | "BUG"
  | "PERF"
  | "PWA"
  | "ELECTRON"
  | "COFOUND"
  | "RESCUE"
  | "MIGRATE";

export type Service = {
  kind: ServiceKind;
  title: string;
  description: string;
  featured?: boolean;
  /** short capability points (kept short) */
  points?: string[];
  /** delivery model: typical engagement shape */
  delivery?: string;
  /** typical duration */
  duration?: string;
  /** starting price hint (e.g. "from $1.5k") */
  priceHint?: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role?: string;
  platform: "Upwork" | "Fiverr" | "Direct" | "LinkedIn";
  initials: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  featured?: boolean;
  date?: string;
  /** link to original review if available */
  source?: string;
};

export type ContactInfo = {
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  upwork: string;
  fiverr: string;
  github: string;
  linkedin: string;
  instagram: string;
};

/** About — additional profile bits the user can fill in. */
export type AboutProfile = {
  /** local path to your photo (e.g. /images/me.jpg). Optional — falls back to styled initials. */
  photo?: string;
  altNames?: string[];
  socials: { label: string; href: string }[];
  facts: { k: string; v: string; tone?: "default" | "blue" | "green" | "muted" }[];
};
