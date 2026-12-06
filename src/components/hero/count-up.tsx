"use client";

import { useEffect, useRef } from "react";

const formatter = new Intl.NumberFormat("en-US");

export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const number = ref.current;
    if (!number || typeof IntersectionObserver === "undefined") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;

      let start: number | undefined;
      const animate = (now: number) => {
        start ??= now;
        const progress = Math.min((now - start) / 1150, 1);
        const eased = 1 - (1 - progress) ** 3;
        number.textContent = formatter.format(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      number.textContent = "0";
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.45 });

    const finish = () => {
      if (!motion.matches) return;
      observer.disconnect();
      cancelAnimationFrame(frame);
      number.textContent = formatter.format(value);
    };

    observer.observe(number);
    motion.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", finish);
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref} aria-hidden="true">{formatter.format(value)}</span>;
}
