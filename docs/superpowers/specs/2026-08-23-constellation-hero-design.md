# Constellation Hero — Design Spec

**Date:** 2026-08-23
**Status:** Approved (pending written-spec review)
**Owner:** Sohail Aman (VibeDev)

## 1. Overview

Replace the current 3D rotating Earth-globe in the hero section with a **3D
network graph of skills** ("Constellation"). The element becomes a living
constellation of glowing nodes (one per skill from the `SKILLS` data) connected
by edges (relationships between skills). The piece auto-rotates, responds to
mouse, and supports click-to-focus for individual skill detail.

The Constellation is a **clear departure** from the globe:
- 3D **network** (not a sphere with pins on a surface)
- Edges **between** skills (not just labels on a surface)
- Click-to-focus with a **side panel** (not just decorative markers)
- Same brand palette, same R3F stack, same R3F patterns

## 2. Goals

- Hit all three brand feelings in the first 3 seconds:
  - **"I can build anything"** — visible breadth (46+ skill nodes)
  - **"I'm experienced"** — connections between skills show depth of knowledge
  - **"I'm creative"** — abstract 3D network is unique among dev portfolios
- Stay within the existing R3F + Tailwind + shadcn stack — no new dependencies
- Run at 60fps on a mid-range laptop, 30fps on a recent phone
- Be a clear "experience" — interactive, not just a static scene

## 3. Non-goals

- This is **not** a portfolio CMS / editable graph
- No persistent focus state across page reloads
- No analytics on which nodes are hovered/clicked
- No VR / AR / 3D-glasses support
- The globe files stay on disk (safety policy blocks deletion) but are no
  longer imported into the active graph

## 4. Data model

### 4.1 `SKILL_CONNECTIONS`

New const in `src/lib/data.ts`. An array of `[from, to]` tuples where each
side is a `Skill.name`. Edges are **undirected** for rendering. The list
should encode real, opinionated relationships between skills (not random
"everything connects to everything"). Target: **~60 edges**.

Example shape:

```ts
export const SKILL_CONNECTIONS: ReadonlyArray<readonly [string, string]> = [
  ["TypeScript", "React"],
  ["TypeScript", "Next.js"],
  ["TypeScript", "Node.js"],
  ["React", "Next.js"],
  ["React", "Redux Toolkit"],
  // … ~60 total
];
```

### 4.2 Layout seed

Node position is **deterministic** (uses `seededRandom` from `lib/utils`,
seed `0xc0ffee`) so SSR + first client render match. Positions are placed
in 3D using a soft "cluster by group" rule:

- `primary` group nodes cluster near the center (radius 0.5–1.2)
- `frameworks` group nodes in a mid-shell (radius 1.5–2.2)
- `backend`, `tooling`, `design`, `motion` nodes drift outward (radius 2.2–3.0)
- `markup` nodes float in the outer halo (radius 3.0–3.5)
- The placement is noisy so it doesn't look like a perfect lattice

### 4.3 Visual derivation

For each node:
- `size` = clamp(0.04 + (level / 100) * 0.12, 0.05, 0.18)
- `color` = `GROUP_COLORS[skill.group]` (already defined in `globe-types.ts`,
  reused via a shared module or re-imported)

## 5. Components

### 5.1 File structure

```
src/components/three/
  scene.tsx                          (unchanged — still renders <SceneInner/>)
  scene-inner.tsx                    (unchanged — still mounts <GlobeScene/>)
  constellation/                     NEW
    constellation-scene.tsx          main composition
    constellation-types.ts           data + types (incl. SKILL_CONNECTIONS map)
    constellation-nodes.tsx          InstancedMesh of 46 skill nodes
    constellation-edges.tsx          LineSegments with flow shader
    constellation-interactions.tsx   hover/click/focus/drag controller
    constellation-panel.tsx          focus side panel (shadcn Card)
    constellation-legend.tsx         bottom legend (Earth → Network)
  globe/                             (kept on disk, no longer imported)
```

### 5.2 `constellation-scene.tsx`

Top-level R3F component. Composes:
- `constellation-edges` (rendered first, behind nodes)
- `constellation-nodes` (rendered second, on top of edges)
- `constellation-interactions` (no visual, but updates camera + node uniforms)
- `constellation-panel` (DOM, slides in on focus, positioned absolutely
  within the canvas container, glass-strong styling)
- Background lighting (same as globe: ambient + 2 colored point lights)

### 5.3 `constellation-nodes.tsx`

- Uses `THREE.InstancedMesh` with a single shared `SphereGeometry` (low-poly:
  12×8 segments is enough at this size)
- One material per "color group" (8 materials max) so we don't lose
  per-instance color
- Per-frame: updates instance matrix for hover scale, pulse, focus scale
- Uses `frustum culling` from R3F (`<instancedMesh frustumCulled={false}>`)
- Custom `useFrame` callback iterates instances and updates:
  - Position (static, set once)
  - Scale (pulse + hover + focus)
  - Visibility (back-of-camera cull)

### 5.4 `constellation-edges.tsx`

- Single `THREE.LineSegments` with one `BufferGeometry` containing all
  ~60 edges as 2-vertex pairs
