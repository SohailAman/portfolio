# Hero & About polish — design spec

Date: 2026-09-09
Status: draft, awaiting user review
Owner: Mavis (root session `mvs_ef6af12dec614638b99d421ed9101e5f`)

## 1. Background

The hero section and the about section are the two above-the-fold surfaces of
`vibedev-portfolio`. The user has been polishing the hero (DNA constellation,
grab-rotate, spring-back, bigger cards) and is now driving a coordinated
visual upgrade on both surfaces. This spec covers six related asks in one
shot so the work is shipped as a coordinated change rather than ad-hoc
edits.

The DNA-bigger-cards work is **already shipped** in commit `5158978` and is
referenced here only as the visual baseline for the rest of the design.

## 2. Goals

1. **Hero polish** — make the existing constellation + name + custom cursor
   feel like a designed, premium hero. Restyle the name wordmark. Make the
   custom cursor more creative on click. Fix the "stuck" scroll feel.
2. **Action cursor** — the action buttons (Upwork, WhatsApp, See my work,
   View Resume, socials, Send Message) get a target-cursor snap so the
   click target reads clearly. The cursor pattern is a single visual
   system, not two stacked cursors.
3. **About Lanyard** — the profile photo in the about section is the focal
   point of the section. Lifting it into a hanging-physical-card tells
   the "I ship the real thing" story better than a flat photo tile.

## 3. Non-goals

- No new sections, no new content, no copy changes.
- No changes to the project structure (still `v1_updates` branch).
- No changes to other sections (skills, services, projects, testimonials,
  contact) except where action buttons need `data-cursor-target`.
- No new typography licensing — we stay on Space Grotesk + JetBrains Mono.

## 4. Current state (at HEAD = `5158978`)

| File | Status | Notes |
|---|---|---|
| `src/lib/data.ts` | committed | DNA constants (R=5, h=30, STRAND_SIZE=10) + 10/10 strand split |
| `src/components/three/constellation/*` | committed | 20-card DNA, grab-rotate, spring-back, hover label |
| `src/components/common/custom-cursor.tsx` | **uncommitted** | rewrite — click stamp + ring fling + target snap |
| `src/components/hero/hero-copy.tsx` | **uncommitted** | name wordmark restyle + `data-target-cursor` markers |
| `src/components/about/about.tsx` | **uncommitted** | `data-target-cursor` markers on socials |
| `src/components/contact/contact-form.tsx` | **uncommitted** | `data-target-cursor` on Send Message |
| `src/components/about/avatar.tsx` | committed | 200×200 photo + monogram fallback (will be replaced by Lanyard) |

Installed deps (relevant subset):
- `next 16.2.11`, `react 19.2.8`, `three 0.185.1`
- `@react-three/fiber 9.6.1`, `@react-three/drei 10.7.7`
- `tailwindcss 4.3.3`, `simple-icons 15.22.0`, `lucide-react 1.27.0`

NOT installed (need to be added):
- `gsap` — for Target Cursor
- `@react-three/rapier` — for Lanyard physics
- `meshline` — for Lanyard line rendering

Dev server: `bg_d865275d-ea66-4165-88dd-6a57f032804d` is running on
`http://localhost:3000` serving the committed DNA work + the uncommitted
edits (HMR active).

## 5. Sub-project 1 — Hero polish

### 5.1 DNA (already shipped)

No rework. Commit `5158978` stands. 20 cards on a 10×2 strand split, R=5,
h=30, 1 turn, tilt -15°, camera 37.

### 5.2 Name wordmark refresh

**Decision** (per user): wordmark refresh, keep sans, asymmetric stack.

Final design:

