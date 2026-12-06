import { CONTACT } from "@/lib/data";

export function Footer() {
  const year = 2025;
  return (
    <footer className="border-t border-foreground/6 bg-bg2">
      <div className="w-full max-w-7xl mx-auto px-[clamp(20px,4vw,40px)] py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground tracking-[0.16em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-blue" />
          VibeDev · Sohail Aman · {year}
        </div>
        <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GitHub</a>
          <span className="text-muted-foreground">·</span>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LinkedIn</a>
          <span className="text-muted-foreground">·</span>
          <a href={CONTACT.upwork} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Upwork</a>
          <span className="text-muted-foreground">·</span>
          <a href={CONTACT.fiverr} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Fiverr</a>
        </div>
      </div>
    </footer>
  );
}
