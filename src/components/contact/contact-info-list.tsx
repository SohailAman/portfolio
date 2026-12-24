import { Mail, Phone, MessageCircle, Briefcase, Clock, ArrowUpRight, ChevronDown, MessageSquare, type LucideIcon } from "lucide-react";
import { CONTACT } from "@/lib/data";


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
            {r.label === "Phone" ? <ChevronDown size={14} className="text-muted-foreground" /> : r.href ? <ArrowUpRight size={12} strokeWidth={1.6} className="text-muted-foreground" /> : null}
          </div>
        );
        if (r.label === "Phone") {
          const phone = CONTACT.phone.replace(/[^+\d]/g, "");
          const actions = [
            { label: "WhatsApp message", href: `https://wa.me/${CONTACT.whatsapp}`, icon: MessageCircle },
            { label: "Text message (SMS)", href: `sms:${phone}`, icon: MessageSquare },
            { label: "Call", href: `tel:${phone}`, icon: Phone },
          ];
          return (
            <details key={r.label} className="relative">
              <summary className="list-none cursor-pointer [&::-webkit-details-marker]:hidden">
                {inner}
              </summary>
              <div className="absolute top-full left-0 right-0 z-30 mt-1 rounded-lg border border-foreground/15 bg-card p-1 shadow-lg">
                {actions.map(({ label, href, icon: ActionIcon }) => (
                  <a key={label} href={href}
                    target={href.startsWith("https:") ? "_blank" : undefined}
                    rel={href.startsWith("https:") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-3 rounded-md px-3 py-3 text-sm text-foreground hover:bg-foreground/5 focus-visible:outline focus-visible:outline-2">
                    <ActionIcon size={16} strokeWidth={1.6} />
                    {label}
                  </a>
                ))}
              </div>
            </details>
          );
        }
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
