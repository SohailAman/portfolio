import { Mail, Phone, MessageCircle, Briefcase, MapPin, Clock, ArrowUpRight, type LucideIcon } from "lucide-react";
import { CONTACT } from "@/lib/data";
import type { ReactElement } from "react";

type Row = {
  label: string;
  value: string;
  href?: string;
  icon: LucideIcon;
  tone: string;
};

const rows: Row[] = [
  {
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    icon: Mail,
    tone: "text-[var(--color-blue)]",
  },
  {
    label: "Phone",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    icon: Phone,
    tone: "text-white",
  },
  {
    label: "WhatsApp",
    value: "+92 3444 321 653",
    href: `https://wa.me/${CONTACT.whatsapp}`,
    icon: MessageCircle,
    tone: "text-[#25D366]",
  },
  {
    label: "Upwork",
    value: "@SohailAman",
    href: CONTACT.upwork,
    icon: Briefcase,
    tone: "text-[var(--color-green)]",
  },
  {
    label: "Location",
    value: CONTACT.location,
    icon: MapPin,
    tone: "text-white/80",
  },
  {
    label: "Timezone",
    value: "PKT · UTC+5",
    icon: Clock,
    tone: "text-white/60",
  },
];

export function ContactInfoList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {rows.map((r) => {
        const Icon = r.icon;
        const inner = (
          <div className="group flex items-center gap-3 px-4 py-3 rounded-lg border border-white/[0.06] bg-[var(--color-card)]/60 hover:border-white/15 transition-colors">
            <span className={r.tone}>
              <Icon size={14} strokeWidth={1.6} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[9px] text-white/35 uppercase tracking-[0.16em]">
                {r.label}
              </div>
              <div className={`font-sans text-[12px] font-medium truncate ${r.tone}`}>
                {r.value}
              </div>
            </div>
            <ArrowUpRight size={12} strokeWidth={1.6} className="text-white/20 group-hover:text-white/40 transition-colors" />
          </div>
        );
        return r.href ? (
          <a
            key={r.label}
            href={r.href}
            target={r.href.startsWith("http") ? "_blank" : undefined}
            rel={r.href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {inner}
          </a>
        ) : (
          <div key={r.label}>{inner}</div>
        );
      })}
    </div>
  );
}
