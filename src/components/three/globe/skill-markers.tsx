"use client";

/**
 * SkillMarkers — country-pin style:
 *   • small colored sphere sits ON the surface at (lat, lon)
 *   • a thin line (stem) reaches outward perpendicular to the surface
 *   • a soft glow halo at the top
 *   • a pill label floats at the end of the stem
 *
 * Replaces the previous approach of using sprite labels distributed on a
 * Fibonacci lattice — the markers now actually look like countries on a globe.
 */

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { CONTINENT_STYLE, GLOBE_LABELS, GLOBE_RADIUS, LABEL_RADIUS, PIN_HEIGHT, sizeFor, type GlobeSkill } from "./globe-types";
import { makeLabelSprite } from "./label-sprite";

const DEG2RAD = Math.PI / 180;

function surfacePos(lat: number, lon: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * DEG2RAD;     // 0 at north pole
  const theta = (lon + 180) * DEG2RAD;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
     r * Math.cos(phi),
     r * Math.sin(phi) * Math.sin(theta),
  );
}

function normalAt(lat: number, lon: number): THREE.Vector3 {
  return surfacePos(lat, lon, 1).normalize();
}

function SkillPin({ skill }: { skill: GlobeSkill }) {
  const groupRef = useRef<THREE.Group>(null);
  const pinColor = CONTINENT_STYLE[skill.continent].color;
  const dotR = sizeFor(skill);

  // Place the group at the pin's surface position and orient it so the
  // local +Y points outward (away from origin). The stem extends in +Y.
  const basePos = useMemo(() => surfacePos(skill.lat, skill.lon, GLOBE_RADIUS), [skill]);
  const n = useMemo(() => normalAt(skill.lat, skill.lon), [skill]);
  const quaternion = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    return q;
  }, [n]);

  // Hide pins on the back of the globe so they don't punch through
  // (use a billboard test against the camera)
  useFrame((state) => {
    if (!groupRef.current) return;
    const cam = state.camera.position;
    // group is positioned at the surface point in world space (we set position below)
    const toCam = new THREE.Vector3().subVectors(cam, basePos).normalize();
    const facing = n.dot(toCam); // > 0 means front-facing
    groupRef.current.visible = facing > 0.05;
  });

  return (
    <group ref={groupRef} position={basePos} quaternion={quaternion}>
      {/* glow halo at base */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[dotR * 2.2, 14, 10]} />
        <meshBasicMaterial color={pinColor} transparent opacity={0.25} depthWrite={false} />
      </mesh>
      {/* pin head on the surface */}
      <mesh position={[0, dotR * 0.3, 0]}>
        <sphereGeometry args={[dotR, 16, 12]} />
        <meshBasicMaterial color={pinColor} />
      </mesh>
      {/* stem (thin cylinder) */}
      <mesh position={[0, PIN_HEIGHT * 0.5 + dotR, 0]}>
        <cylinderGeometry args={[dotR * 0.18, dotR * 0.18, PIN_HEIGHT, 6, 1]} />
        <meshBasicMaterial color={pinColor} transparent opacity={0.9} />
      </mesh>
      {/* tip dot */}
      <mesh position={[0, PIN_HEIGHT + dotR * 1.4, 0]}>
        <sphereGeometry args={[dotR * 0.7, 12, 10]} />
        <meshBasicMaterial color={pinColor} />
      </mesh>
    </group>
  );
}

function SkillLabel({ skill }: { skill: GlobeSkill }) {
  const ref = useRef<THREE.Sprite>(null);
  const basePos = useMemo(() => surfacePos(skill.lat, skill.lon, GLOBE_RADIUS), [skill]);
  const n = useMemo(() => normalAt(skill.lat, skill.lon), [skill.lat, skill.lon]);
  const finalPos = useMemo(
    () => new THREE.Vector3().copy(basePos).addScaledVector(n, PIN_HEIGHT + 0.18),
    [basePos, n],
  );
  const tex = useMemo(() => makeLabelSprite(skill.name, CONTINENT_STYLE[skill.continent].color), [skill]);

  useFrame((state) => {
    if (!ref.current) return;
    const cam = state.camera.position;
    const toCam = new THREE.Vector3().subVectors(cam, basePos).normalize();
    const facing = n.dot(toCam);
    ref.current.visible = facing > 0.05;
  });

  useEffect(() => () => { tex.dispose(); }, [tex]);

  const sizeScale: [number, number, number] =
    skill.size === "capital" ? [0.92, 0.23, 1] :
    skill.size === "major"   ? [0.78, 0.20, 1] :
                               [0.66, 0.17, 1];

  return (
    <sprite ref={ref} position={finalPos} scale={sizeScale}>
      <spriteMaterial map={tex} transparent depthWrite={false} />
    </sprite>
  );
}

export function SkillMarkers() {
  return (
    <group>
      {GLOBE_LABELS.map((s) => (
        <SkillPin key={`pin-${s.name}`} skill={s} />
      ))}
      {GLOBE_LABELS.map((s) => (
        <SkillLabel key={`lbl-${s.name}`} skill={s} />
      ))}
    </group>
  );
}
