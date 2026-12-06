# Curated Skill Connections — Design Spec

**Date:** 2026-08-25
**Status:** Approved (per `ask_user` 2026-08-25 14:38 PKT — option 3
"all core, no eco/tangential" + option 1 "spec + commit")
**Branch:** `v1_updates`

## 1. Problem

The current `SKILL_CONNECTIONS` (in `src/lib/data.ts`) is a flat list of
41 `readonly [string, string]` pairs. Many of them don't tell the
story the user wants:

- "React" ↔ "Electron" — no direct relationship (Electron runs on
  Node.js, not React)
- "Figma" ↔ "Storybook" — Storybook isn't in the curated 32-skill
  list, so the edge is silently dropped by
  `constellation-types.ts` → the viewer sees fewer lines than they
  expect
- "React Native" ↔ "Expo" — same: Expo isn't in the list, edge is
  dropped
- "PWA" ↔ "Service Worker" — same
- "React" ↔ "Redux Toolkit" — the user dropped Redux Toolkit from
  the curated list (replaced by Zustand), so this edge is also
  dropped

The rendered graph is therefore a mess of random connections that
neither say "React uses these libraries" nor "Next.js deploys to
Vercel". The user wants the graph to *convey the actual message*:
"here is the stack, here is how it composes".

## 2. Design

### 2.1 Curated edge list

Replace the 41-entry list with a curated 35-entry list. Every edge
connects two skills that actually work together. No dropped edges.

The list, grouped by what it tells the viewer:

**Language family**
- `TypeScript ↔ JavaScript`

**Primary stack ↔ core tools**
- `TypeScript ↔ React`
- `TypeScript ↔ Next.js`
- `TypeScript ↔ Node.js`
- `TypeScript ↔ Vite`
- `JavaScript ↔ React`
- `JavaScript ↔ Node.js`
- `React ↔ Next.js`
- `React ↔ React Hook Form`
- `React ↔ TanStack Query`
- `React ↔ Zustand`
- `React ↔ Framer Motion`
- `React ↔ shadcn/ui`
- `React ↔ Material UI`
- `React ↔ React Native`
- `React ↔ Three.js`
- `React ↔ PWA`
- `Next.js ↔ Vercel`
- `Next.js ↔ tRPC`
- `Next.js ↔ Tailwind CSS`
- `Next.js ↔ PostgreSQL`
- `Node.js ↔ tRPC`
- `Node.js ↔ Supabase`
- `Node.js ↔ Electron`
- `Node.js ↔ Jest`
- `Node.js ↔ PWA`

**Tool ↔ tool (ecosystem)**
- `shadcn/ui ↔ Tailwind CSS`
- `shadcn/ui ↔ Framer Motion`
- `Tailwind CSS ↔ Framer Motion`
- `TanStack Query ↔ tRPC`
- `TanStack Query ↔ Supabase`
- `Supabase ↔ PostgreSQL`
- `tRPC ↔ PostgreSQL`
- `R3F ↔ Three.js`
- `GSAP ↔ Framer Motion`
- `Figma ↔ Tailwind CSS`
- `Figma ↔ shadcn/ui`
- `Vite ↔ React`
- `Git ↔ GitHub Actions`
- `GitHub Actions ↔ Vercel`
- `Playwright ↔ Jest`
- `React Native ↔ TypeScript`
- `HTML5 ↔ CSS3 / SCSS`

35 edges. Every one is a real, meaningful relationship.

### 2.2 No `kind` field

The user picked "all core, no eco/tangential". So the data stays as
the existing shape: `readonly [string, string][]`. The edge shader
in `constellation-edges.tsx` doesn't need to change. The visual is
unchanged: per-endpoint group color gradient, per-edge flow pulse,
soft endpoint fade.

### 2.3 What reads as a story

With this curated list, a viewer can see at a glance:

- **TypeScript + JavaScript** sit at the very centre, with a
  bright line between them (same family)
- **React** radiates out to its actual ecosystem: React Hook Form,
  TanStack Query, Zustand, Framer Motion, shadcn/ui, Material UI,
  React Native, Three.js, PWA
- **Next.js** deploys to Vercel, talks to tRPC, uses Tailwind CSS
  + shadcn/ui, and reads/writes PostgreSQL
- **Node.js** runs tRPC, Supabase, Electron, Jest, PWA
- **shadcn/ui + Tailwind CSS + Framer Motion** form a tight UI
  triangle
- **Supabase + PostgreSQL** are the data layer
- **Three.js + R3F** are the 3D pair
- **Figma** connects to Tailwind CSS + shadcn/ui (design hand-off)
- **Git → GitHub Actions → Vercel** is the deploy chain

No more random "React ↔ Electron" or "Figma ↔ Storybook" (dropped).

## 3. Files to change

| File | Change |
|---|---|
| `src/lib/data.ts` | Replace the `SKILL_CONNECTIONS` array with the 35-entry curated list. |
| (other files) | Unchanged — the data shape stays `readonly [string, string][]`, `EDGES` in `constellation-types.ts` is already a derived index-pair list, and the edge shader in `constellation-edges.tsx` is already correct. |

## 4. Acceptance

- Every visible edge in the constellation connects two skills that
  actually work together
- React's neighbourhood: React Hook Form, TanStack Query, Zustand,
  Framer Motion, shadcn/ui, Material UI, React Native, Three.js,
  PWA — its real ecosystem
- Next.js's neighbourhood: Vercel, tRPC, Tailwind CSS, PostgreSQL —
  its real neighbours
- Node.js's neighbourhood: tRPC, Supabase, Electron, Jest, PWA —
  its real runtime surface
- No "React ↔ Electron" or other random/non-meaningful edges
- Total edge count: 35 (was 41, with 6+ silently dropped)

## 5. Rollout

Spec → one commit → hand off for the user to test. No further
permission required (per the prior "no need for my permission"
response on the approval card).
