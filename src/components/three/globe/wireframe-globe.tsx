"use client";

/**
 * WireframeGlobe — the main Earth-like globe.  Combines:
 *   • a solid dark-ocean sphere so the back-of-globe is opaque (not see-through)
 *   • 9 latitudes (equator + 4 above + 4 below) and 12 meridians
 *   • a faint continent overlay built from procedural blob shapes positioned
 *     over the skill-continent cluster centres
 *   • a thin atmosphere shell
 *   • 2 orbital rings for depth
 *
 * Replaces the old pure wireframe + the broken custom-shader EarthGlobe.
 * The "continents" are just blob meshes coloured to match each continent
 * (so the back-of-globe reads as "land vs ocean" instead of empty wireframe).
 */

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { GLOBE_RADIUS } from "./globe-types";

const LATITUDES = [-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75];
const LONGITUDES = Array.from({ length: 12 }, (_, i) => i * 30);

function buildLatitudes(radius: number, segs: number, lats: number[]) {
  return lats.map((lat) => {
    const phi = (lat * Math.PI) / 180;
    const y = radius * Math.cos(phi);
    const r = radius * Math.sin(phi);
    const pos: number[] = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pos.push(r * Math.cos(a), y, r * Math.sin(a));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return { lat, geo };
  });
}

function buildLongitudes(radius: number, segs: number, lons: number[]) {
  return lons.map((lon) => {
    const theta = (lon * Math.PI) / 180;
    const pos: number[] = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI;
      pos.push(
        radius * Math.sin(a) * Math.cos(theta),
        radius * Math.cos(a),
        radius * Math.sin(a) * Math.sin(theta),
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return { lon, geo };
  });
}

const DEG2RAD = Math.PI / 180;
function surfacePos(lat: number, lon: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * DEG2RAD;
  const theta = (lon + 180) * DEG2RAD;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
     r * Math.cos(phi),
     r * Math.sin(phi) * Math.sin(theta),
  );
}

// Procedural "continent" — a small irregular blob mesh placed on the
// surface at (lat, lon). Built from a small set of vertices jittered
// around a centre so it looks like a landmass, not a perfect disc.
function buildContinent(
  lat: number,
  lon: number,
  radius: number,
  size: number,
  color: string,
) {
  const center = surfacePos(lat, lon, radius * 1.002);
  const up = center.clone().normalize();
  // Build a tangent basis on the sphere at this point.
  const tangent = new THREE.Vector3(0, 1, 0);
  if (Math.abs(up.dot(tangent)) > 0.95) tangent.set(1, 0, 0);
  const right = new THREE.Vector3().crossVectors(up, tangent).normalize();
  const forward = new THREE.Vector3().crossVectors(right, up).normalize();

  const verts: number[] = [];
  const segs = 18;
  const rand = (i: number) => {
    // Cheap deterministic wobble for the silhouette.
    const s = Math.sin(i * 12.9898 + lat * 0.1 + lon * 0.07) * 43758.5453;
    return s - Math.floor(s);
  };
  // Build a small "bump" mesh — a fan from center to a jittered perimeter.
  verts.push(center.x, center.y, center.z);
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const r = size * (0.65 + rand(i) * 0.7);
    const p = center
      .clone()
      .addScaledVector(right, Math.cos(a) * r)
      .addScaledVector(forward, Math.sin(a) * r);
    // Push slightly off the surface so the mesh doesn't z-fight.
    p.normalize().multiplyScalar(radius * 1.004);
    verts.push(p.x, p.y, p.z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geo.computeVertexNormals();
  return { geo, color };
}

const CONTINENT_BLOBS: { lat: number; lon: number; size: number; color: string }[] = [
  // Languages cluster (Americas)
  { lat:  35, lon:  -55, size: 0.50, color: "#5578F0" },
  // Frontend (Europe)
  { lat:   5, lon:   25, size: 0.55, color: "#22C4CF" },
  // Backend (Asia)
  { lat: -20, lon: 125, size: 0.45, color: "#22C55E" },
  // Mobile (south Atlantic)
  { lat: -50, lon:  -20, size: 0.40, color: "#F06292" },
  // Styling (Africa)
  { lat:  10, lon:  -15, size: 0.40, color: "#FFD166" },
  // Tooling (north Asia)
  { lat:  60, lon: 110, size: 0.50, color: "#C48C3A" },
  // Motion (Pacific)
  { lat:  15, lon: 165, size: 0.32, color: "#8B5CF6" },
  // Markup (south pole)
  { lat: -78, lon:    0, size: 0.28, color: "#9CA3AF" },
];

export function WireframeGlobe({ radius = GLOBE_RADIUS }: { radius?: number }) {
  const latitudes = useMemo(() => buildLatitudes(radius, 96, LATITUDES), [radius]);
  const longitudes = useMemo(() => buildLongitudes(radius, 64, LONGITUDES), [radius]);
  const continents = useMemo(
    () => CONTINENT_BLOBS.map((c) => buildContinent(c.lat, c.lon, radius, c.size, c.color)),
    [radius],
  );

  useEffect(() => {
    return () => {
      latitudes.forEach(({ geo }) => geo.dispose());
      longitudes.forEach(({ geo }) => geo.dispose());
      continents.forEach(({ geo }) => geo.dispose());
    };
  }, [latitudes, longitudes, continents]);

  return (
    <group>
      {/* Volume — the ocean surface so the back-of-globe is opaque */}
      <mesh>
        <sphereGeometry args={[radius * 0.985, 64, 48]} />
        <meshBasicMaterial color="#0a1226" />
      </mesh>

      {/* Procedural continent blobs — sit just above the surface */}
      {continents.map((c, i) => (
        <mesh key={`c-${i}`} geometry={c.geo}>
          <meshBasicMaterial color={c.color} transparent opacity={0.55} />
        </mesh>
      ))}

      {/* Latitude lines — equator highlighted teal, others muted blue */}
      {latitudes.map(({ lat, geo }) => (
        <lineSegments key={`lat-${lat}`} geometry={geo}>
          <lineBasicMaterial
            color={lat === 0 ? "#22C4CF" : "#5578F0"}
            transparent
            opacity={lat === 0 ? 0.55 : 0.22}
            depthWrite={false}
          />
        </lineSegments>
      ))}

      {/* Meridian lines */}
      {longitudes.map(({ lon, geo }) => (
        <lineSegments key={`lon-${lon}`} geometry={geo}>
          <lineBasicMaterial color="#8B5CF6" transparent opacity={0.14} depthWrite={false} />
        </lineSegments>
      ))}

      {/* Thin orbital rings for depth */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 1.15, 0.004, 4, 160]} />
        <meshBasicMaterial color="#22C4CF" transparent opacity={0.55} depthWrite={false} />
      </mesh>
      <mesh rotation={[Math.PI / 4, Math.PI / 6, Math.PI / 3]}>
        <torusGeometry args={[radius * 1.32, 0.003, 4, 160]} />
        <meshBasicMaterial color="#5578F0" transparent opacity={0.32} depthWrite={false} />
      </mesh>

      {/* Atmospheric glow shell */}
      <mesh>
        <sphereGeometry args={[radius * 1.08, 32, 24]} />
        <meshBasicMaterial
          color="#5578F0"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
