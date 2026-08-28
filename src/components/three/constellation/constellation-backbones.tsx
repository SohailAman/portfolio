"use client";

/**
 * StrandBackbones — the two helical "rails" of the DNA.
 *
 * Each strand (A and B) is a curve that follows the same helix formula
 * as the node positions in `data.ts`. We sample it at 64 points and
 * feed them into `THREE.CatmullRomCurve3` so the resulting `TubeGeometry`
 * is smooth. Without these tubes the DNA reads as "floating cards";
 * with them, the two strands are visibly continuous and the rungs
 * (drawn by constellation-edges) connect two actual rails — the
 * classic textbook DNA silhouette.
 *
 * The tubes inherit the same tilted-group transform as everything
 * else (the -15° Z tilt is applied at the scene level). The hovered
 * / focus props brighten a single strand when its nodes are
 * highlighted, so the user can see which rail a card belongs to.
 */

import { useMemo } from "react";
import * as THREE from "three";
import { HELIX_RADIUS, HELIX_HEIGHT, HELIX_TURNS, STRAND_SIZE } from "@/lib/data";
import { CONSTELLATION_GROUP_COLOR } from "./constellation-types";

type Props = {
  hovered: number | null;
  focusIndex: number;
};

const TUBULAR_SEGMENTS = 96;       // smoothness around the tube
const TUBE_RADIUS = 0.22;           // thick enough to read as a real rail, not a hair-thin line

// Same parametric form as buildConstellationLayout in data.ts. We
// sample an extra point at i=0 and i=STRAND_SIZE so the tube extends
// slightly past the topmost/bottommost cards — looks more finished.
function helixPoints(strandIdx: 0 | 1): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const N = 64;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const y = (t - 0.5) * HELIX_HEIGHT;
    const angle = t * HELIX_TURNS * 2 * Math.PI;
    const strandOffset = strandIdx === 0 ? 0 : Math.PI;
    const theta = angle + strandOffset;
    pts.push(
      new THREE.Vector3(
        HELIX_RADIUS * Math.cos(theta),
        y,
        HELIX_RADIUS * Math.sin(theta),
      ),
    );
  }
  return pts;
}

function StrandBackbone({
  strandIdx,
  color,
  bright,
}: {
  strandIdx: 0 | 1;
  color: string;
  bright: boolean;
}) {
  // TubeGeometry is expensive-ish (96 segments around × 64 along);
  // memoize so the buffer is built once and reused across renders.
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(helixPoints(strandIdx), false, "catmullrom", 0.0);
    return new THREE.TubeGeometry(curve, TUBULAR_SEGMENTS, TUBE_RADIUS, 10, false);
  }, [strandIdx]);

  // Brighten + thicken on hover/focus so the user can see which rail
  // a hovered card belongs to.
  const material = useMemo(() => {
    const baseColor = new THREE.Color(color);
    const target = bright ? baseColor.clone().multiplyScalar(2.4) : baseColor;
    return new THREE.MeshStandardMaterial({
      color: target,
      emissive: baseColor,
      emissiveIntensity: bright ? 1.4 : 0.65,
      roughness: 0.35,
      metalness: 0.15,
      transparent: true,
      opacity: 0.96,
    });
  }, [color, bright]);

  return <mesh geometry={geometry} material={material} />;
}

export function StrandBackbones({ hovered, focusIndex }: Props) {
  // Strand A = user-facing (primary + frameworks + design + modern styling).
  // Strand B = system (backend + tooling + markup + 3D). The colors come
  // from the same group palette used for the cards, so the tubes visually
  // anchor each rail.
  const colorA = CONSTELLATION_GROUP_COLOR.primary;
  const colorB = CONSTELLATION_GROUP_COLOR.tooling;

  // A node is "hovered" or "focused" if its index in NODES is in the
  // first half (strand A) or the second half (strand B).
  const nodeIsOnStrandA = (i: number) => i < STRAND_SIZE;
  const hoveredStrand: 0 | 1 | null =
    hovered !== null ? (nodeIsOnStrandA(hovered) ? 0 : 1) :
    focusIndex >= 0 ? (nodeIsOnStrandA(focusIndex) ? 0 : 1) :
    null;

  return (
    <>
      <StrandBackbone strandIdx={0} color={colorA} bright={hoveredStrand === 0} />
      <StrandBackbone strandIdx={1} color={colorB} bright={hoveredStrand === 1} />
    </>
  );
}
