"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  CONSTELLATION_GROUP_COLOR,
  NODES,
  sizeForLevel,
  type FocusState,
} from "./constellation-types";

const TMP_OBJ = new THREE.Object3D();
const TMP_COLOR = new THREE.Color();

type Props = {
  hovered: number | null;
  focus: FocusState;
  /** called when a node is hovered (index) or un-hovered (null) */
  onHover: (i: number | null) => void;
  /** called when a node is clicked (index) */
  onClick: (i: number) => void;
};

export function ConstellationNodes({ hovered, focus, onHover, onClick }: Props) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const haloRef = useRef<THREE.InstancedMesh>(null);

  // Per-frame updates: pulse, hover, focus, scene-level cull.
  useFrame((state) => {
    const mesh = ref.current;
    const halo = haloRef.current;
    if (!mesh || !halo) return;
    const t = state.clock.elapsedTime;
    const cam = state.camera.position;
    const focusIdx = focus?.index ?? -1;

    // Scene-level cull: show the mesh whenever the camera is outside the
    // sphere (which is always true at our IDLE_RADIUS=8 and FOCUSED_RADIUS=3.6).
    // The original per-instance facing test was hoisted to scene level, but the
    // band logic was inverted — at idle the mesh was hidden. Always-on is safe
    // because the mesh's frustumCulled={false} and there are only 46 instances.
    const cull = cam.length() > 1;
    mesh.count = cull ? NODES.length : 0;
    halo.count = cull ? NODES.length : 0;

    for (let i = 0; i < NODES.length; i++) {
      const n = NODES[i]!;
      const pos = n.position;
      const nx = pos[0], ny = pos[1], nz = pos[2];

      const baseSize = sizeForLevel(n.level);
      // pulse 0.95 → 1.05 over ~4s
      const pulse = 1 + Math.sin(t * 1.6 + i) * 0.05;
      // hover boost
      const hoverK = hovered === i ? 1.6 : 1;
      // focus boosts the focused node + dims others
      const focusK = focusIdx === -1 ? 1 : focusIdx === i ? 1.4 : 0.6;
      const scaleK = pulse * hoverK * focusK;
      const s = baseSize * scaleK;

      TMP_OBJ.position.set(nx, ny, nz);
      TMP_OBJ.scale.setScalar(s);
      TMP_OBJ.rotation.set(0, 0, 0);
      TMP_OBJ.updateMatrix();
      mesh.setMatrixAt(i, TMP_OBJ.matrix);
      mesh.setColorAt(
        i,
        TMP_COLOR
          .set(CONSTELLATION_GROUP_COLOR[n.group])
          .multiplyScalar(focusIdx === -1 ? 1 : focusIdx === i ? 1.5 : 0.5),
      );

      // halo at 2.2x size, same color (no focus dim)
      TMP_OBJ.scale.setScalar(s * 2.2);
      TMP_OBJ.updateMatrix();
      halo.setMatrixAt(i, TMP_OBJ.matrix);
      // halo colors are set once in the initial useEffect and never change.
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    halo.instanceMatrix.needsUpdate = true;
  });

  // Initial pass: set positions + halo colors + base scale. Mesh colors are
  // driven per-frame, so we set them in the per-frame loop on the first call.
  useEffect(() => {
    const mesh = ref.current;
    const halo = haloRef.current;
    if (!mesh || !halo) return;
    for (let i = 0; i < NODES.length; i++) {
      const n = NODES[i]!;
      const r = sizeForLevel(n.level);
      TMP_OBJ.position.set(...n.position);
      TMP_OBJ.scale.setScalar(r);
      TMP_OBJ.rotation.set(0, 0, 0);
      TMP_OBJ.updateMatrix();
      mesh.setMatrixAt(i, TMP_OBJ.matrix);
      halo.setMatrixAt(i, TMP_OBJ.matrix);
      TMP_COLOR.set(CONSTELLATION_GROUP_COLOR[n.group]);
      halo.setColorAt(i, TMP_COLOR);
    }
    mesh.instanceMatrix.needsUpdate = true;
    halo.instanceMatrix.needsUpdate = true;
    if (halo.instanceColor) halo.instanceColor.needsUpdate = true;
  }, []);

  return (
    <group>
      <instancedMesh
        ref={ref}
        args={[undefined, undefined, NODES.length]}
        frustumCulled={false}
        onPointerMove={(e) => {
          e.stopPropagation();
          if (e.instanceId !== undefined) onHover(e.instanceId);
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          if (e.instanceId !== undefined) onClick(e.instanceId);
        }}
      >
        <sphereGeometry args={[1, 12, 8]} />
        {/* No `vertexColors` on the material — the geometry has no `color`
            attribute, and `vertexColors:true` makes the shader multiply by it,
            which defaults to (0,0,0) and renders the instanceColor as black.
            With `vertexColors` absent, the per-instance color from
            `setColorAt` is used directly via the `instanceColor` define. */}
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <instancedMesh
        ref={haloRef}
        args={[undefined, undefined, NODES.length]}
        frustumCulled={false}
        renderOrder={-1}
      >
        <sphereGeometry args={[1, 10, 6]} />
        <meshBasicMaterial
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </instancedMesh>
    </group>
  );
}