```tsx
<h1 className="relative font-display leading-[0.88] tracking-[-0.05em] select-none">
  {/* Eyebrow strip */}
  <div className="flex items-center gap-3 mb-5">
    <span className="inline-flex items-center gap-2 font-mono text-[10px] text-white/40 tracking-[0.22em] uppercase">
      <span className="w-1 h-1 rounded-full bg-[var(--color-teal)] animate-pulse" />
      identity.mark
    </span>
    <span className="h-px w-12 bg-white/15" />
    <span className="font-mono text-[10px] text-white/30 tracking-[0.18em] uppercase">v01</span>
  </div>

  {/* Wordmark — staggered asymmetric stack */}
  <div className="grid">
    <span className="block text-white font-light text-[clamp(54px,11vw,124px)] leading-[0.88] tracking-[-0.04em]">
      Sohail
    </span>
    <span className="block text-[clamp(72px,14.5vw,168px)] leading-[0.86] tracking-[-0.05em] -mt-2 pl-[0.16em]">
      <GradientText className="font-bold italic">Aman</GradientText>
      <span className="text-[var(--color-blue)] font-bold">.</span>
    </span>
  </div>

  {/* Hairline accent */}
  <div aria-hidden className="mt-4 h-px w-2/3 max-w-[420px] bg-gradient-to-r from-[var(--color-blue)]/70 via-[var(--color-violet)]/40 to-transparent" />
</h1>
```

Why:
- `clamp()` keeps the type responsive without breakpoints
- "Sohail" light + "Aman" bold + italic gradient creates hierarchy without
  a font swap
- The `pl-[0.16em]` indent on the second line gives the stack a designed
  cadence (like a wordmark)
- The `identity.mark` eyebrow + hairline + `v01` add a "designed identity"
  feel that matches the rest of the section's data-driven language
- The period keeps its blue brand color

### 5.3 Custom cursor (more creative)

**Behavior**:
- **Default mode** (everywhere on the page): small white dot follows the
  mouse exactly; thin-bordered ring trails with a soft lag (`0.22` lerp)
  and grows on hover over `a, button, [data-cursor-hover]`.
- **Click**:
  - Dot "stamps" at the click point — it stops following the mouse until
    `mouseup`. A 320ms scale pulse (1.0 → 2.2 → 1.0, sin curve) plays
    on the dot. Reads as "I'm precise, this is where I clicked".
  - Ring "flings" outward in the direction of mouse velocity (90px max
    fling) and decays back over ~0.5s. Reads as "the click has weight".
- **Target mode** (over `[data-cursor-target]`): the ring morphs to a
  rounded-rect target reticle (brand-blue border, 5% blue fill,
  `border-radius: 10px`, sized to the target with 6px padding) that
  surrounds the element. The dot stays at the centre of the target.
  On leave, the ring returns to the default lag trail.

Implementation is already drafted (uncommitted in
`src/components/common/custom-cursor.tsx`):
- All motion is `requestAnimationFrame`-driven, no CSS transitions on
  transform.
- Mouse coords in refs (never setState) so we don't re-render per pixel.
- Target box read from `getBoundingClientRect()` each frame so
  layout/scroll changes are picked up automatically.
- `prefers-reduced-motion: reduce` skips the pulse + fling.
- Skipped on `pointer: coarse` (touch).
- Hydration-safe via `useState`-gated setup.

**Acceptance**:
- [ ] Idle: dot tracks the mouse, ring lags behind
- [ ] Hover over any link/button: ring grows to 48×48 (current behavior)
- [ ] Hover over `[data-cursor-target]`: ring becomes a rounded rect
      surrounding the target
- [ ] Mousedown (stationary): ring launches down-right 22px and decays;
      dot scales up 2.2x and back
- [ ] Mousedown (moving fast): ring launches in the direction of motion
- [ ] Mouseup: dot resumes tracking; ring continues decaying
- [ ] Touch device: nothing renders
- [ ] Reduced motion: no pulse, no fling

### 5.4 Smooth scrolling

**Problem**: current `html { scroll-snap-type: y mandatory }` plus heavy
WebGL (Ferro background + R3F constellation) makes the page feel "stuck"
during continuous scroll.

**Fix** (3 small changes, in order of impact):

1. **Change `scroll-snap-type`** from `y mandatory` to `y proximity` in
   `src/app/globals.css`. Sections still snap when scroll stops near them,
   but during continuous scroll the user isn't fighting the snap.
