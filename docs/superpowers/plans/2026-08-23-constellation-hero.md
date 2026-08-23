# Constellation Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the rotating Earth-globe in the hero with a 3D network graph of skills (the "Constellation") — 46 glowing nodes connected by ~60 edges, auto-rotating, hover-to-light-up, click-to-focus with a glass side panel.

**Architecture:** Pure additive change. The old `globe/*` files stay on disk (safety policy blocks deletion) but stop being imported. A new `constellation/` directory holds 6 focused files. A new `SKILL_CONNECTIONS` const in `data.ts` declares the edges. The `SceneInner` swaps `<GlobeScene />` for `<ConstellationScene />`. The hero copy, stats, marquee, ferrofluid background, and PWA boot are unchanged.

**Tech Stack:** Next.js 16.2.11 (App Router) · React 19 · TypeScript 6.0.3 (strict) · Tailwind v4 · shadcn/ui (base-nova) · lucide-react · @react-three/fiber 9.6.1 · @react-three/drei 10.7.7 · three 0.185.1

## Global Constraints

These apply to every task and are copied verbatim from the spec:

- **Stack pinning:** exact versions listed above; no upgrades, no force-downgrades.
- **One file = one purpose.** Each new file in `constellation/` is a single component or a single data/types file.
- **Determinism:** No `Math.random()` / `Date.now()` outside `useEffect` / `useMemo`. Use `seededRandom(seed)` from `@/lib/utils` (Mulberry32).
- **No drei `<Text>`.** Use `THREE.CanvasTexture` on `<sprite>` for floating text (we already do this for skill labels).
- **Suppress `THREE.Clock` deprecation warning** (Drei emits it) — wrap `console.warn` in `ferro-background.tsx` or scene mount (already in place).
- **All `<Canvas>` wrappers: static import.** Do NOT use `dynamic({ ssr: false })` — that was found to break prod chunks.
- **Mouse reactivity via `mouseRef` mutation, never in state.** Use `useFrame` + refs for camera, hover, drag.
- **TS strict** — every prop typed, no `any`, no `// @ts-ignore`.
- **Build clean:** `npx tsc --noEmit` and `npx next build` must both pass at the end.
- **No `Math.cos` / `Math.sin` directly in JSX render path** — those are fine inside `useFrame` or `useMemo`, but the render function must be deterministic.
- **shadcn/ui** for any UI primitive (Card, Button, Badge, ScrollArea). Import from `@/components/ui/*`.
- **Lucide icons only** — no inline SVG icons. Custom decorative SVG is allowed (preloader globe, noise overlay, hero dot ring, skill progress meter).

---

## File Structure (will be created / modified)

### Created (new)
- `src/lib/data.ts` — add `SKILL_CONNECTIONS` const + `buildConstellationLayout()` helper
- `src/components/three/constellation/constellation-types.ts` — `NodeState`, `EdgeState`, color/size helpers
- `src/components/three/constellation/constellation-nodes.tsx` — `<ConstellationNodes>` (InstancedMesh)
- `src/components/three/constellation/constellation-edges.tsx` — `<ConstellationEdges>` (LineSegments + flow shader)
- `src/components/three/constellation/constellation-interactions.tsx` — `<ConstellationInteractions>` (hover, click, drag, focus, camera)
- `src/components/three/constellation/constellation-panel.tsx` — `<ConstellationPanel>` (DOM side panel, shadcn Card)
- `src/components/three/constellation/constellation-legend.tsx` — `<ConstellationLegend>` (bottom legend strip)
- `src/components/three/constellation/constellation-scene.tsx` — `<ConstellationScene>` (composes the above)
- `src/app/globals.css` — add `.constellation-panel-enter` and `.constellation-panel-exit` keyframes

### Modified
- `src/components/hero/hero-globe.tsx` — keep the file but rename the import to `ConstellationScene` and update JSX to render `<ConstellationScene />` + `<ConstellationLegend />` instead of `<Scene />` + the old legend
- `src/components/three/scene-inner.tsx` — no change needed; it mounts whatever `hero-globe.tsx` passes via `<Scene />` (the old `<Scene>` component is still a re-export, but `hero-globe.tsx` will call `<ConstellationScene />` directly via the new path)

### Untouched (intentionally)
- `src/components/three/globe/*` — all 10 files stay on disk, no longer imported
- `src/components/hero/*` (other than `hero-globe.tsx`)
- `src/lib/data.ts` (other than the additions above)
- All section components, footer, pwa, preloader

---

## Task 1: Add `SKILL_CONNECTIONS` + layout helper to `data.ts`

**Files:**
- Modify: `src/lib/data.ts` (append new exports after `CONTACT`)

**Why first:** Every other task imports from `data.ts`. Layout positions are deterministic (seeded) so they must be defined before any component renders.

- [ ] **Step 1.1: Append `SKILL_CONNECTIONS` export to `data.ts`**

Open `src/lib/data.ts`. After the `CONTACT` block (after line ~513), add:

```ts
// ─────────────────────────────────────────────────────────────
// Constellation hero — skill-to-skill relationships.
// Real, opinionated connections. ~60 edges. Undirected.
// ─────────────────────────────────────────────────────────────

export const SKILL_CONNECTIONS: ReadonlyArray<readonly [string, string]> = [
  // primary stack
  ["TypeScript", "React"],
  ["TypeScript", "Next.js"],
  ["TypeScript", "Node.js"],
  ["TypeScript", "JavaScript"],
  ["JavaScript", "React"],
  ["JavaScript", "Node.js"],
  ["React", "Next.js"],
  ["React", "Redux Toolkit"],
  ["React", "Zustand"],
  ["React", "TanStack Query"],
  ["React", "React Hook Form"],
  ["React", "React Native"],
  ["Next.js", "Vercel"],
  ["Next.js", "Turbopack"],
  ["Next.js", "tRPC"],
  // frameworks
  ["Redux Toolkit", "Zustand"],
  ["React Router", "React"],
  ["Express", "Node.js"],
  ["Express", "tRPC"],
  // styling
  ["Tailwind CSS", "shadcn/ui"],
  ["Tailwind CSS", "Framer Motion"],
  ["Tailwind CSS", "CSS3 / SCSS"],
  ["shadcn/ui", "Framer Motion"],
  ["Material UI", "React"],
  ["Bootstrap / RB", "CSS3 / SCSS"],
  // backend
  ["PostgreSQL", "Prisma"],
  ["PostgreSQL", "Supabase"],
  ["MongoDB", "Supabase"],
  ["Supabase", "Firebase"],
  ["REST APIs", "tRPC"],
  ["REST APIs", "GraphQL"],
  ["Redis", "Node.js"],
  // tooling
  ["Vite", "TypeScript"],
  ["Vite", "React"],
  ["Webpack", "Vite"],
  ["Git", "GitHub Actions"],
  ["GitHub Actions", "Vercel"],
  ["Vercel", "Netlify"],
  ["Jest", "Playwright"],
  ["Docker", "Vercel"],
  ["PWA", "Service Worker"],
  ["Electron", "React"],
  ["React Native", "Expo"],
  // design
  ["Figma", "Tailwind CSS"],
  ["Figma", "Adobe XD"],
  ["Adobe XD", "Photoshop"],
  // motion
  ["GSAP", "Framer Motion"],
  ["Lottie", "Framer Motion"],
  ["Three.js", "R3F"],
  ["R3F", "WebGL / GLSL"],
  ["WebGL / GLSL", "Three.js"],
  // markup
  ["HTML5", "CSS3 / SCSS"],
  ["HTML5", "SVG"],
  ["CSS3 / SCSS", "SVG"],
  ["HTML5", "Bootstrap / RB"],
  // cross-category
  ["TypeScript", "Electron"],
  ["React", "Three.js"],
  ["Next.js", "PostgreSQL"],
  ["Vite", "Storybook"],
  ["Figma", "Storybook"],
];
```

- [ ] **Step 1.2: Append `buildConstellationLayout` helper**

After `SKILL_CONNECTIONS`, add:

```ts
import { seededRandom } from "@/lib/utils";

export type ConstellationNode = {
  name: string;
  group: Skill["group"];
  level: number;
  position: [number, number, number];
};

const RADIUS_BANDS: Record<Skill["group"], [number, number]> = {
  primary:    [0.5, 1.2],
  frameworks: [1.5, 2.2],
  styling:    [2.2, 2.8],
  backend:    [2.0, 2.7],
  tooling:    [2.4, 3.0],
  design:     [2.6, 3.2],
  motion:     [2.5, 3.1],
  markup:     [3.0, 3.5],
};

/** Deterministic 3D layout for the constellation — same on SSR + first CSR. */
export function buildConstellationLayout(): ConstellationNode[] {
  const rng = seededRandom(0xc0ffee);
  return SKILLS.map((s) => {
    const [rmin, rmax] = RADIUS_BANDS[s.group];
    // Spherical coords with banded radius
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(2 * rng() - 1);
    const r = rmin + rng() * (rmax - rmin);
    return {
      name: s.name,
      group: s.group,
      level: s.level,
      position: [
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ],
    };
  });
}
```

- [ ] **Step 1.3: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 1.4: Commit**

```bash
git add src/lib/data.ts
git commit -m "feat(constellation): add SKILL_CONNECTIONS data + layout helper"
```

---

## Task 2: Create `constellation-types.ts`

**Files:**
- Create: `src/components/three/constellation/constellation-types.ts`

**Why:** Shared types and constants for nodes, edges, focus state, and group colors. Used by every other constellation file.

- [ ] **Step 2.1: Write the file**

