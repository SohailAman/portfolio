"use client";

import dynamic from "next/dynamic";
import { useLazyMount } from "@/lib/use-lazy-mount";
import type { LanyardImplProps } from "./lanyard-impl";

/**
 * Lanyard — thin wrapper that defers loading the rapier+drei+meshline
 * bundle until the lanyard's wrapper enters the viewport.
 *
 * The actual R3F scene lives in `./lanyard-impl.tsx`. We import it via
 * `next/dynamic` with `ssr: false` so:
 *   • No rapier WASM on the server.
 *   • rapier/drei/meshline aren't pulled into the initial JS chunk —
 *     they only download after the user has scrolled near the About
 *     section.
 *
 * The wrapper preserves the original prop signature so `about.tsx` is
 * unchanged.
 */
const LanyardImpl = dynamic(
  () => import("./lanyard-impl").then((m) => m.LanyardImpl),
  { ssr: false },
);

export function Lanyard(props: LanyardImplProps) {
  const { ref, ready } = useLazyMount<HTMLDivElement>("250px");

  return (
    <div ref={ref} className="lanyard-wrapper">
      {ready ? <LanyardImpl {...props} /> : null}
    </div>
  );
}
