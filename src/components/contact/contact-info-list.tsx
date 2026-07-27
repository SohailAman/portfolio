import { CONTACT } from "@/lib/data";
import type { ReactElement } from "react";

type Row = { label: string; value: string; href?: string; icon: ReactElement; tone?: string };

const rows: Row[] = [
  {
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
    tone: "text-[var(--color-blue)]",
  },
  {
    label: "Phone",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
      </svg>
    ),
    tone: "text-white",
  },
  {
    label: "WhatsApp",
    value: "+92 3444 321 653",
    href: `https://wa.me/${CONTACT.whatsapp}`,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-7.6-4.7L3 21l1.7-1.9A8.38 8.38 0 0 0 12.5 3a8.5 8.5 0 0 1 8.5 8.5z" />
      </svg>
    ),
    tone: "text-[#25D366]",
  },
  {
    label: "Upwork",
    value: "@SohailAman",
    href: CONTACT.upwork,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M14 7c-2 0-3 1-3 3v4a3 3 0 0 1-3 3" />
      </svg>
    ),
    tone: "text-[var(--color-green)]",
  },
  {
    label: "Location",
    value: CONTACT.location,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    tone: "text-white/80",
  },
  {
    label: "Timezone",
    value: "PKT · UTC+5",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    tone: "text-white/60",
  },
];

export function ContactInfoList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {rows.map((r) => {
        const inner = (
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-white/[0.06] bg-[var(--color-card)]/60 hover:border-white/15 transition-colors">
            <span className={r.tone}>{r.icon}</span>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[9px] text-white/35 uppercase tracking-[0.16em]">
                {r.label}
              </div>
              <div className={`font-sans text-[12px] font-medium truncate ${r.tone}`}>
                {r.value}
              </div>
            </div>
            <span className="font-mono text-[10px] text-white/20">↗</span>
          </div>
        );
        return r.href ? (
          <a key={r.label} href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel={r.href.startsWith("http") ? "noopener noreferrer" : undefined}>
            {inner}
          </a>
        ) : (
          <div key={r.label}>{inner}</div>
        );
      })}
    </div>
  );
}
