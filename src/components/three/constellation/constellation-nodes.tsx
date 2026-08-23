"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  abbreviate,
  CONSTELLATION_GROUP_COLOR,
  NODES,
  type FocusState,
} from "./constellation-types";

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

// Bigger base scale — readable at the closer camera distance (IDLE_RADIUS=6.5).
const SPRITE_BASE_W = 0.7;
const SPRITE_BASE_H = 0.35;
const HOVER_BOOST = 1.25;
// Per-node pulse amplitude: 0.88 → 1.12. Larger so each node visibly
// "breathes" through the auto-rotation and pulls the eye toward it.
const PULSE_AMP = 0.12;
const TMP_GROUP_COLOR = new THREE.Color();

/**
 * Build a CanvasTexture for one skill label: a rounded-rect "card" with a
 * soft radial fill (reads as a frosted/blurred backdrop) and a subtle border,
 * then the abbreviation drawn in white on top. The material color multiplies
 * the texture, so the actual rendered color is `material.color` — letting us
 * shift every card to white at rest and the group color only on hover/focus
 * without re-baking any textures.
 */
function makeLabelTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("2D canvas context unavailable");
  }

  const pad = 10;
  const x = pad;
  const y = pad;
  const w = canvas.width - 2 * pad;
  const h = canvas.height - 2 * pad;
  const radius = 24;

  // Rounded-rect path
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + radius, radius);
  ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius);
  ctx.arcTo(x, y + h, x, y + h - radius, radius);
  ctx.arcTo(x, y, x + radius, y, radius);
  ctx.closePath();

  // Soft radial fill — darker in the center, fading toward the edge.
  // Simulates a frosted/blurred backdrop so the text is always readable
  // even when edges/lines pass behind the card.
  const grad = ctx.createRadialGradient(
    canvas.width / 2,
    canvas.height / 2,
    0,
    canvas.width / 2,
    canvas.height / 2,
    canvas.width / 2,
  );
  grad.addColorStop(0, "rgba(15, 22, 42, 0.88)");
  grad.addColorStop(1, "rgba(8, 12, 24, 0.55)");
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle border
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Text
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 64px ui-sans-serif, -apple-system, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function ConstellationNodes({ hovered, focus, onHover, onClick }: Props) {
  // One texture per node, generated once.
  const textures = useMemo(
    () => NODES.map((n) => makeLabelTexture(abbreviate(n.name))),
    [],
  );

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
      const groupHex = CONSTELLATION_GROUP_COLOR[NODES[i]!.group];
      TMP_GROUP_COLOR.set(groupHex);
      if (focus !== null) {
        if (focus.index === i) {
          mat.color.copy(TMP_GROUP_COLOR);
          mat.opacity = 1;
        } else {
          mat.color.set(0xffffff);
          mat.opacity = 0.22;
        }
      } else if (hovered === i) {
        mat.color.copy(TMP_GROUP_COLOR);
        mat.opacity = 1;
      } else {
        mat.color.set(0xffffff);
        mat.opacity = 0.85;
      }
    }
  }, [hovered, focus]);

  // Per-node breathing scale — phase offset so nodes pop at different
  // times as the constellation auto-rotates. Hovered or focused nodes
  // get an additional 1.25x boost so they read as "the one to click".
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < spriteRefs.current.length; i++) {
      const sprite = spriteRefs.current[i];
      if (!sprite) continue;
      const pulse = 1 + Math.sin(t * 1.0 + i * 0.5) * PULSE_AMP;
      const boost = hovered === i || focus?.index === i ? HOVER_BOOST : 1;
      const k = pulse * boost;
      sprite.scale.set(SPRITE_BASE_W * k, SPRITE_BASE_H * k, 1);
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
          scale={[SPRITE_BASE_W, SPRITE_BASE_H, 1]}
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
            opacity={0.85}
          />
        </sprite>
      ))}
    </group>
  );
}
