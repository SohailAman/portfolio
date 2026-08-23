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
  /** called when a node is clicked (index) */
  onClick: (i: number) => void;
};

const SPRITE_BASE_W = 0.5;
const SPRITE_BASE_H = 0.25;
const HOVER_BOOST = 1.15;
const TMP_GROUP_COLOR = new THREE.Color();

/**
 * Build a CanvasTexture with the abbreviation drawn in white. Each sprite's
 * material color is then multiplied with this texture, so the actual rendered
 * color is `material.color` — letting us shift all nodes to white at rest and
 * the group color only on hover/focus without re-baking any textures.
 */
function makeLabelTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    // SSR / no-DOM fallback: produce a 1x1 white texture so the sprite still
    // renders something. The component is "use client" so this branch should
    // not run in practice, but a defensive throw keeps the type honest.
    throw new Error("2D canvas context unavailable");
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 72px ui-sans-serif, -apple-system, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 64);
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
  // We avoid React re-renders here by writing to the material refs directly.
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

  // Subtle per-node pulse + hover boost via per-frame scale updates.
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < spriteRefs.current.length; i++) {
      const sprite = spriteRefs.current[i];
      if (!sprite) continue;
      // 0.97 → 1.03 breathing
      const pulse = 1 + Math.sin(t * 1.4 + i * 0.7) * 0.03;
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
            onClick(i);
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
