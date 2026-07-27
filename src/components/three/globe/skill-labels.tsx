"use client";

/**
 * SkillLabels — sprites distributed on a Fibonacci lattice around the globe.
 * Each label is a small canvas-rendered pill.
 */

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { makeLabelSprite } from "./label-sprite";
import { GLOBE_LABELS, LABEL_RADIUS } from "./globe-types";

export function SkillLabels() {
  const items = useMemo(
    () =>
      GLOBE_LABELS.map((l, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / GLOBE_LABELS.length);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const pos = new THREE.Vector3(
          LABEL_RADIUS * Math.sin(phi) * Math.cos(theta),
          LABEL_RADIUS * Math.cos(phi),
          LABEL_RADIUS * Math.sin(phi) * Math.sin(theta),
        );
        return { name: l.name, color: l.color, pos, tex: makeLabelSprite(l.name, l.color) };
      }),
    [],
  );

  useEffect(() => {
    return () => {
      items.forEach((it) => it.tex.dispose());
    };
  }, [items]);

  return (
    <group>
      {items.map((it) => (
        <sprite key={it.name} position={it.pos} scale={[0.68, 0.17, 1]}>
          <spriteMaterial map={it.tex} transparent depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}