- Material: custom `ShaderMaterial` with:
  - `uTime` uniform (animated)
  - Per-vertex `aIntensity` attribute (so the flow gradient can be bright
    on focused edges and dim on others)
  - Per-vertex `aColor` attribute (so the edge color matches the two
    endpoint nodes' colors, interpolated)
- Frustum culled
- Animated flow: a moving gradient pulse along each edge (achieved in
  the fragment shader with a `sin(uv.x * 4 - time)` pattern)

### 5.5 `constellation-interactions.tsx`

- `useThree()` to get `camera` and `gl`
- **Pointer move**: cast a ray from the camera through the mouse position,
  intersect with the instanced mesh, find the closest instance
- **Pointer down + drag**: orbit the camera (spherical-coords around the
  origin), with damping
- **Click**: if pointer didn't move more than 4px between down and up,
  treat as a click → set focused node
- **Escape key / click outside**: exit focus mode
- **Idle**: after 1.5s of no pointer activity, resume auto-rotation
- **Hover state** is held in a `useRef` and exposed via a callback
  (`onHovered` / `onFocused`) so nodes + edges can react without
  re-rendering the React tree

### 5.6 `constellation-panel.tsx`

- Slides in from the right when a node is focused
- Uses shadcn `Card` + `Badge` + `Button`
- Shows: name, level, group, note, "Projects using this" (a 1–3 item
  preview filtered by `projects[].tags` matching the skill name)
- Two actions: "View in Skills ↗" (smooth-scrolls to `#skills` and
  pre-selects the relevant tab via a global event), "Close ✕"

### 5.7 `constellation-legend.tsx`

- Replaces the old `HeroGlobe` legend
- Same visual treatment (3-4 small chips at the bottom of the canvas)
- Items: `Network · 46 skills · 60 connections`, `drag · hover · click`,
  and a small dot for each color group

## 6. Visual treatment

- **Nodes**: small spheres with additive-blended glow halos (back-side
  sphere at 2x scale, opacity 0.25)
- **Edges**: thin lines (1px screen-space), moving gradient flow
- **Background**: keep the existing `FerroBackground` shader, but reduce
  opacity to 15% on the right side (where the constellation is)
- **Focus mode**: subtle vignette (radial gradient overlay at 30% opacity,
  white on the focused node side) + glass-strong side panel
- **Cursor**: blend-difference custom dot (already implemented in
  `CustomCursor`) + `grab` / `grabbing` when over the canvas

## 7. Mobile strategy

- Below `lg` (1024px): render a small decorative cluster (280×280px) in
  the bottom-right corner of the hero, opacity 25%, non-interactive
- `pointer-events: none` on the mobile cluster
- Hero copy takes the full width on mobile
- No tap-to-focus, no drag — touch is reserved for scrolling

## 8. Performance

- 46 instanced nodes (1 draw call) + 1 line-segment mesh (1 draw call) =
  ~2 draw calls for the whole scene
- `dpr={[1, 1.5]}` cap on pixel ratio
- Animation paused when `useInView` reports the hero section is out of
  view (saves battery on phones)
- `frustumCulled={false}` on the instanced mesh because the per-instance
  visibility is computed in JS, not by the GPU
- Mobile decorative cluster uses a separate scene with reduced node count
  (just the `primary` group) to keep the frame rate up

## 9. Hero copy adjustments (no content change, just structure)

The hero copy (`hero-copy.tsx`) already has a typed-out tagline. The
constellation is a passive companion — the copy doesn't need to change.
The `/NOW` card stays as is.

## 10. Testing

- `npx tsc --noEmit` clean
- `npx next build` clean
- Browser smoke test:
  - Idle: scene auto-rotates at ~3.4°/s
  - Hover: a node scales up, its edges glow, others fade
  - Click: camera orbits, side panel slides in from the right
  - Drag: camera orbits with the mouse
  - Double-click on a node: page smooth-scrolls to `#skills` with the
    relevant tab pre-selected
  - Mobile: only the decorative cluster is visible, no interactivity
- 60fps on a mid-range laptop (M1 MacBook Pro or equivalent)
- 30fps on a recent phone (iPhone 13 / Pixel 7)

## 11. Risks

- **R3F + DOM panel**: the side panel is a DOM element, not a 3D object.
  Positioning it inside the canvas container requires careful z-index and
  pointer-events handling. Mitigation: use `position: absolute` with
  `pointer-events: auto`, and stop pointer events on the canvas from
  stealing clicks.
- **InstancedMesh per-instance color**: with 8 groups we have 8 materials.
  This is fine, but if a 9th group is added we'd need to refactor. Mitigation:
  document the limit in the data file.
- **First-paint determinism**: the seeded random layout means SSR + CSR
  match exactly. The animation starts on `useEffect` so the first frame
  is consistent.
- **Performance on low-end phones**: the mobile cluster uses only the
  `primary` group nodes to keep the count low. If a user reports issues
  on very old phones, the cluster can be hidden entirely.

## 12. Acceptance criteria

The change is complete when:
- The hero renders the Constellation in place of the globe
- The Constellation has 46 visible nodes, each a real skill from `SKILLS`
- Edges connect related skills per `SKILL_CONNECTIONS`
- Hovering a node lights up its cluster
- Clicking a node opens the focus panel
- Mobile shows only the decorative cluster, no interactivity
- `tsc` and `next build` are clean
- The page loads and runs at 60fps on a mid-range laptop
- The page loads and runs at 30fps on a recent phone
- All existing hero content (status badge, name, value prop, CTAs,
  value pills, /NOW card) remains unchanged
- The old `globe/*` files are still on disk but not imported

## 13. Out of scope

- Editing `SKILL_CONNECTIONS` from the UI
- Saving focused state across reloads
- Sharing a focused node via URL
- Skill search / filter inside the constellation
- Any analytics on hover/click events
