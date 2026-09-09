# Hero Polish + Action Cursor — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** ship the hero polish + action cursor work as one PR (sub-projects 1 + 2 of the design spec).

**Architecture:** all changes are in `src/components/hero`, `src/components/common`, `src/components/about`, `src/components/contact`, `src/app/globals.css`, and one file in `src/components/three/constellation`. No new dependencies. The DNA bigger-cards work in commit `5158978` is the visual baseline and is not reworked.

**Tech Stack:** Next.js 16.2.11, React 19.2.8, Tailwind 4.3.3, R3F 9.6.1, three 0.185.1, no new deps.

## Global Constraints

- TypeScript strict (already configured in `tsconfig.json`), no `any`, no `// @ts-ignore`.
- Tailwind v4 tokens via `@theme {}` in `src/app/globals.css` — no hard-coded colors outside the token system.
- Mouse reactivity via refs only; never `setState` in mouse handlers.
- Lucide icons only; custom SVGs go in `components/icons/`.
- Data fully dynamic in `src/lib/data.ts` — single source of truth.
- One file = one purpose.
- Commit per task with conventional commit prefix.

## Test Strategy

This project has no test framework configured (no `jest.config`, no `vitest.config`, no Playwright test files). For UI polish tasks, verification is:

1. `npx tsc --noEmit` — catches type errors.
2. `npm run build` — catches integration + bundle errors.
3. Visual review in the dev server at `http://localhost:3000` (HMR active via `bg_d865275d-ea66-4165-88dd-6a57f032804d`).

If a test framework is later added, the cursor behaviour and the constellation layout calculations are the natural targets.

## Files Touched

| File | Change |
|---|---|
| `src/components/common/custom-cursor.tsx` | Rewrite — click-stamp + ring-fling + target-snap (spec §5.3) |
| `src/components/hero/hero-copy.tsx` | Restyle `<h1>` as wordmark; rename `data-target-cursor` → `data-cursor-target` |
| `src/components/about/about.tsx` | Rename `data-target-cursor` → `data-cursor-target` on socials |
| `src/components/contact/contact-form.tsx` | Rename `data-target-cursor` → `data-cursor-target` on Send Message |
| `src/components/three/constellation/constellation-scene.tsx` | Cap DPR at `[1, 1.5]` (was `[1, 1.75]`) |
| `src/app/globals.css` | `scroll-snap-type: y mandatory` → `y proximity` |

---

### Task 1: Rewrite `custom-cursor.tsx` with click-stamp + ring-fling + target-snap

**Files:**
- Modify: `src/components/common/custom-cursor.tsx`

**Spec reference:** design spec §5.3.

**Implementation note:** the existing uncommitted version in the working tree already matches the spec — the implementer should verify it does, then keep it (or rewrite to match if it drifted).

**Steps:**

- [ ] **Step 1: Read current state**

  Read `src/components/common/custom-cursor.tsx` and design spec §5.3. Verify the file matches the spec — three modes (default, click, target), ring-fling in direction of mouse velocity, dot-stamp on click, target-morph on `[data-cursor-target]`. If it doesn't match, rewrite it to the spec.

- [ ] **Step 2: Verify typecheck**

  Run: `npx tsc --noEmit` (from `D:\Mine\vibedev-portfolio`)
  Expected: no errors. If errors, fix inline (no `// @ts-ignore`).

- [ ] **Step 3: Visual check**

  With the dev server running, open `http://localhost:3000` in the browser:
  - Idle: dot tracks the mouse, ring lags behind.
  - Hover over any link/button: ring grows to ~48×48.
  - Hover over `[data-cursor-target]` element: ring morphs to a rounded-rect target reticle surrounding the target.
  - Mousedown (stationary): ring launches down-right ~22px and decays; dot scales up ~2.2× and back.
  - Mousedown (moving fast): ring launches in the direction of motion.
  - Mouseup: dot resumes tracking; ring continues decaying.
  - Touch device: nothing renders.

