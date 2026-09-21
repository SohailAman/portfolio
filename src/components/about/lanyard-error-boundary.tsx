"use client";

import { Component, type ReactNode } from "react";

/**
 * LanyardErrorBoundary — catches the texture-load crash that Drei's
 * `useTexture` throws when `frontImage` 404s, and falls back to a
 * plain placeholder. The About section keeps rendering either way.
 *
 * The card front will look empty until the user provides
 * `/public/images/me.jpg` (or any URL) and the source texture is
 * re-resolved on the next page load.
 */
export class LanyardErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    // Texture 404 is the only known throw site; log once for diagnostics.
    // eslint-disable-next-line no-console
    console.warn("[Lanyard] falling back to placeholder:", error);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
