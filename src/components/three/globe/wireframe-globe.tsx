"use client";

/**
 * WireframeGlobe — latitude + longitude lines drawn as line segments, plus a
 * faint inner sphere for volume. Equator is highlighted in a brighter color.
 */

import { useEffect, useMemo } from "react";
import * as THREE from "three";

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

export function WireframeGlobe({ radius = 1.55 }: { radius?: number }) {
  const latitudes = useMemo(() => buildLatitudes(radius, 96, LATITUDES), [radius]);
  const longitudes = useMemo(() => buildLongitudes(radius, 64, LONGITUDES), [radius]);

  useEffect(() => {
    return () => {
      latitudes.forEach(({ geo }) => geo.dispose());
      longitudes.forEach(({ geo }) => geo.dispose());
    };
  }, [latitudes, longitudes]);

  return (
    <group>
      {/* Volume */}
      <mesh>
        <sphereGeometry args={[radius * 0.985, 32, 24]} />
        <meshBasicMaterial color="#0b1226" transparent opacity={0.6} />
      </mesh>

      {/* Latitude lines — equator brighter, others muted blue */}
      {latitudes.map(({ lat, geo }) => (
        <lineSegments key={`lat-${lat}`} geometry={geo}>
          <lineBasicMaterial
            color={lat === 0 ? "#22C4CF" : "#5578F0"}
            transparent
            opacity={lat === 0 ? 0.85 : 0.45}
          />
        </lineSegments>
      ))}

      {/* Meridian lines */}
      {longitudes.map(({ lon, geo }) => (
        <lineSegments key={`lon-${lon}`} geometry={geo}>
          <lineBasicMaterial color="#8B5CF6" transparent opacity={0.28} />
        </lineSegments>
      ))}

      {/* Two thin orbital rings for depth */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 1.15, 0.004, 4, 160]} />
        <meshBasicMaterial color="#22C4CF" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 4, Math.PI / 6, Math.PI / 3]}>
        <torusGeometry args={[radius * 1.32, 0.003, 4, 160]} />
        <meshBasicMaterial color="#5578F0" transparent opacity={0.32} />
      </mesh>

      {/* Atmospheric glow shell */}
      <mesh>
        <sphereGeometry args={[radius * 1.18, 32, 24]} />
        <meshBasicMaterial
          color="#5578F0"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}