- [ ] **Step 4: Commit**

  ```bash
  cd D:\Mine\vibedev-portfolio
  git add src/components/common/custom-cursor.tsx
  git commit -m "feat(cursor): click-stamp + ring-fling + target-snap"
  ```

---

### Task 2: Restyle the name wordmark

**Files:**
- Modify: `src/components/hero/hero-copy.tsx` — the `<h1>` block (currently around lines 165–171)

**Spec reference:** design spec §5.2.

**Steps:**

- [ ] **Step 1: Read current state**

  Read `src/components/hero/hero-copy.tsx` lines 165–171 (the `<h1>` block). Verify the uncommitted version already has the wordmark refresh (eyebrow strip, asymmetric stack, hairline accent). If not, apply the spec §5.2 code verbatim.

- [ ] **Step 2: Verify typecheck**

  Run: `npx tsc --noEmit`
  Expected: no errors.

- [ ] **Step 3: Visual check**

  With the dev server running:
  - The eyebrow strip shows: `● identity.mark ── v01`.
  - "Sohail" is light + tracked, on the first line.
  - "Aman." is bold + italic + gradient (with blue period), on the second line, slightly indented.
  - A gradient hairline (blue → violet → transparent) sits under the wordmark, max width 420px.

- [ ] **Step 4: Commit**

  ```bash
  cd D:\Mine\vibedev-portfolio
  git add src/components/hero/hero-copy.tsx
  git commit -m "feat(hero): restyle name as designed wordmark"
  ```

---

### Task 3: Audit + rename `data-target-cursor` → `data-cursor-target`

**Files:**
- Modify: `src/components/hero/hero-copy.tsx` (Upwork, WhatsApp, See my work CTAs)
- Modify: `src/components/about/about.tsx` (View Resume + socials)
- Modify: `src/components/contact/contact-form.tsx` (Send Message)
- Possibly: services CTAs, project "view" links, testimonials "Read on Upwork" if they read as primary actions

**Spec reference:** design spec §6.

**Why the rename:** the reactbits convention is `data-cursor-target`. Our previous name `data-target-cursor` was invented — align it now to the convention for future maintainability.

**Steps:**

- [ ] **Step 1: Find all uses of the old name**

  Run:
  ```bash
  cd D:\Mine\vibedev-portfolio
  Select-String -Path src -Pattern "data-target-cursor" -Recurse
  ```
  Expected: matches in `hero-copy.tsx`, `about.tsx`, `contact-form.tsx`. Note any additional places.

- [ ] **Step 2: Rename to `data-cursor-target`**

  For each match, replace `data-target-cursor` with `data-cursor-target`.

- [ ] **Step 3: Audit other action buttons**

  Look for other primary-action buttons that should be marked but aren't:
  - `src/components/services/` — "Hire me" / "Start a project" CTAs on featured service cards. If they read as a primary action, add `data-cursor-target="action"`.
  - `src/components/testimonials/` — "Read on Upwork" links (if any). Same rule.
  - `src/components/projects/` — project cards themselves are NOT marked (too many, would feel busy). The external "view" link on each card could be.

  For any added, follow the same attribute.

- [ ] **Step 4: Verify typecheck**

  Run: `npx tsc --noEmit`
  Expected: no errors.

- [ ] **Step 5: Visual check**

  With the dev server running, hover over each action button:
  - Ring morphs to a rounded-rect target reticle surrounding the button.
  - Border colour shifts to brand blue.

- [ ] **Step 6: Commit**

  ```bash
  cd D:\Mine\vibedev-portfolio
  git add src/components/hero/hero-copy.tsx src/components/about/about.tsx src/components/contact/contact-form.tsx <any other touched files>
  git commit -m "refactor(cursor): align target marker with reactbits convention (data-cursor-target)"
  ```

---

### Task 4: Smooth scroll fixes

