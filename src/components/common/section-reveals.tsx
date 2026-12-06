"use client";

import { useEffect } from "react";

export function SectionReveals() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!preference.matches) entry.target.setAttribute("data-revealed", "");
      }
    }, { rootMargin: "0px 0px -10% 0px" });

    for (const section of document.querySelectorAll("[data-scroll-reveal]")) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
