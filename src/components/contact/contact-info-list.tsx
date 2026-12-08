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
    tone: "text-blue",
  },
  {
    label: "Phone",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    icon: Phone,
    tone: "text-foreground",
  },
  {
    label: "WhatsApp",
    value: "+92 3444 321 653",
    href: `https://wa.me/${CONTACT.whatsapp}`,
    icon: MessageCircle,
    tone: "text-teal",
  },
  {
    label: "Upwork",
    value: "@SohailAman",
    href: CONTACT.upwork,
    icon: Briefcase,
    tone: "text-green",
  },
  {
    label: "Location",
    value: CONTACT.location,
    icon: MapPin,
    tone: "text-foreground",
  },
  {
    label: "Timezone",
    value: "PKT · UTC+5",
    icon: Clock,
    tone: "text-muted-foreground",
  },
];

export function ContactInfoList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {rows.map((r) => {
        const Icon = r.icon;
        const inner = (
          <div className="group flex items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3 rounded-lg border border-foreground/6 bg-card/60 hover:border-foreground/15 transition-colors">
            <span className={r.tone}>
              <Icon size={14} strokeWidth={1.6} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-xs text-muted-foreground uppercase tracking-[0.16em]">
                {r.label}
              </div>
              <div className={`font-sans text-sm font-medium truncate ${r.tone}`}>
                {r.value}
              </div>
            </div>
            <ArrowUpRight size={12} strokeWidth={1.6} className="text-muted-foreground group-hover:text-muted-foreground transition-colors" />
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