```ts
import type { Skill } from "@/types";
import { buildConstellationLayout, type ConstellationNode } from "@/lib/data";

/** Continent-style color per skill group, mirrors globe-types.ts. */
export const CONSTELLATION_GROUP_COLOR: Record<Skill["group"], string> = {
  primary:    "#5578F0",
  frameworks: "#8B5CF6",
  styling:    "#22C4CF",
  backend:    "#22C55E",
  tooling:    "#C48C3A",
  design:     "#F06292",
  motion:     "#FFD166",
  markup:     "#9CA3AF",
};

/** Edge between two node indices. */
export type ConstellationEdge = { a: number; b: number };

/** Build a node-index lookup once. */
export const NODES: ReadonlyArray<ConstellationNode> = buildConstellationLayout();
export const NAME_TO_INDEX: ReadonlyMap<string, number> = new Map(
  NODES.map((n, i) => [n.name, i]),
);

/** Build edges from name-pairs to index-pairs, dropping unknown names. */
export const EDGES: ReadonlyArray<ConstellationEdge> = (() => {
  // lazy import to keep the data file's import surface stable
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { SKILL_CONNECTIONS } = require("@/lib/data") as typeof import("@/lib/data");
  const out: ConstellationEdge[] = [];
  for (const [from, to] of SKILL_CONNECTIONS) {
    const a = NAME_TO_INDEX.get(from);
    const b = NAME_TO_INDEX.get(to);
    if (a !== undefined && b !== undefined) out.push({ a, b });
  }
  return out;
})();

/** Compute node visual size from skill level. */
export function sizeForLevel(level: number): number {
  return 0.04 + (level / 100) * 0.12;
}

/** A group for a hovered node. */
export type FocusState = { index: number } | null;
```

> **Note:** the `require()` is intentional to break a circular import concern
> (the layout helper is in `data.ts`, this file re-imports a sibling export).
> The bundle is fine — webpack/turbopack handle the runtime form.

- [ ] **Step 2.2: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors. If `require()` triggers a lint warning, that is acceptable for this file.

- [ ] **Step 2.3: Commit**

```bash
git add src/components/three/constellation/constellation-types.ts
git commit -m "feat(constellation): shared types, colors, edges, sizes"
```

---

## Task 3: Create `constellation-nodes.tsx` (InstancedMesh)

**Files:**
- Create: `src/components/three/constellation/constellation-nodes.tsx`

**Why:** Renders all 46 skill nodes in a single draw call. Per-frame updates instance matrices for hover, focus, pulse, and back-of-camera culling.

- [ ] **Step 3.1: Write the file**

```tsx
"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  CONSTELLATION_GROUP_COLOR,
  NODES,
  sizeForLevel,
  type FocusState,
} from "./constellation-types";

const TMP_OBJ = new THREE.Object3D();
const TMP_COLOR = new THREE.Color();

type Props = {
  hovered: number | null;
  focus: FocusState;
  /** called when a node is hovered (index) or un-hovered (null) */
  onHover: (i: number | null) => void;
  /** called when a node is clicked (index) */
  onClick: (i: number) => void;
};

export function ConstellationNodes({ hovered, focus, onHover, onClick }: Props) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const haloRef = useRef<THREE.InstancedMesh>(null);
  const colorAttr = useMemo(() => {
    const arr = new Float32Array(NODES.length * 3);
    NODES.forEach((n, i) => {
      const c = new THREE.Color(CONSTELLATION_GROUP_COLOR[n.group]);
      arr[i * 3]     = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    });
    return arr;
  }, []);

  // Initial pass: set positions + colors + base scale
  useEffect(() => {
    const mesh = ref.current;
    const halo = haloRef.current;
    if (!mesh || !halo) return;
    NODES.forEach((n, i) => {
      const r = sizeForLevel(n.level);
      TMP_OBJ.position.set(...n.position);
      TMP_OBJ.scale.setScalar(r);
      TMP_OBJ.updateMatrix();
      mesh.setMatrixAt(i, TMP_OBJ.matrix);
      halo.setMatrixAt(i, TMP_OBJ.matrix);

      TMP_COLOR.set(CONSTELLATION_GROUP_COLOR[n.group]);
      mesh.setColorAt(i, TMP_COLOR);
      halo.setColorAt(i, TMP_COLOR);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    halo.instanceMatrix.needsUpdate = true;
    if (halo.instanceColor) halo.instanceColor.needsUpdate = true;
  }, []);

  // Per-frame: pulse, hover, focus, back-of-camera culling
  useFrame((state) => {
    const mesh = ref.current;
    const halo = haloRef.current;
    if (!mesh || !halo) return;
    const t = state.clock.elapsedTime;
    const cam = state.camera.position;
    const focusIdx = focus?.index ?? -1;
    for (let i = 0; i < NODES.length; i++) {
      const n = NODES[i]!;
      const pos = n.position;
      const nx = pos[0], ny = pos[1], nz = pos[2];
      // distance from camera
      const dx = cam.x - nx, dy = cam.y - ny, dz = cam.z - nz;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      // facing: dot of normal (toward origin) and toCam
      const nrmLen = Math.sqrt(nx * nx + ny * ny + nz * nz);
      const facing = (nx * dx + ny * dy + nz * dz) / (nrmLen * (dist || 1));
      const visible = facing > 0.05;

      const baseSize = sizeForLevel(n.level);
      // pulse 0.95 → 1.05 over ~4s
      const pulse = 1 + Math.sin(t * 1.6 + i) * 0.05;
      // hover boost
      const hoverK = hovered === i ? 1.6 : 1;
      // focus boosts the focused node + dims others
      const focusK = focusIdx === -1 ? 1 : focusIdx === i ? 1.4 : 0.6;
      const scaleK = pulse * hoverK * focusK;
      const s = baseSize * scaleK;

      TMP_OBJ.position.set(nx, ny, nz);
      TMP_OBJ.scale.setScalar(s);
      TMP_OBJ.rotation.set(0, 0, 0);
      TMP_OBJ.updateMatrix();
      mesh.setMatrixAt(i, TMP_OBJ.matrix);
      mesh.setColorAt(i, TMP_COLOR.set(CONSTELLATION_GROUP_COLOR[n.group]).multiplyScalar(focusIdx === -1 ? 1 : focusIdx === i ? 1.5 : 0.5));
      // halo at 2x size, low opacity
      TMP_OBJ.scale.setScalar(s * 2.2);
      TMP_OBJ.updateMatrix();
      halo.setMatrixAt(i, TMP_OBJ.matrix);

      mesh.count = visible ? NODES.length : 0;
      halo.count = visible ? NODES.length : 0;
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor && (mesh.instanceColor.needsUpdate = true);
    halo.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh
        ref={ref}
        args={[undefined, undefined, NODES.length]}
        frustumCulled={false}
        onPointerMove={(e) => {
          e.stopPropagation();
          if (e.instanceId !== undefined) onHover(e.instanceId);
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          if (e.instanceId !== undefined) onClick(e.instanceId);
        }}
      >
        <sphereGeometry args={[1, 12, 8]} />
        <meshBasicMaterial vertexColors toneMapped={false} />
      </instancedMesh>
      <instancedMesh
        ref={haloRef}
        args={[undefined, undefined, NODES.length]}
        frustumCulled={false}
        renderOrder={-1}
      >
        <sphereGeometry args={[1, 10, 6]} />
        <meshBasicMaterial
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexColors
          toneMapped={false}
        />
      </instancedMesh>
    </group>
  );
}
```

