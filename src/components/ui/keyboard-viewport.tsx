"use client";

import { useEffect } from "react";

export function KeyboardViewport() {
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const root = document.documentElement;
    let frame = 0;
    let timer = 0;
    let revealed: HTMLElement | null = null;
    let lastHeight = 0;
    const editable = () => {
      const el = document.activeElement;
      return el instanceof HTMLElement && el.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="hidden"]), textarea, [contenteditable="true"]') ? el : null;
    };
    function reveal() {
      const el = editable();
      if (!el || !viewport || !root.hasAttribute("data-keyboard-open") || revealed === el) return;
      revealed = el;
      const rect = el.getBoundingClientRect();
      const top = viewport.offsetTop + 16;
      const bottom = viewport.offsetTop + viewport.height - 20;
      if (rect.bottom > bottom || rect.top < top) el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
    }
    function sync() {
      if (!viewport) return;
      const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      const keyboard = !!editable() && window.matchMedia("(pointer: coarse)").matches && viewport.scale <= 1.05 && window.innerHeight - viewport.height > 100;
      root.style.setProperty("--visual-height", keyboard ? viewport.height + "px" : "100dvh");
      root.style.setProperty("--visual-top", keyboard ? viewport.offsetTop + "px" : "0px");
      root.style.setProperty("--keyboard-inset", keyboard ? inset + "px" : "0px");
      root.toggleAttribute("data-keyboard-open", keyboard);
      if (!keyboard) { revealed = null; lastHeight = 0; window.clearTimeout(timer); return; }
      if (revealed === editable()) return;
      if (Math.abs(lastHeight - viewport.height) > 2 || !timer) {
        lastHeight = viewport.height;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => { timer = 0; reveal(); }, 250);
      }
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    }
    viewport.addEventListener("resize", schedule);
    viewport.addEventListener("scroll", schedule);
    window.addEventListener("resize", schedule);
    function onFocus() { revealed = null; lastHeight = 0; schedule(); }
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      viewport.removeEventListener("resize", schedule);
      viewport.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", schedule);
      root.removeAttribute("data-keyboard-open");
      for (const name of ["--visual-height", "--visual-top", "--keyboard-inset"]) root.style.removeProperty(name);
    };
  }, []);
  return null;
}
