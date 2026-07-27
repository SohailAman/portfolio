"use client";

import dynamic from "next/dynamic";

/** Lazy-loaded 3D scene. Renders only on the client. */
export const Scene = dynamic(
  () => import("./scene-inner").then((m) => m.SceneInner),
  { ssr: false },
);
