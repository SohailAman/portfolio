"use client";

/**
 * Moon — a small sphere that orbits the globe on a slow, tilted ellipse.
 * The user described: "globe is the world → moon is the basics (HTML/CSS)".
 */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ORBIT_RADIUS = 3.0;
const TILT = 0.18;        // tilt of the orbital plane (radians)
const TILT_AXIS = new THREE.Vector3(1, 0, 0.4).normalize();
const SPEED = 0.06;       // radians / second

export function Moon({ radius = 0.18 }: { radius?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  // pre-compute a tiny dot pattern on the moon's surface for texture
  const dots = useMemo(() => {
    const arr: { pos: [number, number, number]; size: number }[] = [];
    // deterministic small craters — 10 dots
    const seeds = [0.1, 0.3, 0.5, 0.7, 0.9, 0.2, 0.4, 0.6, 0.8, 0.15];
    seeds.forEach((s, i) => {
      const phi = Math.acos(1 - 2 * s);
      const theta = Math.PI * 2 * (seeds[(i + 3) % seeds.length] ?? 0.5);
      const x = radius * 0.95 * Math.sin(phi) * Math.cos(theta);
      const y = radius * 0.95 * Math.cos(phi);
      const z = radius * 0.95 * Math.sin(phi) * Math.sin(theta);
      arr.push({ pos: [x, y, z], size: 0.012 + (s % 0.4) * 0.02 });
    });
    return arr;
  }, [radius]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * SPEED;
    // position on a tilted circular orbit (around y-axis, then rotated by tilt)
    const x = Math.cos(t) * ORBIT_RADIUS;
    const z = Math.sin(t) * ORBIT_RADIUS;
    const y = Math.sin(t * 0.5) * 0.18; // slight wobble
    groupRef.current.position.set(x, y, z);
    // always face origin
    groupRef.current.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      {/* glow shell */}
      <mesh>
        <sphereGeometry args={[radius * 1.6, 16, 12]} />
        <meshBasicMaterial color="#C8D0E0" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      {/* body */}
      <mesh>
        <sphereGeometry args={[radius, 24, 18]} />
        <meshBasicMaterial color="#C8D0E0" />
      </mesh>
      {/* craters */}
      {dots.map((d, i) => (
        <mesh key={i} position={d.pos}>
          <sphereGeometry args={[d.size, 8, 6]} />
          <meshBasicMaterial color="#7A85A0" />
        </mesh>
      ))}
    </group>
  );
}

/** Orbit path used to draw the moon's track in the scene. */
export function MoonOrbit() {
  const points = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const x = Math.cos(a) * ORBIT_RADIUS;
      const z = Math.sin(a) * ORBIT_RADIUS;
      const y = Math.sin(a * 0.5) * 0.18;
      arr.push(new THREE.Vector3(x, y, z));
    }
    return arr;
  }, []);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(points);
    return g;
  }, [points]);

  return (
    <line>
      <primitive object={geo} attach="geometry" />
      <lineBasicMaterial color="#C8D0E0" transparent opacity={0.18} />
    </line>
  );
}