2. **Cap DPR on the constellation canvas** at `[1, 1.5]` (was `[1, 1.75]`)
   in `src/components/three/constellation/constellation-scene.tsx`. Lower
   DPR = fewer fragments to shade = smoother scroll on mid-range GPUs.
3. **Lazy-mount the constellation** with a CSS-only `content-visibility:
   auto` on the column wrapper in `src/components/hero/hero.tsx` and a
   `R3F` `frameloop="demand"` toggle. Out-of-view renders skip frames.

(Ferro background is fine — it's already at `opacity: 0.30` and is a
shader, not a render loop, so the cost is amortized per frame.)

**Acceptance**:
- [ ] Scrolling between sections feels smooth, not "jumpy"
- [ ] On a 5-year-old laptop, scroll FPS stays ≥ 55
- [ ] Constellation is invisible (paused) when the hero scrolls out

## 6. Sub-project 2 — Action cursor (Target Cursor)

**Decision** (per user): one cursor, two modes. The existing custom
cursor handles both default and target mode (per §5.3). Target Cursor is
the target-mode half of the same component.

So sub-project 2 is **already covered by §5.3**. The remaining work is:

1. **Rename** the data attribute from `data-target-cursor` to
   `data-cursor-target` (matches reactbits convention).
2. **Audit** all action buttons across the site and add the attribute.
3. **Verify** the target-mode render in the dev server.

Buttons to mark:
- `hero-copy.tsx`: Upwork CTA, WhatsApp CTA, See my work CTA
- `about.tsx`: View Resume, GitHub, LinkedIn, Instagram
- `contact-form.tsx`: Send Message
- (Not marked: form inputs, in-text links, the constellation panel —
  those use the default mode, not the target reticle)

