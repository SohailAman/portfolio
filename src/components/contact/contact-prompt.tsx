"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ContactForm } from "./contact-form";

const SESSION_KEY = "vibedev-contact-prompt-seen";

export function ContactPrompt() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const reviews = document.getElementById("testimonials");
    const modal = dialog.current;
    if (!reviews || !modal) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {}
    let previousY = window.scrollY;
    let shown = false;
    function onScroll() {
      if (!reviews || !modal || shown) return;
      const y = window.scrollY;
      const down = y > previousY;
      previousY = y;
      const rect = reviews.getBoundingClientRect();
      if (!down || rect.top > window.innerHeight * 0.55 || rect.bottom < window.innerHeight * 0.25) return;
      shown = true;
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
      window.removeEventListener("scroll", onScroll);
      modal.showModal();
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="contact-prompt-title"
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[90dvh] w-full max-w-none overflow-y-auto rounded-t-2xl border border-foreground/15 bg-card p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-foreground shadow-2xl backdrop:bg-black/55 open:motion-safe:animate-in open:motion-safe:slide-in-from-bottom open:motion-safe:duration-300 lg:inset-0 lg:m-auto lg:w-[min(32rem,calc(100%-2rem))] lg:rounded-2xl lg:p-5 lg:open:motion-safe:slide-in-from-bottom-0 lg:open:motion-safe:zoom-in-95"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="contact-prompt-title" className="font-display text-xl font-semibold">Get in touch</h2>
        <button type="button" autoFocus aria-label="Close contact form" onClick={() => dialog.current?.close()} className="grid size-10 place-items-center rounded-full border border-foreground/15 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
          <X size={18} />
        </button>
      </div>
      <ContactForm />
    </dialog>
  );
}
