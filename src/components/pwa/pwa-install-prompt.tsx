"use client";

/**
 * PwaInstallPrompt — a non-intrusive glass pill that surfaces the native
 * "Add to Home Screen" prompt on mobile (and the install button on desktop).
 * Listens for the `beforeinstallprompt` event and re-fires it on click.
 * Auto-dismisses once installed.
 */

import { useEffect, useState } from "react";
import { Download, X, Share } from "lucide-react";
import { cn } from "@/lib/utils";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaInstallPrompt() {
  const [evt, setEvt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [showIosHint, setShowIosHint] = useState(false);

  useEffect(() => {
    // Don't run on the server.
    if (typeof window === "undefined") return;

    // Already installed → nothing to do.
    if (window.matchMedia?.("(display-mode: standalone)").matches) {
      setInstalled(true);
      return;
    }
    const navWithStandalone = navigator as Navigator & { standalone?: boolean };
    if (navWithStandalone.standalone === true) {
      setInstalled(true);
      return;
    }

    // iOS Safari doesn't fire beforeinstallprompt — surface a manual hint.
    const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    const isInWebAp = navWithStandalone.standalone === false;
    if (isIos && isInWebAp) setShowIosHint(true);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    // Surface the prompt a moment after load so it doesn't fight the preloader.
    const t = setTimeout(() => {
      // Some browsers (Chrome Android) hold the event until a user gesture
      // boundary. We just keep the state — UI shows a button.
    }, 1500);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      clearTimeout(t);
    };
  }, []);

  if (installed || dismissed) return null;

  const onInstall = async () => {
    if (!evt) return;
    await evt.prompt();
    const { outcome } = await evt.userChoice;
    if (outcome === "accepted") setInstalled(true);
    setEvt(null);
  };

  return (
    <div
      role="dialog"
      aria-label="Install VibeDev as an app"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 safe-pad"
    >
      <div
        className={cn(
          "flex items-center gap-3 pl-4 pr-2 py-2 rounded-full",
          "border border-white/[0.10] bg-white/[0.04] backdrop-blur-2xl",
          "shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]",
          "animate-fade-up max-w-[calc(100vw-32px)]",
        )}
      >
        <span className="w-2 h-2 rounded-full bg-[var(--color-green)] shadow-[0_0_8px_var(--color-green)] animate-pulse" />
        <span className="font-sans text-[12px] text-white/85">
          {showIosHint ? (
            <>
              Install with{" "}
              <Share size={11} className="inline -mt-0.5 mx-0.5 text-[var(--color-teal)]" />{" "}
              <span className="text-white/55">→ Add to Home Screen</span>
            </>
          ) : (
            <>Get the native app experience — install VibeDev</>
          )}
        </span>

        {evt ? (
          <button
            type="button"
            onClick={onInstall}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-[11px] font-semibold bg-[var(--color-blue)] text-white hover:bg-[var(--color-blue)]/90 transition-colors"
          >
            <Download size={12} strokeWidth={2} />
            Install
          </button>
        ) : null}

        <button
          type="button"
          aria-label="Dismiss install prompt"
          onClick={() => setDismissed(true)}
          className="w-7 h-7 grid place-items-center rounded-full text-white/40 hover:text-white/80 hover:bg-white/[0.06] transition-colors"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
