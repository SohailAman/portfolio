"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  brandColorFor,
  NODES,
  type FocusState,
} from "./constellation-types";
import { getBrandIcon } from "./brand-icons";

type Props = {
  hovered: number | null;
  focus: FocusState;
  /** called when a node is hovered (index) or un-hovered (null) */
  onHover: (i: number | null) => void;
  /** called when a node is clicked. The event exposes clientX/Y so the
   *  caller can capture the actual click point for panel anchoring (more
   *  stable than re-projecting the 3D position during the focus-zoom lerp). */
  onClick: (i: number, e: { clientX: number; clientY: number }) => void;
};

// Card geometry: square, scaled by the node's skill level AND by the
// node's distance from the camera frustum's centre. The per-frame
// "size-by-position" projection makes the icons that sit at the centre
// of the view prominent while the peripheral ones shrink — but
// gently enough that every node stays readable (≥ ~50 px at IDLE on
// a 913 px viewport).
const SPRITE_BASE = 0.85;       // base size at level 100
const HOVER_BOOST = 1.25;       // grow on hover/focus
// NDC distance thresholds for the size falloff. At ndcDist=0 (centred)
// sizeFactor=1; at ndcDist=FAR_NDC sizeFactor=SIZE_AT_FAR. Previous
// builds were 0.32→0.55, which made the peripheral nodes either
// invisible or visibly smaller than the centre. The user wants
// "evenly sized" icons with only a slight centre emphasis — so the
// falloff is now gentle: 1.0 at the centre, 0.85 at NDC 0.6.
const NEAR_NDC = 0.0;
const FAR_NDC = 0.6;
const SIZE_AT_FAR = 0.85;
// Per-node breathing scale — visible "pop" so users know these are
// clickable. Phased so the cluster never breathes in unison.
const PULSE_AMP = 0.05;
const PULSE_HZ = 0.55;
const TMP_COLOR = new THREE.Color();
const TMP_VEC = new THREE.Vector3();

function smoothstep(a: number, b: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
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
  const LOGO_AREA_TOP = y + 50;
  const LOGO_AREA_BOTTOM = y + h - 90; // leave room for the text tag
  const LOGO_AREA_HEIGHT = LOGO_AREA_BOTTOM - LOGO_AREA_TOP;
  const LOGO_SIZE = Math.min(LOGO_AREA_HEIGHT, 150);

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

  // ── Name tag (small, under the logo) ────────────────────────
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "600 24px ui-sans-serif, -apple-system, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // Trim long names (e.g. "Bootstrap / RB" → "Bootstrap")
  const tag = name.length > 14 ? `${name.slice(0, 13)}…` : name;
  ctx.fillText(tag, W / 2, y + h - 50);

  // Small dot accent above the tag — reads as a "•" separator
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.arc(W / 2, y + h - 84, 3, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function ConstellationNodes({ hovered, focus, onHover, onClick }: Props) {
  // One texture per node, generated once. Logos are baked in white at
  // rest; the spriteMaterial.color tints the whole card on hover/focus.
  const textures = useMemo(
    () => NODES.map((n) => makeLabelTexture(n.name, n.slug)),
    [],
  );

  // Pre-compute per-node brand color so we don't re-parse on every frame.
  const colors = useMemo(() => NODES.map(brandColorFor), []);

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
    for (let i = 0; i < NODES.length; i++) {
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
  }, [hovered, focus, colors]);

  // Per-node breathing scale + position-driven size. The size factor
  // shrinks with the node's NDC distance from the centre of the camera
  // frustum — the centred node (idle) or the focused node (post-zoom)
  // reads as the visual hero, the rest fall off into the background.
  // The pulse keeps the cluster alive even when scaled small.
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { camera } = state;
    for (let i = 0; i < spriteRefs.current.length; i++) {
      const sprite = spriteRefs.current[i];
      if (!sprite) continue;
      // Project the sprite's world position into NDC ([-1, 1] on both
      // axes when on screen). The Z component is the depth — positive
      // means the node is behind the camera's near plane.
      TMP_VEC.copy(sprite.position);
      TMP_VEC.project(camera);
      const ndcDist = Math.hypot(TMP_VEC.x, TMP_VEC.y);
      // Smoothstep falloff: 1.0 at the centre, 0.32 at the edge.
      const sizeFactor =
        1 - smoothstep(NEAR_NDC, FAR_NDC, ndcDist) * (1 - SIZE_AT_FAR);
      const levelScale = 0.88 + (NODES[i]!.level / 100) * 0.2; // smaller range, level still visible
      const pulse = 1 + Math.sin(t * PULSE_HZ * Math.PI * 2 + i * 0.6) * PULSE_AMP;
      const boost =
        hovered === i || focus?.index === i
          ? HOVER_BOOST
          : 1;
      const k = SPRITE_BASE * levelScale * pulse * boost * sizeFactor;
      sprite.scale.set(k, k, 1);
    }
  });

  return (
    <group>
      {NODES.map((node, i) => (
        <sprite
          key={node.name}
          ref={(s) => {
            spriteRefs.current[i] = s;
          }}
          position={node.position}
          scale={[SPRITE_BASE, SPRITE_BASE, 1]}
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
            transparent
            depthWrite={false}
            opacity={0.88}
          />
        </sprite>
      ))}
    </group>
  );
}
