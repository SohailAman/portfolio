# Constellation 3-Band Layout — Design Spec

**Date:** 2026-08-24
**Status:** Approved (per `ask_user` response 2026-08-24 22:07 PKT)
**Branch:** `v1_updates`
**Supersedes:** the post-plan "v2 visual overhaul" and "v3 polish" series of
commits on `v1_updates` — this spec captures the design we are converging
on after the user feedback that the previous build was "too small", the
"centre clustered / edges too far" complaint, and the final approval to
proceed with the 3-band concentric layout.

## 1. Problem

The previous build (`944abeb`) combined two changes that worked against
each other:

1. The cluster's radius bands went up to **4.0** units.
2. The size-by-NDC falloff dropped icons at the frustum edge to
   **0.32×** their base size, with `SPRITE_BASE = 0.55`.

Net effect at IDLE (camera radius 8.5, FOV 48, viewport ~1280×913):

- **Centre icon**: 0.55 × 1.0 = 0.55 units → ~50 px on screen. Small but
  readable.
- **Edge icon**: 0.55 × 0.32 = 0.176 units → ~16 px on screen. Effectively
  a dot.
- **Outer band** (3.4–4.0 units) sat at the edge of the visible frustum,
  so the falloff hit it the hardest. The "smaller but readable" icons the
  user expected at the periphery became invisible.

In addition, the layout used a `seededRandom` for theta within each
band, which produced visual clusters and gaps — the user described this
as "the notes in the center are clustered together and the ones are on
the ends are too far". The primary stack (5 skills) all orbited in the
narrow 0.6–1.2 band, so they were genuinely crowded at the centre.

The user also said: "only the icons in the view but in the center
should be big/scale-up" — so the centre-bigger-than-edges idea is
correct, but the magnitudes were wrong.

## 2. Design

### 2.1 Layout — 3 concentric bands, even theta per band

The 32 skills are split into three bands, sized for clear visual
hierarchy:

| Band   | Radius  | Skills (count)         | Group breakdown                                       |
| ------ | ------- | ---------------------- | ----------------------------------------------------- |
| Inner  | 0.5–0.9 | 5 (primary)            | TypeScript, JavaScript, Next.js, React, Node.js      |
| Middle | 1.7–2.4 | 14 (frameworks+styling+backend) | 5 frameworks + 5 styling + 4 backend        |
| Outer  | 2.7–3.3 | 13 (tooling+design+motion+markup) | 8 tooling + 2 design + 4 motion + 2 markup |

Within each band:

- **theta** is evenly distributed across the full 2π, with a small
  ±0.08 rad jitter so the band doesn't look like a perfect grid.
- **phi** is offset per band (inner ≈ 0.5π, middle ≈ 0.6π, outer ≈ 0.7π)
  so each band sits at a slightly different latitude — gives the eye
  paths to follow and avoids the three bands stacking on the same plane
  when viewed from the front.
- **radius** is interpolated within the band's range based on the
  per-skill `level` (higher-level skills sit a touch further from the
  centre, but only within the band — no level-jumping across bands).

Pure / deterministic — same layout on SSR and first CSR, so the
preloader can render the same thing the canvas will.

### 2.2 Camera

|            | Before | After | Why                                |
| ---------- | ------ | ----- | ---------------------------------- |
| IDLE_RADIUS| 8.5    | 7.0   | Cluster fills the column           |
| FOCUSED_RADIUS | 5.5 | 4.6   | Closer feel on focus               |
| FOV        | 48     | 50    | Slightly wider angle               |
| Initial pos | [0, 0.4, 8.5] | [0, 0.4, 7.0] | matches IDLE_RADIUS |

The camera still **centres on the focused node** (anti-podal spherical
+ lerp) — that's the existing behaviour from commit `2b533f5`, kept
intact. The focused node ends up at the centre of the frustum, which
means the panel projects cleanly to the centre and the size-by-NDC
falloff makes the focused node the biggest card on screen by default.

### 2.3 Sizing

|                | Before | After | Why                                |
| -------------- | ------ | ----- | ---------------------------------- |
| SPRITE_BASE    | 0.55   | 0.85  | Centre node reads as a real card, not a dot |
| HOVER_BOOST    | 1.28   | 1.25  | Slightly less so the focus doesn't overpower the rest |
| NDC falloff    | 1.0 → 0.32 over 0..0.85 | 1.0 → 0.55 over 0..0.7 | Gentler; peripheral icons stay readable |
| levelScale     | 0.88 + (lvl/100)×0.2 | unchanged | Level still gives a subtle per-skill variation |

Resulting on-screen sizes at IDLE (~7.6 units → 913px viewport):

- **Centre node**: 0.85 unit × 120px/unit ≈ **100 px** — clearly a card
- **Outer band node (NDC ~0.7)**: 0.85 × 0.55 = 0.47 unit ≈ **55 px** — small but readable
- **Focused node (NDC 0, hover boost 1.25)**: 0.85 × 1.25 = 1.06 unit ≈ **125 px** — the hero

### 2.4 Panel, click, no-clip

Unchanged from the previous design. The panel:

- Anchors at the **click point** at the moment of click (so it appears
  immediately, no race with the camera).
- After the focus-zoom lerp settles, the interactions layer reports
  the focused node's projected position and the scene swaps the panel
  anchor to that point, so the panel always ends up centred over the
  focused node.
- Smart flip: if the click Y is in the upper 45 % of the viewport,
  the panel anchors **below** the click; otherwise above. In practice
  with the centred-node flow, the click is rarely in the upper 45 %
  because the user typically clicks the obvious centre, so the panel
  is almost always above the node.

No `overflow: hidden` anywhere along the constellation path. The body
keeps `overflow-x: hidden` (screen cutoff is allowed per the user).
Decorative blurs live in their own `overflow-hidden` layer beneath the
constellation so they don't bleed into adjacent sections.

### 2.5 Mobile

Unchanged. The mobile branch (`< lg`) is the same interactive scene,
in a smaller `aspect-square` / 340px wrapper with `overflow-visible`.
Sprite scale and falloff are applied per-frame, so they read at the
smaller viewport size without a separate mobile code path.

## 3. Files to change

| File                                          | Change                                                              |
| --------------------------------------------- | ------------------------------------------------------------------- |
| `src/lib/data.ts`                             | Replace `RADIUS_BANDS` + random layout with the 3-band deterministic layout. |
| `src/components/three/constellation/constellation-nodes.tsx` | Bump `SPRITE_BASE` to 0.85; gentler NDC falloff (`SIZE_AT_FAR 0.55`, `FAR_NDC 0.7`). |
| `src/components/three/constellation/constellation-interactions.tsx` | `IDLE_RADIUS 7.0`, `FOCUSED_RADIUS 4.6`. |
| `src/components/three/constellation/constellation-scene.tsx` | Initial camera `[0, 0.4, 7.0]`, FOV 50. |

No changes to: brand icons, panel smart-flip, mobile branch, the
no-clipping rule, or the `constellation:jump` event wiring.

## 4. Acceptance

- All 32 cards visible at IDLE — no icon clipped at the screen edge.
- The 5 primary skills (TypeScript, JavaScript, Next.js, React, Node.js)
  read as the visual centre of the cluster: largest, grouped near the
  middle of the right column.
- Middle + outer band icons are clearly visible (≥ 50 px on a 913 px
  viewport) but smaller than the centre ones.
- Clicking any node → camera centres on it, panel anchors over it,
  no clipping.
- Mobile: same scene, smaller; tap works.

## 5. Rollout

One commit, hand off for the user to test. No further permission
required (per the user's "no need for my permission" response on the
approval card).