**Files:**
- Modify: `src/app/globals.css` (scroll-snap-type)
- Modify: `src/components/three/constellation/constellation-scene.tsx` (DPR cap)
- Modify: `src/components/hero/hero.tsx` (lazy-mount the constellation column)

**Spec reference:** design spec §5.4.

**Steps:**

- [ ] **Step 1: Change scroll-snap-type to proximity**

  In `src/app/globals.css` find:
  ```css
  html {
    scroll-snap-type: y mandatory;
  ```
  Change to:
  ```css
  html {
    scroll-snap-type: y proximity;
  ```

  Also update the reduced-motion override nearby (line ~148) from `scroll-snap-type: none;` if needed — verify it still reads correctly (it should; `none` is more aggressive than `proximity`).

- [ ] **Step 2: Cap Canvas DPR**

  In `src/components/three/constellation/constellation-scene.tsx`, find the `<Canvas>` element and change:
  ```tsx
  dpr={[1, 1.75]}
  ```
  to:
  ```tsx
  dpr={[1, 1.5]}
  ```

- [ ] **Step 3: Lazy-mount the constellation column**

  In `src/components/hero/hero.tsx`, find the right-column wrapper around `<HeroGlobe />`:
  ```tsx
  <div className="order-2 lg:order-2 -mx-2 sm:mx-0 overflow-visible relative z-2">
    <HeroGlobe />
  </div>
  ```
  Add `content-visibility: auto` via inline style. Note: `content-visibility` interacts with `overflow-visible` — verify the constellation still renders correctly when the user scrolls back to the hero.
  ```tsx
  <div
    className="order-2 lg:order-2 -mx-2 sm:mx-0 overflow-visible relative z-2"
    style={{ contentVisibility: "auto", containIntrinsicSize: "100vh" }}
  >
    <HeroGlobe />
  </div>
  ```

  The `containIntrinsicSize` tells the browser the column's intrinsic size so it can reserve layout space before the content paints.

- [ ] **Step 4: Verify build**

  Run: `npm run build`
  Expected: build succeeds, no new warnings about CSS or R3F.

- [ ] **Step 5: Visual check (perf)**

  With the dev server running, open Chrome DevTools → Performance, record a 5-second scroll through the page. Verify:
  - FPS stays ≥ 55 during continuous scroll.
  - When the hero is off-screen, the constellation pauses (no GPU usage reported).
  - Scrolling between sections feels smooth, not "jumpy" or "stuck".

- [ ] **Step 6: Commit**

  ```bash
  cd D:\Mine\vibedev-portfolio
  git add src/app/globals.css src/components/three/constellation/constellation-scene.tsx src/components/hero/hero.tsx
  git commit -m "perf(hero): smooth scroll — proximity snap, lower DPR, lazy mount"
  ```

---

### Task 5: Final verification

**Steps:**

- [ ] **Step 1: Production build**

  Run: `npm run build`
  Expected: succeeds, no errors, no new warnings.

- [ ] **Step 2: Walk the site**

  With the dev server running, walk the entire page top to bottom:
  - Hero: scroll feels smooth; DNA is 20 cards on a helix, tilted 15°; name reads as designed wordmark; cursor behaves per spec §5.3.
  - About: action buttons trigger target-snap; nothing regressed.
  - Skills, Services, Projects, Testimonials, Contact: nothing regressed; the cursor behaves the same way across all of them.

- [ ] **Step 3: Visual sign-off with the user**

  Show the user the page. Note any changes they request as a follow-up.

- [ ] **Step 4: Tag the merge**

  If the user is happy, suggest tagging the merge (e.g. `v1.1-hero-polish`) — only do this if the user explicitly asks.

- [ ] **Step 5: Hand off to sub-project 3**

  Once sub-projects 1 + 2 are merged, invoke the Lanyard implementation plan (`docs/superpowers/plans/2026-09-09-about-lanyard.md`).
