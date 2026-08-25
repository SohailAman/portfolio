# Constellation — 3 Flat Concentric Rings

**Date:** 2026-08-25
**Status:** Approved (per `ask_user` 2026-08-25 14:46 PKT — option 1
"pure flat rings" + option 1 "just highlight + panel")
**Branch:** `v1_updates`

## 1. Problem

The current `buildConstellationLayout` (in `src/lib/data.ts`) places
the 32 skills on three concentric bands with a **wide phi range per
band** — the previous commit `c45e2be` deliberately scattered the
nodes in 3D so they'd feel "scattered, not rows". But that 3D
scatter is exactly the "whatever the fuck this is" the user
rejected: the icons look like a random cloud, not a circle.

The user wants a **circular and properly structured interactive
structure** that "fits and suits the portfolio". A flat-ring layout
reads as a clean circle; a 3D-sphere layout reads as a random
cloud.

## 2. Design

### 2.1 Layout — 3 flat concentric rings

| Ring | Radius | Count | Skills |
|---|---|---|---|
| **Inner** | 1.5 | 5 | TypeScript, JavaScript, Next.js, React, Node.js |
| **Middle** | 3.0 | 14 | Frameworks (5) + Styling (4) + Backend (4) |
| **Outer** | 4.5 | 13 | Tooling (6) + Design (1) + Motion (4) + Markup (2) |

**The geometry**

- All three rings sit in the **xy-plane** (`phi = π/2`). They appear
  as **perfect circles** when viewed from the front.
- Within each ring, theta is evenly distributed across `2π`, with a
  small ±0.05 rad jitter so the ring doesn't look like a perfect
  grid.
- The band radius (`BAND_CFG.rMin`, `rMax`) collapses to a single
  value per ring — no radial range, no phi range, no phi jitter.
  The previous `BAND_BY_GROUP` mapping stays so each group of
  skills still belongs to the right ring.

### 2.2 Camera

```
position    [0, 0, 7]   — straight-on, no tilt
lookAt      (0, 0, 0)
fov         50
```

The camera always looks straight at the xy-plane. The rings appear
as **perfect circles**. The user can drag to rotate the view
around the y-axis or tilt it (which makes the rings become slight
ellipses).

### 2.3 Sprite rendering

`sizeAttenuation: false` is kept (from commit `4e49518`). All icons
render at the same screen size regardless of 3D position. With
the flat layout, all icons are at the same depth from the camera
too, so the icons appear as a uniform ring of cards.

```
SPRITE_BASE  0.09   (~63 px on a 700 px canvas)
HOVER_BOOST  1.3    (focused node ~82 px)
```

No NDC falloff. No levelScale jitter.

### 2.4 Click-to-focus — just highlight + panel

The previous build did an "anti-podal" camera centering: the camera
moved to face the focused node. That made sense for a 3D sphere
where nodes could be on the back side. For a **flat layout**, the
node is always in front of the camera. The camera doesn't need to
move.

New behavior on click:

1. Set `focus = { index: i }` — the existing constellation-nodes
   effect highlights the focused node (brand colour tint, full
   opacity) and dims the others (0.2 opacity).
2. The panel appears, anchored at the click point with the smart-flip
   above/below logic.
3. The camera stays put. The user can see the highlighted node
   and the panel in the same view.

This is cleaner: no camera animation, no drift, no projection
math. The panel + highlight is the entire "click → focus"
experience.

### 2.5 Drag + auto-rotation

**Drag** (kept from the current build):
- Horizontal drag → rotate around y-axis (the rings spin)
- Vertical drag → tilt (rings become slight ellipses)

**Auto-rotation** (kept from the current build):
- 0.04 rad/s around y-axis
- Pauses 1.5 s after the last input (drag or click)
- Resumes slowly

### 2.6 Connections, panel, clipping, mobile, background mesh

All kept from the current build:

- 35 curated connections (from `c45e2be`)
- Edge shader: per-endpoint group colour gradient + per-edge flow
  pulse + soft endpoint fade
- Panel smart-flip + projected-centre anchor on settle
- No `overflow: hidden` along the constellation path
- Mobile branch: same interactive scene, smaller wrapper
- Inverted background mesh (text LEFT, constellation RIGHT)

## 3. Files to change

| File | Change |
|---|---|
| `src/lib/data.ts` | `buildConstellationLayout` becomes a flat 3-ring layout: each band has a single radius (1.5 / 3.0 / 4.5), `phi = π/2`, even theta per band, small jitter, no phi scatter. |
| `src/components/three/constellation/constellation-interactions.tsx` | Camera always at `(0, 0, 7)`. Remove the anti-podal focus-target spherical and the focus-zoom lerp. Keep the auto-rotation and drag. Click just sets `focus`; the constellation-nodes effect handles the visual highlight. |
| `src/components/three/constellation/constellation-scene.tsx` | Initial camera `[0, 0, 7]`, FOV 50. Remove the `onSettledProject` callback (the panel anchors to the click point; no projection needed for the flat layout). |
| (other files) | Unchanged — brand-icon textures, connections, panel, mobile, background mesh all carry over. |

## 4. Acceptance

- The constellation reads as **3 concentric circles** when viewed
  from the front
- Inner ring: 5 primary skills, closest to the centre
- Middle ring: 14 ecosystem skills
- Outer ring: 13 supporting tools
- All icons roughly the same size (~55–65 px)
- Click a node → it highlights (brand colour) + the detail panel
  appears over it; the camera does not move
- Drag horizontally → the rings rotate around the y-axis
- Drag vertically → the rings tilt (slight ellipses)
- Auto-rotation is slow and elegant, pauses after input
- 35 curated connections trace meaningful relationships

## 5. Rollout

Spec → one commit → hand off for the user to test. No further
permission required (per the prior "no need for my permission"
response on the approval card).
