# Constellation `sizeAttenuation: false` + Even-Sized 3D Scatter

**Date:** 2026-08-25
**Status:** Approved (per `ask_user` 2026-08-25 14:27 PKT — option 1
sizeAttenuation:false + option 1 55–65 px)
**Branch:** `v1_updates`

## 1. Problem

The previous build (`0b9e851`) had three concurrent issues:

1. **"way too big"** — `SPRITE_BASE = 0.6` with `sizeAttenuation: true`
   (the Three.js default) means sprites are perspective-scaled. Front
   icons project to ~80 px and back icons to ~35 px on a 700 px canvas.
   The user wanted them noticeably smaller.

2. **"not evenly sized"** — same root cause: perspective scaling
   makes closer icons bigger, so the icons vary by ~2x across the
   cluster. The user wanted "evenly sized" icons.

3. **"not scattered in 3D"** — with perspective scaling, the 3D feel
   comes from *size variation* (closer = bigger). That fights "evenly
   sized", and the result reads as a 2D grid that's been
   perspective-shifted, not as a 3D constellation.

The user also asked to revert the column swap (text LEFT, constellation
RIGHT — original positions) and keep the inverted background mesh
from the last commit.

## 2. Design

### 2.1 Sprite rendering — `sizeAttenuation: false`

Three.js `Sprite` has a `sizeAttenuation` property:

- `true` (default): the sprite is rendered in world units, affected by
  perspective. Closer = bigger.
- `false`: the sprite is rendered at a constant screen size, regardless
  of 3D position. Depth is communicated by overlap and z-order, not by
  size.

Setting it to `false` is the right move for this design because:

- All icons appear at the same screen size → "evenly sized"
- The 3D feel comes from the arrangement (varied theta, phi, radius)
  + overlap (front icons cover back ones) + the connecting lines
  + auto-rotation → "scattered in 3D"
- Both requirements stop fighting each other

### 2.2 Sprite scale

With `sizeAttenuation: false`, the scale is interpreted as a fraction
of the screen. We want ~55–65 px on a 700 px canvas = ~0.08–0.09.

```
SPRITE_BASE = 0.09       // ~63 px on a 700 px canvas
HOVER_BOOST = 1.3        // focused node → ~82 px
```

No `levelScale` jitter, no NDC falloff — the 3D effect comes from the
arrangement, not from per-sprite size tweaks.

### 2.3 Layout — keep the 3-band concentric layout

No change. The previous commit already has:

- Inner band r=0.5–0.9 (5 primary skills)
- Middle band r=1.7–2.4 (14 skills)
- Outer band r=2.7–3.3 (13 skills)
- Even theta per band, wide phi range per band (true 3D scatter)
- Higher-level skills sit a touch further from the centre within the
  band (linear in the level)

### 2.4 Camera

```
IDLE_RADIUS    9.0
FOCUSED_RADIUS 5.5
FOV            50
```

Unchanged. The camera still centres on the focused node.

### 2.5 Hero layout — revert to original positions

```tsx
<Container className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-6 lg:gap-10 items-stretch overflow-visible">
  <div className="order-1 lg:order-1 ...">
    <HeroCopy />        // text LEFT
  </div>
  <div className="order-2 lg:order-2 ...">
    <HeroGlobe />        // constellation RIGHT
  </div>
</Container>
```

The `0b9e851` commit already has this order. Verified.

### 2.6 Background — keep the inverted mesh

`linear-gradient(to_right, transparent 0–38%, dark 72–100%)` — the right
half (constellation) is heavy dark, the left half (text) is transparent so
the FerroBackground's own darkness shows through. Already in `0b9e851`.

### 2.7 Edges

The flow-shader edges are unchanged. With the icons at constant size the
lines carry more of the "3D network" feel.

## 3. Files to change

| File | Change |
|---|---|
| `src/components/three/constellation/constellation-nodes.tsx` | `sizeAttenuation: false` on each `<sprite>`; `SPRITE_BASE 0.6 → 0.09`; `HOVER_BOOST 1.25 → 1.3`; remove the NDC falloff block; remove the per-sprite `levelScale` + pulse (keep a tiny pulse if it helps "alive" feel) |
| (other files) | Unchanged |

## 4. Acceptance

- All 32 icons render at the same screen size (~55–65 px on a 700 px
  canvas). No more "front icons 80 px, back icons 35 px".
- The arrangement reads as 3D because the icons overlap (front covers
  back), the connecting lines trace through 3D space, and the
  auto-rotation makes the depth obvious as the cluster turns.
- Text on the LEFT, constellation on the RIGHT (original positions).
- Right half of the hero is dark (inverted mesh).
- No clipping anywhere along the constellation path.
- Click a node → camera centres, panel anchors over, no drift.

## 5. Rollout

One commit, hand off for the user to test. No further permission
required (per the prior "no need for my permission" response).
