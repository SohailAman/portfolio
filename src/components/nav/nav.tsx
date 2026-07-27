/** Nav — top brand + status row, plus the floating SectionDock. */

import { BrandMark } from "@/components/common/brand-mark";
import { StatusPill } from "@/components/common/status-pill";
import { CONTACT } from "@/lib/data";
import { SectionDock } from "./section-dock";

export function Nav() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center pointer-events-none">
        <div className="w-full max-w-[1280px] mx-auto px-[clamp(20px,4vw,40px)] flex items-center justify-between pointer-events-auto">
          <a href="#hero" className="hover:opacity-90 transition-opacity">
            <BrandMark />
          </a>
          <a
            href={CONTACT.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block"
          >
            <StatusPill label="Available · Worldwide" />
          </a>
        </div>
      </header>
      <SectionDock />
    </>
  );
}