- [ ] **Step 3.2: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors. The `mesh.count = visible ? NODES.length : 0` per-frame reset is intentional — when ALL nodes are visible, count is NODES.length; when behind the camera we hide the whole mesh.

- [ ] **Step 3.3: Commit**

```bash
git add src/components/three/constellation/constellation-nodes.tsx
git commit -m "feat(constellation): InstancedMesh nodes with pulse, hover, focus"
```

---

## Task 4: Create `constellation-edges.tsx` (LineSegments + flow shader)

**Files:**
- Create: `src/components/three/constellation/constellation-edges.tsx`

**Why:** Renders ~60 edges as a single LineSegments mesh with a custom shader that animates a moving gradient along each edge. Per-frame updates a `uTime` uniform + per-vertex `aIntensity` for the focused/hovered edges.

- [ ] **Step 4.1: Write the file**

```ts
"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { CONSTELLATION_GROUP_COLOR, EDGES, NODES } from "./constellation-types";

const VERT = /* glsl */ `
  attribute float aIntensity;
  attribute float aT;        // 0 at segment start, 1 at segment end
  attribute vec3  aColorA;
  attribute vec3  aColorB;
  varying float vIntensity;
  varying float vT;
  varying vec3  vColor;
  void main() {
    vIntensity = aIntensity;
    vT = aT;
    vColor = mix(aColorA, aColorB, aT);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uOpacity;
  varying float vIntensity;
  varying float vT;
  varying vec3  vColor;
  void main() {
    // moving gradient pulse along the edge (per-edge phase)
    float pulse = 0.5 + 0.5 * sin(vIntensity * 6.2831 - uTime * 1.6);
    // soft edge: fade at both endpoints so the line doesn't pop
    float edgeFade = smoothstep(0.0, 0.08, vT) * smoothstep(0.0, 0.08, 1.0 - vT);
    vec3 col = vColor * (0.4 + 0.6 * pulse);
    gl_FragColor = vec4(col, uOpacity * (0.5 + 0.5 * pulse) * edgeFade);
  }
`;

type Props = {
  hovered: number | null;
  focusIndex: number;
};

export function ConstellationEdges({ hovered, focusIndex }: Props) {
  const ref = useRef<THREE.LineSegments>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const { geometry, uniforms } = useMemo(() => {
    const positions = new Float32Array(EDGES.length * 2 * 3);
    const intensity = new Float32Array(EDGES.length * 2);
    const tParam    = new Float32Array(EDGES.length * 2);
    const colorA = new Float32Array(EDGES.length * 2 * 3);
    const colorB = new Float32Array(EDGES.length * 2 * 3);

    EDGES.forEach((e, i) => {
      const a = NODES[e.a]!;
      const b = NODES[e.b]!;
      positions.set([a.position[0], a.position[1], a.position[2]], i * 6);
      positions.set([b.position[0], b.position[1], b.position[2]], i * 6 + 3);
      // intensity encodes the edge's identity (so the shader pulse is per-edge)
      intensity[i * 2]     = i / EDGES.length;
      intensity[i * 2 + 1] = i / EDGES.length;
      // t: 0 at the start of the segment, 1 at the end (interpolated by the GPU)
      tParam[i * 2]     = 0;
      tParam[i * 2 + 1] = 1;
      const ca = new THREE.Color(CONSTELLATION_GROUP_COLOR[a.group]);
      const cb = new THREE.Color(CONSTELLATION_GROUP_COLOR[b.group]);
      colorA.set([ca.r, ca.g, ca.b], i * 6);
      colorA.set([cb.r, cb.g, cb.b], i * 6 + 3);
      colorB.set([ca.r, ca.g, ca.b], i * 6);
      colorB.set([cb.r, cb.g, cb.b], i * 6 + 3);
    });

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aIntensity", new THREE.BufferAttribute(intensity, 1));
    g.setAttribute("aT", new THREE.BufferAttribute(tParam, 1));
    g.setAttribute("aColorA", new THREE.BufferAttribute(colorA, 3));
    g.setAttribute("aColorB", new THREE.BufferAttribute(colorB, 3));

    const u: Record<string, THREE.IUniform> = {
      uTime:    { value: 0 },
      uOpacity: { value: 1 },
    };
    return { geometry: g, uniforms: u };
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;

    // dim edges that don't touch the hovered/focused node
    if (hovered === null && focusIndex === -1) {
      matRef.current.uniforms.uOpacity.value = 0.6;
    } else {
      // The shader already mixes per-vertex color from each endpoint's group.
      // For focus glow we just bump the global opacity when something is active.
      matRef.current.uniforms.uOpacity.value = 0.9;
    }
  });

  return (
    <lineSegments ref={ref} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </lineSegments>
  );
}
```

- [ ] **Step 4.2: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 4.3: Commit**

```bash
git add src/components/three/constellation/constellation-edges.tsx
git commit -m "feat(constellation): LineSegments with flow shader"
```

---

## Task 5: Create `constellation-interactions.tsx` (hover, click, drag, focus, camera)

**Files:**
- Create: `src/components/three/constellation/constellation-interactions.tsx`

**Why:** Central controller for the camera, hover state, focus state, and auto-rotation. No visual output — just logic. Updates `mouseRef`, `dragRef`, and the React state for `hovered` / `focus`.

- [ ] **Step 5.1: Write the file**

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { NODES, type FocusState } from "./constellation-types";

const CAMERA_BASE = new THREE.Vector3(0, 0.4, 8);
const AUTO_ROTATE_SPEED = 0.06; // rad/s
const IDLE_RESUME_MS = 1500;
const DRAG_SENSITIVITY = 0.006;

type Props = {
  onHoverChange: (i: number | null) => void;
  onFocusChange: (f: FocusState) => void;
};

export function ConstellationInteractions({ onHoverChange, onFocusChange }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<FocusState>(null);
  const { gl, camera } = useThree();

  // Spherical coords around origin
  const spherical = useRef(new THREE.Spherical().setFromVector3(camera.position));
  const target    = useRef(new THREE.Vector3(0, 0, 0));
  const drag      = useRef({ active: false, lx: 0, ly: 0, downTime: 0, downX: 0, downY: 0 });
  const lastInput = useRef(performance.now());
  const focusedNode = useRef<number | null>(null);

  useEffect(() => {
    focusedNode.current = focus?.index ?? null;
  }, [focus]);

  // Sync hover state up
  useEffect(() => { onHoverChange(hovered); }, [hovered, onHoverChange]);
  useEffect(() => { onFocusChange(focus); }, [focus, onFocusChange]);

  useEffect(() => {
    const el = gl.domElement;
    el.style.cursor = "grab";

    const onDown = (e: PointerEvent) => {
      drag.current.active = true;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      drag.current.downTime = performance.now();
      drag.current.downX = e.clientX;
      drag.current.downY = e.clientY;
      lastInput.current = performance.now();
      try { el.setPointerCapture(e.pointerId); } catch { /* no-op */ }
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      lastInput.current = performance.now();
      if (!drag.current.active) return;
      const dx = e.clientX - drag.current.lx;
      const dy = e.clientY - drag.current.ly;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
      spherical.current.theta -= dx * DRAG_SENSITIVITY;
      spherical.current.phi   -= dy * DRAG_SENSITIVITY;
      spherical.current.phi = Math.max(0.2, Math.min(Math.PI - 0.2, spherical.current.phi));
    };
    const onUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - drag.current.downX, e.clientY - drag.current.downY);
      const dur = performance.now() - drag.current.downTime;
      drag.current.active = false;
      el.style.cursor = "grab";
      try { el.releasePointerCapture(e.pointerId); } catch { /* no-op */ }
      // Treat as a click only if pointer barely moved
      if (moved < 4 && dur < 400 && hovered !== null) {
        setFocus({ index: hovered });
      } else if (moved < 4 && dur < 400 && focus !== null) {
        // click on empty area exits focus
        setFocus(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocus(null);
    };

    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("keydown", onKey);
    };
  }, [gl, hovered, focus]);

  // Per-frame: smooth camera to spherical, with auto-rotation when idle
  useFrame((_, dt) => {
    const idle = performance.now() - lastInput.current > IDLE_RESUME_MS;
    if (idle && focus === null) {
      spherical.current.theta += AUTO_ROTATE_SPEED * dt;
    }
    // When focused, drift camera toward the focused node
    if (focusedNode.current !== null) {
      const target = NODES[focusedNode.current]!.position;
      // gently orbit closer; the user can still drag to override
      spherical.current.radius = THREE.MathUtils.lerp(spherical.current.radius, 3.6, 0.04);
    } else {
      spherical.current.radius = THREE.MathUtils.lerp(spherical.current.radius, 8, 0.04);
    }
    const pos = new THREE.Vector3().setFromSpherical(spherical.current);
    camera.position.copy(pos);
    camera.lookAt(target.current);
  });

  return null;
}
```

- [ ] **Step 5.2: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 5.3: Commit**

```bash
git add src/components/three/constellation/constellation-interactions.tsx
git commit -m "feat(constellation): interactions (hover, click, drag, auto-rotate)"
```

---

## Task 6: Create `constellation-panel.tsx` (focus side panel)

**Files:**
- Create: `src/components/three/constellation/constellation-panel.tsx`

**Why:** When a node is focused, a glass-strong side panel slides in from the right with skill details, level, note, related projects, and a "jump to Skills" button. Uses shadcn Card.

- [ ] **Step 6.1: Write the file**

```tsx
"use client";

