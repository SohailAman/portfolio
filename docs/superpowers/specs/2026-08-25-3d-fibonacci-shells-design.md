# Constellation — 3D Fibonacci Concentric Shells

**Date:** 2026-08-25
**Status:** Approved (per `ask_user` 2026-08-25 14:56 PKT — option 1
"Fibonacci sphere")
**Branch:** `v1_updates`

## 1. Problem

The previous commit (`ab388f4`) put all 32 nodes in the **xy-plane**
(phi = π/2, z = 0). From the camera at (0, 0, 7) they look like
circles, but they're genuinely 2D — there's no depth. The user
rejected this as "whatever the fuck this is" and asked for a 3D
structure.

The earlier 3D-sphere build (commit `c45e2be`) had depth but used
random theta per node (`seededRandom`), which produced a visual
cloud, not a structured 3D arrangement. The user rejected that too.

This design combines both: a **3D structure** (concentric shells
with nodes at various latitudes) that is also **structured**
(Fibonacci sphere distribution — the standard way to evenly
distribute N points on a sphere).

## 2. Design

### 2.1 Layout — 3 concentric 3D shells, Fibonacci distributed

| Shell | Radius | Count | Skills |
|---|---|---|---|
| **Inner** | 1.5 | 5 | TypeScript, JavaScript, Next.js, React, Node.js |
| **Middle** | 3.0 | 14 | Frameworks (5) + Styling (4) + Backend (4) |
| **Outer** | 4.0 | 13 | Tooling (6) + Design (1) + Motion (4) + Markup (2) |

**Fibonacci sphere distribution** per shell:

```
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));   // ≈ 2.39996 rad ≈ 137.5°
for i in 0..N-1:
  y = 1 - (i + 0.5) / N * 2          // y ranges from 1 to -1 (poles to poles)
  radius_at_y = sqrt(1 - y*y)         // radius of the latitude circle
  theta = golden_angle * i            // golden-angle step in longitude
  x = cos(theta) * radius_at_y
  z = sin(theta) * radius_at_y
  position = shellCenter + (x, y, z) * shellRadius
```

This gives an **even, non-random** distribution of N points on a
sphere. Each shell is a globe with nodes at every latitude and
evenly spaced longitudes.

A small ±0.04 rad jitter on theta breaks the perfect grid look
without losing the structured feel.

### 2.2 Camera

```
position    [0, 0, 10]   — outside the outer shell (outer at radius 4)
lookAt      (0, 0, 0)
fov         50
```

The camera is **outside** the outer shell. From the front, the three
shells appear as **concentric circles** (the silhouette of a sphere
is a circle). As the cluster rotates around the y-axis, the 3D
nature is obvious — nodes pass through the front of the camera and
the back.

### 2.3 Sprite rendering — kept from `4e49518`

```
SPRITE_BASE  0.09   (~63 px on a 700 px canvas)
HOVER_BOOST  1.3    (focused node ~82 px)
sizeAttenuation: false   (all icons the same screen size)
```

With `sizeAttenuation: false`, the 3D depth comes from the
**arrangement** (some nodes in front, some behind), the **overlap**
(front sprites cover back ones), and the **connecting lines** (which
trace through 3D space). Perspective foreshortening is disabled, so
every icon reads as the same size regardless of depth.

### 2.4 Click-to-focus — kept from `ab388f4`

Click a node → highlight it (brand colour tint) + detail panel
appears over it. **No camera move** — the node is already in view.

### 2.5 Drag + auto-rotation — kept from `ab388f4`

- **Drag horizontally** → spin around the y-axis (the shells rotate)
- **Drag vertically** → tilt (shells become slight ellipses)
- **Auto-rotation** → 0.04 rad/s around y-axis, pauses 1.5 s after input

### 2.6 Connections, panel, clipping, mobile, background mesh

All kept from the current build:

- 35 curated connections (from `c45e2be`)
- Edge shader: per-endpoint group colour gradient + per-edge flow
  pulse + soft endpoint fade
- Panel smart-flip (anchors above/below the click point)
- No `overflow: hidden` along the constellation path
- Mobile branch: same interactive scene, smaller wrapper
- Inverted background mesh (text LEFT, constellation RIGHT)

## 3. Files to change

| File | Change |
|---|---|
| `src/lib/data.ts` | `buildConstellationLayout` uses Fibonacci sphere distribution per shell: each node gets `theta = golden_angle × i + jitter` and `y = 1 - (i + 0.5) / N × 2`, then `x = cos(theta) × sqrt(1 - y²) × radius` and `z = sin(theta) × sqrt(1 - y²) × radius`. |
| `src/components/three/constellation/constellation-scene.tsx` | Camera position `[0, 0, 10]`, FOV 50. |
| (other files) | Unchanged — brand-icon textures, 35 curated connections, panel smart-flip, no clipping, interactions, mobile all carry over. |

## 4. Acceptance

- The constellation reads as **3 concentric 3D shells** with nodes
  at every latitude and evenly spaced longitudes
- From the front, the shells appear as concentric circles
- As the cluster rotates, the 3D structure is visible — nodes pass
  through the front and back of the camera
- All icons are roughly the same size (~55–65 px)
- Click a node → it highlights + the detail panel appears over it;
  the camera does not move
- Drag horizontally → the shells spin
- Drag vertically → the shells tilt
- 35 curated connections trace meaningful relationships through 3D
  space

## 5. Rollout

Spec → one commit → hand off for the user to test. No further
permission required (per the prior "no need for my permission"
response on the approval card).
