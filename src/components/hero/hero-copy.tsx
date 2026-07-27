import { CONTACT } from "@/lib/data";
import { StatusPill } from "@/components/common/status-pill";

const btnBase =
  "inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full text-[12px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue)]/40";

export function HeroCopy() {
  return (
    <div className="flex flex-col gap-5 max-w-[560px]">
      <StatusPill label={`Available · ${CONTACT.location}`} />

      <h1 className="font-display font-medium leading-[0.88] tracking-[-0.055em] text-white text-[clamp(56px,8.5vw,108px)]">
        <span className="block">Sohail</span>
        <span className="block bg-gradient-to-r from-[#5578F0] via-[#8B5CF6] to-[#22C4CF] bg-clip-text text-transparent italic">
          Aman.
        </span>
      </h1>

      <p className="font-sans text-[14px] text-white/70 leading-[1.7] max-w-[460px]">
        Senior Frontend Developer building React, Next.js &amp; Electron products that
        actually ship — SaaS dashboards, AI frontends, installable PWAs. Remote-first,
        client-first, from the mountains of northern Pakistan.
      </p>

      <div className="flex flex-wrap items-center gap-3 mt-2">
        <a
          href={CONTACT.upwork}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btnBase} bg-[var(--color-blue)] text-white hover:opacity-90 shadow-[0_8px_30px_-8px_rgba(85,120,240,0.55)]`}
        >
          Hire on Upwork <span aria-hidden>↗</span>
        </a>
        <a
          href={`https://wa.me/${CONTACT.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btnBase} border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10`}
        >
          WhatsApp
        </a>
        <a
          href="#projects"
          className={`${btnBase} border border-white/15 text-white/70 hover:border-white/30 hover:text-white`}
        >
          Projects <span aria-hidden>↓</span>
        </a>
      </div>
    </div>
  );
}
