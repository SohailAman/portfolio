import { CONTACT } from "@/lib/data";

export function Footer() {
  const year = 2025;
  return (
    <footer className="border-t border-white/[0.06] bg-[var(--color-bg2)]">
      <div className="w-full max-w-[1280px] mx-auto px-[clamp(20px,4vw,40px)] py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3 font-mono text-[10px] text-white/40 tracking-[0.16em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-blue)]" />
          VibeDev · Sohail Aman · {year}
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-white/40">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <span className="text-white/20">·</span>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <span className="text-white/20">·</span>
          <a href={CONTACT.upwork} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Upwork</a>
          <span className="text-white/20">·</span>
          <a href={CONTACT.fiverr} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Fiverr</a>
        </div>
      </div>
    </footer>
  );
}
