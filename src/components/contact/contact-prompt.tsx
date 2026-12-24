"use client";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Drawer, DrawerContent, DrawerTitle, DrawerClose } from "@/components/ui/drawer";
import { Dialog, DialogContent, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { ContactForm } from "./contact-form";

const SESSION_KEY = "vibedev-contact-prompt-seen";
const closeClass = "grid size-9 shrink-0 place-items-center rounded-full border border-foreground/15 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring";

export function ContactPrompt() {
  const [open, setOpen] = useState(false);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const services = document.getElementById("services");
    if (!services) return;
    try { if (sessionStorage.getItem(SESSION_KEY)) return; } catch {}
    let previousY = window.scrollY;
    function onScroll() {
      if (!services) return;
      const y = window.scrollY;
      const down = y > previousY;
      previousY = y;
      const rect = services.getBoundingClientRect();
      if (!down || rect.bottom > window.innerHeight * 0.85 || rect.bottom < 0) return;
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
      window.removeEventListener("scroll", onScroll);
      setDesktop(window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches);
      setOpen(true);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return desktop ? (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <div className="mb-3 flex min-w-0 items-center justify-between gap-3">
          <DialogTitle className="min-w-0 font-display text-xl font-semibold leading-normal break-words">Get in touch</DialogTitle>
          <DialogClose aria-label="Close contact form" className={closeClass}><X size={18} /></DialogClose>
        </div>
        <ContactForm />
      </DialogContent>
    </Dialog>
  ) : (
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="down">
      <DrawerContent>
        <div className="mb-3 flex items-center justify-between gap-3">
          <DrawerTitle className="min-w-0 font-display text-xl font-semibold leading-normal break-words">Get in touch</DrawerTitle>
          <DrawerClose aria-label="Close contact form" className={closeClass}><X size={18} /></DrawerClose>
        </div>
        <ContactForm compact />
      </DrawerContent>
    </Drawer>
  );
}
