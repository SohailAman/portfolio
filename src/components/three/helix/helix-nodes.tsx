"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  brandColorFor,
  type FocusState,
} from "./helix-types";
import { HELIX_HEIGHT } from "@/lib/data";
import { getBrandIcon } from "./brand-icons";

import type { HelixNode } from "@/lib/data";

type Props = {
  nodes: ReadonlyArray<HelixNode>;
  compact: boolean;
  hovered: number | null;
  focus: FocusState;
  /** called when a node is hovered (index) or un-hovered (null) */
  onHover: (i: number | null) => void;
  /** called when a node is clicked. The event exposes clientX/Y so the
   *  caller can capture the actual click point for panel anchoring (more
   *  stable than re-projecting the 3D position during the focus-zoom lerp). */
  onClick: (i: number, e: { clientX: number; clientY: number }) => void;
};

const HOVER_BOOST = 1.2;
// Tiny breathing pulse so the cluster feels alive. 2 % at 0.55 Hz,
// phased per node so it never breathes in unison.
const PULSE_AMP = 0.02;
const PULSE_HZ = 0.55;
const TMP_COLOR = new THREE.Color();

function heightScale(y: number): number {
  const normalizedHeight = Math.min(1, Math.abs(y) / (HELIX_HEIGHT / 2));
  return 1 + (1 - normalizedHeight) * 0.12;
}

/**
 * Bake a single node's card into a CanvasTexture:
 *   ┌────────────────────┐
 *   │                    │
 *   │     [LOGO]         │   ← brand SVG, ~50% of card area
 *   │                    │
 *   │   · skill name ·   │   ← small text tag
 *   └────────────────────┘
 *
 * The logo is drawn from a real 24x24 Simple-Icon path (CC0) using Path2D
 * so the silhouette is what the brand looks like — not an abbreviation.
 * The text tag is the skill's actual name so the node is unambiguous at
 * a glance. The whole card uses a frosted radial-gradient fill + soft
 * border so the underlying edge lines don't clash with the surface.
 */
