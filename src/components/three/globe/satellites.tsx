"use client";

/**
 * Satellites — three tiny dots orbiting the globe on tilted elliptical paths.
 * Different inclinations, radii, speeds and colors so they read as a 3-satellite
 * constellation rather than 3 copies of the same orbit.
 *
 *   • Sat 1 — low, fast, near-equatorial (red/blue)
 *   • Sat 2 — medium, medium, polar orbit (teal)
 *   • Sat 3 — high, slow, retrograde (violet)
 */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Sat = {
  radius: number;        // distance from origin
  speed: number;         // radians / second (positive = prograde)
  inclination: number;   // tilt of orbital plane around X axis
  phase: number;         // initial angle offset
  color: string;
  bodySize: number;      // dot radius
  glow: number;          // glow shell radius
  stretch: number;       // x-axis stretch (ellipse)
};

const SATELLITES: Sat[] = [
  { radius: 2.05, speed: 0.55, inclination: 0.25, phase: 0.0,  color: "#5578F0", bodySize: 0.04, glow: 0.12, stretch: 1.0 },
  { radius: 2.45, speed: 0.32, inclination: 1.10, phase: 1.7,  color: "#22C4CF", bodySize: 0.05, glow: 0.14, stretch: 1.15 },
  { radius: 2.85, speed: -0.18, inclination: 0.78, phase: 3.4, color: "#8B5CF6", bodySize: 0.06, glow: 0.18, stretch: 1.0 },
];

function Satellite({ sat }: { sat: Sat }) {
  const ref = useRef<THREE.Group>(null);
  const tiltMatrix = useMemo(() => {
    const m = new THREE.Matrix4();
    m.makeRotationX(sat.inclination);
    return m;
  }, [sat.inclination]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = sat.phase + state.clock.elapsedTime * sat.speed;
    const x = Math.cos(t) * sat.radius * sat.stretch;
    const z = Math.sin(t) * sat.radius;
    const y = Math.sin(t * 1.3) * 0.08;
    const p = new THREE.Vector3(x, y, z).applyMatrix4(tiltMatrix);
    ref.current.position.copy(p);
  });

  return (
    <group ref={ref}>
      {/* glow shell */}
      <mesh>
        <sphereGeometry args={[sat.glow, 12, 8]} />
        <meshBasicMaterial color={sat.color} transparent opacity={0.18} side={THREE.BackSide} />
      </mesh>
      {/* body */}
      <mesh>
        <sphereGeometry args={[sat.bodySize, 14, 10]} />
        <meshBasicMaterial color={sat.color} />
      </mesh>
      {/* tiny antenna dot for "satellite" feel */}
      <mesh position={[0, sat.bodySize * 1.6, 0]}>
        <sphereGeometry args={[sat.bodySize * 0.4, 8, 6]} />
        <meshBasicMaterial color={sat.color} />
      </mesh>
    </group>
  );
}

function OrbitPath({ sat }: { sat: Sat }) {
  const tiltMatrix = useMemo(() => {
    const m = new THREE.Matrix4();
    m.makeRotationX(sat.inclination);
    return m;
  }, [sat.inclination]);

  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      const x = Math.cos(a) * sat.radius * sat.stretch;
      const z = Math.sin(a) * sat.radius;
      const y = Math.sin(a * 1.3) * 0.08;
      pts.push(new THREE.Vector3(x, y, z).applyMatrix4(tiltMatrix));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [sat.radius, sat.stretch, sat.inclination, tiltMatrix]);

  return (
    <line>
      <primitive object={geo} attach="geometry" />
      <lineBasicMaterial color={sat.color} transparent opacity={0.22} />
    </line>
  );
}

export function Satellites() {
  return (
    <group>
      {SATELLITES.map((s, i) => (
        <Satellite key={`sat-${i}`} sat={s} />
      ))}
      {SATELLITES.map((s, i) => (
        <OrbitPath key={`orbit-${i}`} sat={s} />
      ))}
    </group>
  );
}
