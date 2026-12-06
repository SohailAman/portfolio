# Constellation: DNA Double Helix

**Status:** implemented
**Branch:** v1_updates
**Date:** 2026-08-25
**Replaces:** `2026-08-25-3d-fibonacci-shells-design.md`

## Why this spec exists

The Fibonacci sphere shells commit (`b2dfde6`) gave us 3 concentric
spheres of nodes. From the camera's view this still reads as a
*scatter* — each shell has nodes at every latitude, so the silhouette
of the structure is a soft circle and there's no recognisable "shape"
to anchor the eye. Three nodes were also visibly clipped at the right
and bottom edges of the hero (Three.js top, Bun right, Figma bottom).

The user has been frustrated through three visual iterations (scatter
→ flat rings → 3D Fibonacci shells). They explicitly asked for a
"proper structure" and named two acceptable options: **circular** or
**DNA**. The DNA wins because:

- It is *unambiguously* a structure, not a scatter. Anyone who has
  seen a biology textbook or a tech-logo loop recognises the two
  strands + rungs silhouette.
- The bounding box is small and well-defined: width = 2R, height = h.
  No matter how the helix rotates, all 34 sprite centres stay within
  a known volume. We can prove analytically that no card can be cut
  off.
- The rungs (17 structural connections, one per paired node) replace
  the curated 43-edge list as the primary visual. The 43-edge list is
  preserved in `data.ts` for future use but is no longer rendered.

## Geometry

```
       ╱╲   ╱╲   ╱╲   ╱╲        ← strand A
      ╱  ╲ ╱  ╲ ╱  ╲ ╱  ╲
     │    │    │    │    │       ← 17 rungs (base pairs)
      ╲  ╱ ╲  ╱ ╲  ╱ ╲  ╱
       ╲╱   ╲╱   ╲╱   ╲╱        ← strand B
```

- **Strand A:** 17 nodes, the "user-facing" stack — primary (5) +
  frameworks (5) + styling (4: Tailwind, shadcn/ui, MUI, Framer
  Motion) + design (1: Figma) + motion (2: R3F, GSAP).
- **Strand B:** 17 nodes, the "system" stack — styling (1: Bootstrap) +
  backend (4) + tooling (8) + motion (2: Three.js, WebGL) + markup
  (2: HTML5, CSS3).
- **Rungs:** 17 lines, one per paired node `(A[i], B[i])` at the same
  height. These are the structural connections and the only bright
  lines in the scene.

## Math

For node index `i` ∈ [0, 33]:

```
strand       = i < 17 ? "A" : "B"
pair         = i % 17                          // 0..16
t            = pair / 16                        // 0..1 along the height
y            = (t - 0.5) * HELIX_HEIGHT         // [-h/2, h/2]
angle        = t * HELIX_TURNS * 2 * PI        // twist around the Y axis
strandAngle  = strand === "A" ? angle : angle + PI   // B is on the opposite side
x            = HELIX_RADIUS * cos(strandAngle)
z            = HELIX_RADIUS * sin(strandAngle)
```

Constants:

```
HELIX_RADIUS   = 1.3   // world units
HELIX_HEIGHT   = 5.5   // world units
HELIX_TURNS    = 1.5   // full turns over the height — enough to read
                        // as a twist without the structure looping on
                        // itself
CAMERA_Z       = 10    // camera sits well outside the bounding sphere
FOV            = 50    // degrees
SPRITE_BASE    = 0.09  // unchanged — ~63 px on 700 px canvas
```

## Why no overflow is possible

The bounding box of the structure is `[-R, R] × [-h/2, h/2] × [-R, R]`
plus half a sprite on every face (sprites face the camera so the
extension is roughly in the screen-x / screen-y plane).

For the worst-case sprite (top-right-front corner of the bounding
box + sprite padding), the angle from the optical axis is:

```
θ = atan( sqrt( (R + SPRITE_PAD)² + (h/2 + SPRITE_PAD)² ) / (CAMERA_Z - R) )
  = atan( sqrt( (1.3 + 0.42)² + (2.75 + 0.42)² ) / (10 - 1.3) )
  = atan( sqrt(2.96 + 10.05) / 8.7 )
  = atan( 3.60 / 8.7 )
  ≈ 22.5°
```

Half of the vertical FOV is 25°, so the worst-case corner is inside
the frustum with a 2.5° margin. This holds for every camera angle
because the structure is rotationally symmetric around Y.

The aspect-ratio floor case is a 1:2 column (e.g. ultra-narrow
sidebars). The horizontal FOV shrinks but the helix's horizontal
extent (2R = 2.6) is so small that even at a half-horizontal-FOV of
12° the corner is at `atan(1.72 / 8.7) ≈ 11.2°` — still inside.

## Connections

- **17 rungs** (primary, bright, animated flow): `A[i] ↔ B[i]` for
  `i ∈ [0, 16]`. These define the DNA structure and are the only
  edges rendered in full opacity.
- **43 curated connections** (from `SKILL_CONNECTIONS`): preserved in
  `data.ts` for the knowledge-graph view / future use, but **not
  rendered** in the scene. Rendering them on top of the rungs would
  re-create the scatter problem the user has been complaining about.

## Camera & interaction

- Camera at `[0, 0, CAMERA_Z]`, FOV 50. No camera-center on focus.
- Drag to orbit (theta) and tilt (phi), as before.
- Auto-rotate around Y at 0.04 rad/s when idle.
- Click a sprite to focus + open the panel — unchanged.

## Files changed

- `src/lib/data.ts` — `buildConstellationLayout()` rewritten as the
  DNA helix. `SKILL_RUNGS` exported for the edges file. Curated
  `SKILL_CONNECTIONS` preserved but not used by the scene.
- `src/components/three/constellation/constellation-types.ts` —
  `EDGES` now derived from `SKILL_RUNGS`, not `SKILL_CONNECTIONS`.
- `src/components/three/constellation/constellation-edges.tsx` —
  unchanged; it just renders whatever `EDGES` is.
- `src/components/three/constellation/constellation-interactions.tsx`
  — comments updated; `CAMERA_DISTANCE` unchanged (10.0).
- `src/components/three/constellation/constellation-scene.tsx` —
  camera position unchanged; FOV unchanged.

## Out of scope

- Rendering the curated 43 connections (preserved in data, not drawn).
- Sprite-size changes (the existing `0.09` is small enough to fit).
- Hero mesh / column layout (text LEFT, constellation RIGHT — kept).
