/** Centralised list of nav-target sections. Order is display order in the dock. */
export const NAV_SECTIONS = [
  { id: "hero",         label: "Home" },
  { id: "about",        label: "About" },
  { id: "skills",       label: "Skills" },
  { id: "services",     label: "Services" },
  { id: "projects",     label: "Work" },
  { id: "testimonials", label: "Voices" },
  { id: "contact",      label: "Contact" },
] as const;

export type NavSectionId = (typeof NAV_SECTIONS)[number]["id"];
