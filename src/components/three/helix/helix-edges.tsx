"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { HELIX_GROUP_COLOR, edgesFor } from "./helix-types";
import { HELIX_HEIGHT } from "@/lib/data";

/**
 * Vertex shader: pass through position, plus per-vertex attributes:
 *   - aIntensity: edge's normalized index (0..1) — gives each edge its own phase
 *   - aT:         0 at the start of each segment, 1 at the end (GPU-interpolated)
 *   - aColorA/B:  per-endpoint group color, so the line gradients between groups
 */
const VERT = /* glsl */ `
  attribute float aIntensity;
  attribute float aT;
  attribute vec3  aColorA;
  attribute vec3  aColorB;
  varying float vIntensity;
  varying float vT;
  varying vec3  vColor;
  void main() {
    vIntensity = aIntensity;
    vT = aT;
    vColor = mix(aColorA, aColorB, aT);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Fragment shader: moving pulse along the edge (per-edge phase via vIntensity),
 * soft fade at both endpoints (edgeFade), and a global uOpacity bump when
 * something is hovered or focused.
 */
const FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uOpacity;
  varying float vIntensity;
  varying float vT;
  varying vec3  vColor;
  void main() {
    float pulse = 0.5 + 0.5 * sin(vIntensity * 6.2831 - uTime * 1.6);
    float edgeFade = smoothstep(0.0, 0.08, vT) * smoothstep(0.0, 0.08, 1.0 - vT);
    vec3 col = vColor * (0.75 + 0.4 * pulse);
    gl_FragColor = vec4(col, uOpacity * (0.78 + 0.22 * pulse) * edgeFade);
  }
`;

function heightScale(y: number): number {
  const normalizedHeight = Math.min(1, Math.abs(y) / (HELIX_HEIGHT / 2));
  return 1 + (1 - normalizedHeight) * 0.12;
}

import type { HelixNode } from "@/lib/data";

type Props = {
  nodes: ReadonlyArray<HelixNode>;
  hovered: number | null;
  /**
   * Focused node index, or `-1` for "no focus". This is a separate convention
   * from `FocusState = { index: number } | null` used elsewhere — the edges
   * component only needs the integer. The interactions layer normalizes
   * `null` to `-1` before passing.
   */
  focusIndex: number;
};

export function HelixEdges({ nodes, hovered, focusIndex }: Props) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  // Build geometry + uniforms once. The data is fully static; recomputing
  // every render would be wasteful.
  const { geometry, uniforms } = useMemo(() => {
    const edges = edgesFor(nodes);
    const positions  = new Float32Array(edges.length * 2 * 3);
    const intensity  = new Float32Array(edges.length * 2);
    const tParam     = new Float32Array(edges.length * 2);
    const colorA     = new Float32Array(edges.length * 2 * 3);
    const colorB     = new Float32Array(edges.length * 2 * 3);

    edges.forEach((e, i) => {
      const a = nodes[e.a]!;
      const b = nodes[e.b]!;
      const aScale = heightScale(a.position[1]);
      const bScale = heightScale(b.position[1]);
      positions.set([a.position[0] * aScale, a.position[1], a.position[2] * aScale], i * 6);
      positions.set([b.position[0] * bScale, b.position[1], b.position[2] * bScale], i * 6 + 3);
      // intensity encodes the edge's identity (so the shader pulse is per-edge)
      intensity[i * 2]     = i / edges.length;
      intensity[i * 2 + 1] = i / edges.length;
      // t: 0 at the start of the segment, 1 at the end (interpolated by the GPU)
      tParam[i * 2]     = 0;
      tParam[i * 2 + 1] = 1;
      const ca = new THREE.Color(HELIX_GROUP_COLOR[a.group]);
      const cb = new THREE.Color(HELIX_GROUP_COLOR[b.group]);
      colorA.set([ca.r, ca.g, ca.b], i * 6);
      colorA.set([cb.r, cb.g, cb.b], i * 6 + 3);
      colorB.set([ca.r, ca.g, ca.b], i * 6);
      colorB.set([cb.r, cb.g, cb.b], i * 6 + 3);
    });

    const g = new THREE.BufferGeometry();
    g.setAttribute("position",   new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aIntensity", new THREE.BufferAttribute(intensity, 1));
    g.setAttribute("aT",         new THREE.BufferAttribute(tParam, 1));
    g.setAttribute("aColorA",    new THREE.BufferAttribute(colorA, 3));
    g.setAttribute("aColorB",    new THREE.BufferAttribute(colorB, 3));

    const u: Record<string, THREE.IUniform> = {
      uTime:    { value: 0 },
      uOpacity: { value: 1 },
    };
    return { geometry: g, uniforms: u };
  }, [nodes]);

  // Dispose geometry on unmount. The material is owned by R3F and disposed
  // with the lineSegments element; the geometry is the only thing we created
  // imperatively, so we own its lifetime.
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    const mat = matRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    // Bump global opacity when something is hovered or focused. The shader
    // already mixes per-vertex colors at each endpoint, so we don't need to
    // modify per-edge colors here — a global opacity bump is enough to draw
    // the eye to the active region.
    if (hovered === null && focusIndex === -1) {
      mat.uniforms.uOpacity.value = 0.6;
    } else {
      mat.uniforms.uOpacity.value = 0.9;
    }
  });

  return (
    <lineSegments geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </lineSegments>
  );
}