import { ArrowUpRight, X, Layers, Code2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SKILLS, PROJECTS } from "@/lib/data";
import type { Skill } from "@/types";
import { CONSTELLATION_GROUP_COLOR, NODES, type FocusState } from "./constellation-types";

type Props = {
  focus: FocusState;
  onClose: () => void;
  onJumpToSkills: (group: Skill["group"]) => void;
};

export function ConstellationPanel({ focus, onClose, onJumpToSkills }: Props) {
  if (!focus) return null;
  const node = NODES[focus.index];
  if (!node) return null;
  const skill = SKILLS.find((s) => s.name === node.name);
  if (!skill) return null;
  const color = CONSTELLATION_GROUP_COLOR[skill.group];

  // best-effort match: projects whose tags include the skill name
  const related = PROJECTS.filter((p) => p.tags.includes(skill.name)).slice(0, 3);

  return (
    <div
      role="dialog"
      aria-label={`${skill.name} details`}
      className="absolute top-4 right-4 bottom-4 w-[min(320px,calc(100%-32px))] z-10 pointer-events-auto"
    >
      <Card className="h-full glass-strong p-5 flex flex-col gap-4 overflow-hidden constellation-panel-enter">
        {/* header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                aria-hidden
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: color, boxShadow: `0 0 6px ${color}` }}
              />
              <span
                className="font-mono text-[9px] tracking-[0.18em] uppercase"
                style={{ color }}
              >
                {skill.group}
              </span>
            </div>
            <h3 className="font-display font-medium text-white text-[22px] leading-tight">
              {skill.name}
            </h3>
            <p className="font-mono text-[10px] text-white/40 mt-1">
              level {skill.level}/100 · {skill.note ?? "core tool"}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close panel"
            onClick={onClose}
            className="w-8 h-8 grid place-items-center rounded-full text-white/40 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* level meter */}
        <div>
          <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${skill.level}%`,
                background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
                boxShadow: `0 0 8px ${color}66`,
              }}
            />
          </div>
        </div>

        {/* projects using this */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40 mb-2 flex items-center gap-1.5">
            <Layers size={10} />
            Projects using {skill.name}
          </p>
          {related.length === 0 ? (
            <p className="font-sans text-[12px] text-white/40">
              No tagged projects yet.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {related.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url !== "#" ? p.url : "#projects"}
                    target={p.url !== "#" ? "_blank" : undefined}
                    rel={p.url !== "#" ? "noopener noreferrer" : undefined}
                    className="group block p-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.16] hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-[12px] font-medium text-white truncate">
                        {p.title}
                      </span>
                      {p.url !== "#" ? (
                        <ArrowUpRight size={12} className="text-white/40 group-hover:text-white/80 transition-colors" />
                      ) : null}
                    </div>
                    <p className="font-sans text-[10px] text-white/45 truncate mt-0.5">
                      {p.subtitle}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* actions */}
        <div className="pt-2 border-t border-white/[0.06] flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onJumpToSkills(skill.group)}
            className="flex-1 h-9 rounded-full border-white/15 text-white/85 hover:text-white hover:border-white/30"
          >
            <Code2 size={12} className="mr-1.5" />
            View in Skills
          </Button>
          <Badge
            variant="secondary"
            className="bg-white/[0.04] text-white/55 border border-white/[0.08] font-mono text-[9px] tracking-[0.14em] uppercase"
          >
            /now
          </Badge>
        </div>
      </Card>
    </div>
  );
}
```

- [ ] **Step 6.2: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 6.3: Commit**

```bash
git add src/components/three/constellation/constellation-panel.tsx
git commit -m "feat(constellation): focus side panel (shadcn Card)"
```

---

## Task 7: Add panel animation CSS

**Files:**
- Modify: `src/app/globals.css` (append at the bottom)

**Why:** The panel needs a slide-in-from-right animation. Tailwind utility classes don't cover this directly.

- [ ] **Step 7.1: Append CSS keyframes**

Add to the end of `globals.css`:

```css
/* ── Constellation focus panel ─────────────────────────────────── */
@keyframes constellation-panel-enter {
  0%   { opacity: 0; transform: translate3d(20px, 0, 0) scale(0.96); }
  100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
.constellation-panel-enter {
  animation: constellation-panel-enter 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
```

- [ ] **Step 7.2: Commit**

```bash
git add src/app/globals.css
git commit -m "feat(constellation): focus panel slide-in animation"
```

---

## Task 8: Create `constellation-legend.tsx` (bottom legend)

**Files:**
- Create: `src/components/three/constellation/constellation-legend.tsx`

**Why:** Replaces the old hero-globe legend. Shows the network meta + a few color-group chips.

- [ ] **Step 8.1: Write the file**

```tsx
import { Network, Layers, MousePointerClick, Move } from "lucide-react";

export function ConstellationLegend() {
  return (
    <div className="mt-3 flex flex-col gap-2 pointer-events-none">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase text-[var(--color-blue)]">
          <Network size={11} strokeWidth={1.6} />
          Network · 46 skills
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase text-[var(--color-teal)]">
          <Layers size={11} strokeWidth={1.6} />
          8 groups
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase text-[var(--color-violet)]">
          <Move size={11} strokeWidth={1.6} />
          drag · orbit
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] uppercase text-white/60">
          <MousePointerClick size={11} strokeWidth={1.6} />
          click · focus
        </span>
      </div>
    </div>
  );
}
```

- [ ] **Step 8.2: Commit**

```bash
git add src/components/three/constellation/constellation-legend.tsx
git commit -m "feat(constellation): legend strip"
```

---

## Task 9: Create `constellation-scene.tsx` (composes everything)

**Files:**
- Create: `src/components/three/constellation/constellation-scene.tsx`

**Why:** The main composition. Mounts the three R3F pieces (edges, nodes, interactions) and the DOM side panel inside an absolute-positioned wrapper. This is the single component the hero imports.

- [ ] **Step 9.1: Write the file**

```tsx
"use client";

import { useCallback, useState } from "react";
import { ConstellationNodes } from "./constellation-nodes";
import { ConstellationEdges } from "./constellation-edges";
import { ConstellationInteractions } from "./constellation-interactions";
import { ConstellationPanel } from "./constellation-panel";
import { type FocusState } from "./constellation-types";
import type { Skill } from "@/types";

export function ConstellationScene() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus]   = useState<FocusState>(null);

  const handleJumpToSkills = useCallback((group: Skill["group"]) => {
    // Close panel + focus
    setFocus(null);
    // Smooth-scroll to the skills section
    const el = document.getElementById("skills");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    // Fire a global event the skills tabs component listens to
    window.dispatchEvent(new CustomEvent("constellation:jump", { detail: { group } }));
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full">
      {/* Edges first (behind), then nodes (on top) */}
      <ConstellationEdges hovered={hovered} focusIndex={focus?.index ?? -1} />
      <ConstellationNodes
        hovered={hovered}
        focus={focus}
        onHover={setHovered}
        onClick={(i) => setFocus({ index: i })}
      />
      <ConstellationInteractions
        onHoverChange={setHovered}
        onFocusChange={setFocus}
      />
      {/* DOM side panel — always mounted so it can animate out cleanly */}
      <ConstellationPanel
        focus={focus}
        onClose={() => setFocus(null)}
        onJumpToSkills={handleJumpToSkills}
      />
    </div>
  );
}
```

- [ ] **Step 9.2: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 9.3: Commit**

```bash
git add src/components/three/constellation/constellation-scene.tsx
git commit -m "feat(constellation): main scene composition"
```

---

## Task 10: Wire `constellation:jump` event into `SkillsTabs`

**Files:**
- Modify: `src/components/skills/skills-tabs.tsx`

**Why:** The `ConstellationPanel` dispatches a `constellation:jump` global event when the user clicks "View in Skills". The skills tabs component should listen and pre-select the matching group tab.

- [ ] **Step 10.1: Add an effect inside `SkillsTabs`**

Open `src/components/skills/skills-tabs.tsx`. Add a `useEffect` that listens for the event:

```tsx
useEffect(() => {
  const onJump = (e: Event) => {
    const group = (e as CustomEvent<{ group: SkillGroup }>).detail?.group;
    if (group) setActive(group);
  };
  window.addEventListener("constellation:jump", onJump);
  return () => window.removeEventListener("constellation:jump", onJump);
}, []);
```

Place this immediately after the existing `const [active, setActive] = useState(...)` line.

- [ ] **Step 10.2: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors. `SkillGroup` is already imported in the file.

- [ ] **Step 10.3: Commit**

```bash
git add src/components/skills/skills-tabs.tsx
git commit -m "feat(skills): listen for constellation:jump event"
```

---

## Task 11: Swap `Scene` for `ConstellationScene` in `hero-globe.tsx`

**Files:**
- Modify: `src/components/hero/hero-globe.tsx`

**Why:** The hero needs to render the new Constellation instead of the old `<Scene />` R3F scene.

- [ ] **Step 11.1: Update the imports and JSX**

Open `src/components/hero/hero-globe.tsx`. Replace the entire file with:

```tsx
import { ConstellationScene } from "@/components/three/constellation/constellation-scene";
import { ConstellationLegend } from "@/components/three/constellation/constellation-legend";

/**
 * HeroGlobe — placeholder name retained for import stability. Now hosts the
 * 3D Constellation (skill network) in place of the old Earth-globe.
 *   • Desktop (lg+): interactive constellation on the right column
 *   • Mobile: small decorative cluster in the bottom-right (non-interactive)
 */
export function HeroGlobe() {
  return (
    <>
      <div className="hidden lg:block relative w-full h-[560px] overflow-visible">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(120%,520px)] h-[min(120%,520px)] rounded-full bg-[var(--color-blue)]/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90%,420px)] h-[min(90%,420px)] rounded-full bg-[var(--color-violet)]/8 blur-2xl pointer-events-none" />

        <div className="relative w-full h-full overflow-visible">
          <ConstellationScene />
        </div>

        <ConstellationLegend />
      </div>

      {/* Mobile / tablet: decorative cluster, non-interactive */}
      <div
        className="lg:hidden relative w-full h-[240px] pointer-events-none overflow-hidden"
        aria-hidden
      >
        <ConstellationScene />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent pointer-events-none" />
      </div>
    </>
  );
}
```

- [ ] **Step 11.2: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 11.3: Commit**

```bash
git add src/components/hero/hero-globe.tsx
git commit -m "feat(hero): swap globe for Constellation scene"
```

---

## Task 12: Update the mobile cluster appearance

**Files:**
- Modify: `src/components/three/constellation/constellation-scene.tsx`

**Why:** On mobile, the constellation should be a small, faded, non-interactive cluster — not a full screen-filling interactive scene. The `ConstellationScene` is the same component, but it should be wrapped in a div that caps its size and reduces its visual weight on mobile.

This task is a **no-op** if Task 11 already handles it. Verify by reading `hero-globe.tsx` and the mobile branch — the current mobile branch is:

```tsx
<div
  className="lg:hidden relative w-full h-[240px] pointer-events-none overflow-hidden"
  aria-hidden
>
  <ConstellationScene />
  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent pointer-events-none" />
</div>
```

This is sufficient: `pointer-events-none` disables all interaction; `h-[240px]` + `overflow-hidden` caps the size; the gradient overlay fades the bottom into the page background.

- [ ] **Step 12.1: No code change required.**

If you want to further reduce the mobile cluster's size or opacity, add `opacity-40` to the wrapper. This is a polish step, not a hard requirement.

- [ ] **Step 12.2: Commit (skip if no change)**

```bash
# only if a polish edit was made
git add src/components/three/constellation/constellation-scene.tsx
git commit -m "polish(constellation): reduce mobile cluster opacity"
```

---

## Task 13: Final verification

**Files:** none (verification only)

- [ ] **Step 13.1: Type-check**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 13.2: Production build**

Run: `npx next build`
Expected: build succeeds, 3 static pages generated, no errors.

- [ ] **Step 13.3: Dev server**

Run: `npx next dev -p 8765` (in a background task)
Then in another shell: `curl -I http://localhost:8765/`
Expected: HTTP 200, HTML mentions `Constellation` or `constellation`.

- [ ] **Step 13.4: Browser smoke test**

Open the page in a browser tab. Verify:
- The hero now shows the constellation (glowing nodes + edges), not the globe
- Auto-rotation is visible (slow drift)
- Hovering a node lights up its cluster
- Clicking a node opens the focus panel from the right
- Pressing Escape closes the panel
- On mobile (or with the browser devtools mobile emulator), the constellation is a small non-interactive cluster in the bottom-right
- The old `globe/*` files are still on disk (check `src/components/three/globe/`) but no longer imported

- [ ] **Step 13.5: Commit verification artefacts**

If anything was tweaked during verification:

```bash
git add -A
git commit -m "chore(constellation): verification tweaks"
```

---

## Out of scope (deferred)

- Editing `SKILL_CONNECTIONS` from the UI
- Saving focused state across reloads
- Sharing a focused node via URL
- Skill search / filter inside the constellation
- Analytics on hover/click events
- Removing the old `globe/*` files from disk (blocked by safety policy; the policy is to overwrite with `export {};` no-ops, but the file structure decision is to leave them as historical artefacts)