function makeLabelTexture(name: string, slug: string | undefined): THREE.CanvasTexture {
  const W = 384;
  const H = 384;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("2D canvas context unavailable");
  }

  // ── Rounded card outline (frosted glass) ─────────────────────
  const pad = 14;
  const x = pad;
  const y = pad;
  const w = W - 2 * pad;
  const h = H - 2 * pad;
  const radius = 56;

  function clipCard(c: CanvasRenderingContext2D) {
    c.beginPath();
    c.moveTo(x + radius, y);
    c.arcTo(x + w, y, x + w, y + radius, radius);
    c.arcTo(x + w, y + h, x + w - radius, y + h, radius);
    c.arcTo(x, y + h, x, y + h - radius, radius);
    c.arcTo(x, y, x + radius, y, radius);
    c.closePath();
  }

  clipCard(ctx);
  const grad = ctx.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H / 2, W * 0.62);
  grad.addColorStop(0, "rgba(28, 36, 60, 0.92)");
  grad.addColorStop(1, "rgba(8, 12, 24, 0.55)");
  ctx.fillStyle = grad;
  ctx.fill();

  // Border
  ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // ── Brand logo (centered, upper area) ───────────────────────
  const icon = slug ? getBrandIcon(slug) : null;
  const LOGO_AREA_TOP = y + 40;
  const LOGO_AREA_BOTTOM = y + h - 110; // leave room for the larger text tag
  const LOGO_AREA_HEIGHT = LOGO_AREA_BOTTOM - LOGO_AREA_TOP;
  const LOGO_SIZE = Math.min(LOGO_AREA_HEIGHT, 140);

  if (icon) {
    // White silhouette at rest; the spriteMaterial.color multiplies the
    // texture, so on focus we tint the WHOLE card (bg + logo) to the
    // brand color, then re-bake a focused card with white logo on top.
    // For the at-rest bake we just draw the path in white.
    const path2d = new Path2D(icon.d);
    ctx.save();
    // Translate to card center, scale 24x24 viewBox to LOGO_SIZE
    ctx.translate(W / 2 - LOGO_SIZE / 2, LOGO_AREA_TOP + LOGO_AREA_HEIGHT / 2 - LOGO_SIZE / 2);
    ctx.scale(LOGO_SIZE / 24, LOGO_SIZE / 24);
    ctx.fillStyle = "#ffffff";
    ctx.fill(path2d);
    ctx.restore();
  } else {
    // No icon — show the first letter as a graceful fallback.
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.font = "700 96px ui-sans-serif, -apple-system, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(name.charAt(0).toUpperCase(), W / 2, LOGO_AREA_TOP + LOGO_AREA_HEIGHT / 2);
  }

  // ── Name tag (larger, more prominent under the logo) ─────────
  // The user reported that the text had become invisible at the
  // smaller card size. Bumped from 24px → 38px, weight 600 → 700,
  // and increased letter-spacing a touch so the name reads even at
  // a glance. The logo area was reduced (140 max, was 150) to make
  // room.
  ctx.fillStyle = "rgba(255,255,255,0.96)";
  ctx.font = "700 38px ui-sans-serif, -apple-system, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // Trim long names (e.g. "Bootstrap / RB" → "Bootstrap")
  const tag = name.length > 12 ? `${name.slice(0, 11)}…` : name;
  ctx.fillText(tag, W / 2, y + h - 60);

  // Small dot accent above the tag — reads as a "•" separator
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.beginPath();
  ctx.arc(W / 2, y + h - 95, 4, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function HelixNodes({ nodes, compact, hovered, focus, onHover, onClick }: Props) {
  // One texture per node, generated once. Logos are baked in white at
  // rest; the spriteMaterial.color tints the whole card on hover/focus.
  const textures = useMemo(
    () => nodes.map((n) => makeLabelTexture(n.name, n.slug)),
    [nodes],
  );

  // Pre-compute per-node brand color so we don't re-parse on every frame.
  const colors = useMemo(() => nodes.map(brandColorFor), [nodes]);

  const matRefs = useRef<(THREE.SpriteMaterial | null)[]>([]);
  const spriteRefs = useRef<(THREE.Sprite | null)[]>([]);

  // Dispose textures when the component unmounts.
  useEffect(() => {
    return () => {
      textures.forEach((t) => t.dispose());
    };
  }, [textures]);

  // Imperatively update per-sprite color + opacity when hover/focus changes.
  useEffect(() => {
    for (let i = 0; i < nodes.length; i++) {
      const mat = matRefs.current[i];
      if (!mat) continue;
      const colorHex = colors[i] ?? "#ffffff";
      TMP_COLOR.set(colorHex);
      if (focus !== null) {
        if (focus.index === i) {
          // Focused node: tinted to brand color at full opacity. The
          // white logo + dark glass multiplies through, producing a
          // bright "spotlight" effect.
          mat.color.copy(TMP_COLOR);
          mat.opacity = 1;
        } else {
          // Everything else: muted to near-white at 0.2 opacity.
          mat.color.set(0xffffff);
          mat.opacity = 0.2;
        }
      } else if (hovered === i) {
        mat.color.copy(TMP_COLOR);
        mat.opacity = 1;
      } else {
        mat.color.set(0xffffff);
        mat.opacity = 0.88;
      }
    }
  }, [hovered, focus, colors, nodes]);

  // Per-node breathing scale + position-driven size. The size factor
  // shrinks with the node's NDC distance from the centre of the camera
  // frustum — the centred node (idle) or the focused node (post-zoom)
  // reads as the visual hero, the rest fall off into the background.
  // The pulse keeps the cluster alive even when scaled small.
  // Per-node breathing scale. With `sizeAttenuation: false` on the
  // sprite, the scale is screen-relative — so this just gives a tiny
  // "alive" pulse around the base size, with a hover/focus boost on
  // top. The 3D feel comes from the arrangement, not from per-sprite
  // size tricks.
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { width, height } = state.size;
    const cardPixels = compact
      ? 1.5 * THREE.MathUtils.clamp(width * 0.062, 20, 28)
      : THREE.MathUtils.clamp(height * 0.065, 30, 52);
    // The diagonal fit changes the camera zoom. Cancel that projection
    // scale so it stretches the helix without enlarging the cards.
    const pixelsPerUnit = (height * state.camera.projectionMatrix.elements[5]!) / 2;
    if (pixelsPerUnit <= 0) return;
    const baseScale = cardPixels / pixelsPerUnit;
    for (let i = 0; i < spriteRefs.current.length; i++) {
      const sprite = spriteRefs.current[i];
      if (!sprite) continue;
      const pulse = 1 + Math.sin(t * PULSE_HZ * Math.PI * 2 + i * 0.6) * PULSE_AMP;
      const boost =
        hovered === i || focus?.index === i
          ? HOVER_BOOST
          : 1;
      const k = compact ? baseScale : 0.065 * heightScale(sprite.position.y) * pulse * boost;
      sprite.scale.set(k, k, 1);
    }
  });

  return (
    <group>
      {nodes.map((node, i) => (
        <sprite
          key={node.name}
          ref={(s) => {
            spriteRefs.current[i] = s;
          }}
          position={node.position}
          scale={[0, 0, 1]}
          onPointerMove={(e) => {
            e.stopPropagation();
            onHover(i);
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            onHover(null);
          }}
          onClick={(e) => {
            e.stopPropagation();
            onClick(i, e);
          }}
        >
          <spriteMaterial
            ref={(m) => {
              matRefs.current[i] = m;
            }}
            map={textures[i]}
            // sizeAttenuation: false makes the sprite render at a
            // constant screen-space size regardless of 3D position.
            // Combined with the 3-band layout, this gives every icon
            // the same on-screen size — "evenly sized" — while the 3D
            // feel comes from the arrangement + overlap + lines +
            // auto-rotation, not from perspective foreshortening.
            sizeAttenuation={false}
            transparent
            depthWrite={false}
            opacity={0.88}
          />
        </sprite>
      ))}
    </group>
  );
}