GSAP install: **not needed** for this sub-project. The target mode is
CSS-driven (inline width/height/border-radius) plus a rAF lerp. We only
need GSAP if we later want reactbits' spinning-corner-brackets default
mode (we don't — the user wants the existing custom cursor pattern).

## 7. Sub-project 3 — About Lanyard

**Decision** (per user): replace the Avatar in place. Lanyard sized
~320×420, italic quote moves underneath as a full-width block.

### 7.1 Install dependencies

```bash
npm install @react-three/rapier meshline
```

(Pinning to latest stable; both are widely used in the R3F community.)

### 7.2 Port the component

Create `src/components/about/lanyard.tsx`:

- Port reactbits' `<Lanyard>` source 1:1, scoped to the project
  (replace `import` paths with the project's `@/components/...` and
  `@/lib/...` aliases).
- Use `frontImage: "/images/me.jpg"` (the existing photo, no new asset).
- Tunables:
  - `position: [0, 0, 30]` (default — no change)
  - `gravity: [0, -40, 0]` (default)
  - `fov: 20` (default)
  - `lanyardWidth: 1` (default)
  - `imageFit: "cover"` (default)
- The Canvas wrapper needs `style={{ position: "absolute", inset: 0 }}` so
  it fills the column. The lanyard card is centered at world (0, 0, 0).

### 7.3 About section layout

Before (current):
```
┌────────────────────────┬─────────────────────┐
│  SectionHeader         │  ProfileCard        │
│                        │                     │
│  ┌──────┐              │                     │
│  │ SA   │  "quote..."  │                     │
│  │ 200  │              │                     │
│  └──────┘              │                     │
│                        │                     │
│  [View Resume] [GH]... │                     │
└────────────────────────┴─────────────────────┘
```

After (proposed):
```
┌────────────────────────┬─────────────────────┐
│  SectionHeader         │  ProfileCard        │
│                        │                     │
│  ┌──────────────┐      │                     │
│  │  Lanyard     │      │                     │
│  │  (320×420)   │      │                     │
│  │  photo card  │      │                     │
│  │  swings      │      │                     │
│  └──────────────┘      │                     │
│                        │                     │
│  "quote..." (full)     │                     │
│                        │                     │
│  [View Resume] [GH]... │                     │
└────────────────────────┴─────────────────────┘
```

Changes:
- `about.tsx`: replace the `<Avatar photo={ABOUT.photo} ... size={200} />`
  + the inline italic-quote grid with a new layout block that contains
  `<Lanyard frontImage={ABOUT.photo} />` (height 420, width 320) followed
  by the italic quote as a full-width block.
- Mobile: stack the Lanyard above the quote, full width.
- The `Avatar` component is **kept** (used in the ProfileCard on the
  right column at size 64) — not deleted.

### 7.4 Risk

The Lanyard is a 3D physics simulation. The card will swing in response
to mouse motion, page scroll, and any device-tilt events. If the swing
is too aggressive in the constrained column, we may need to:
- Lock gravity to the local axis only (no horizontal swing)
- Cap the swing angle with a constraint
- Lower the `gravity` magnitude to `-20` so the card settles faster

These tunings are TBD during implementation, after seeing the actual
behaviour in the dev server.

### 7.5 Fallback

If `@react-three/rapier` install fails or causes build issues, fall back
to a CSS-only hanging-card (no physics, just a gentle CSS keyframe swing
on hover). The visual identity of "photo on a hanging card" is preserved;
the realism is sacrificed. Decision to fall back is taken at the
install-failed point, not pre-emptively.

**Acceptance**:
- [ ] Lanyard renders the user's photo on the card front
- [ ] Card swings gently in response to mouse motion (Rapier physics)
- [ ] Card settles in < 1.5s after disturbance
- [ ] Lanyard fits in the left column at 320×420 without clipping
- [ ] Mobile: stacks above the quote
- [ ] No new TypeScript errors
- [ ] `npm run build` succeeds

## 8. Order of execution

1. **Sub-project 1** (no new deps) — commit the uncommitted cursor +
   name + scroll-snap work. One commit. Verify visually.
2. **Sub-project 2** (no new deps) — audit action buttons, rename data
   attribute, verify target-mode render. One commit.
3. **Sub-project 3** (new deps) — install `@react-three/rapier meshline`,
   port Lanyard, replace Avatar in about, tune gravity. One commit.

Sub-projects 1 and 2 ship together as a single "hero polish" PR.
Sub-project 3 ships as a separate "about Lanyard" PR.

## 9. Open questions (resolved during brainstorming)

- **Q**: How should the custom cursor + Target Cursor relate?
  **A**: One cursor, two modes (recommended). The custom cursor's ring
  morphs into a target reticle on `[data-cursor-target]` elements.
- **Q**: Where does the Lanyard go?
  **A**: Replace the Avatar in place. Sized 320×420. Quote moves
  underneath as a full-width block.
- **Q**: Name direction?
  **A**: Wordmark refresh (recommended). Sans, asymmetric stagger,
  identity-mark eyebrow, gradient hairline.

## 10. Risks

- **Lanyard install**: `@react-three/rapier` is heavy and has WASM
  dependencies. If it doesn't build, we fall back to CSS-only.
- **Lanyard perf**: the Rapier physics step runs on the main thread.
  On low-end devices this can drop scroll FPS. Mitigations: lazy-mount,
  pause on out-of-view, reduce physics substeps.
- **Target-cursor test coverage**: hard to unit-test the cursor
  morphing logic. Will rely on visual + manual interaction tests in the
  dev server.
- **Name typography on mobile**: the asymmetric stack + `pl-[0.16em]`
  indent can look weird at small widths. Will tighten the indent on
  `sm:` breakpoint if needed.

## 11. Out of scope (intentionally)

- Lanyard for the hero section (ProfileCard column) — too much
  restructuring for this cycle.
- Spinning-corner-brackets default cursor mode (reactbits' signature
  aesthetic) — the user wants the existing custom cursor pattern, not
  reactbits' own.
- Changes to the ProfileCard on the right column of the about section.
- New fonts. We stay on Space Grotesk + JetBrains Mono.
- Touch-friendly Lanyard interaction (Lanyard is mouse-driven).
