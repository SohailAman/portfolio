"use client";

/**
 * SkillMarkers — "driving-map" style:
 *   • each pin sits ON the surface at (lat, lon)
 *   • a stem extends outward along the surface normal
 *   • the stem length scales with how much the pin faces the camera
 *     (front-of-globe pins extrude further toward the viewer)
 *   • a glowing tip dot sits at the end of the stem
 *   • a pill-shaped label floats at the tip, billboarded to the camera,
 *     with a size that subtly grows as the pin rotates to face the camera
 *   • pins on the back hemisphere are hidden (no punching through)
 *
 *   depth curve: t = saturate(facing)   where facing = dot(normal, toCam)
 *   stem length: PIN_HEIGHT * (0.55 + 0.9 * t)   (0.55 at horizon, 1.45 at front)
 *   label scale:  lerp(0.85, 1.18, t)
 *   label alpha:  smoothstep(0.05, 0.25, t)
 */

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  CONTINENT_STYLE,
  GLOBE_LABELS,
  GLOBE_RADIUS,
  PIN_HEIGHT,
  sizeFor,
  type GlobeSkill,
} from "./globe-types";
import { makeLabelSprite } from "./label-sprite";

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

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function SkillPin({ skill }: { skill: GlobeSkill }) {
  const groupRef = useRef<THREE.Group>(null);
  const stemRef = useRef<THREE.Mesh>(null);
  const tipRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const pinColor = CONTINENT_STYLE[skill.continent].color;
  const dotR = sizeFor(skill);

  const basePos = useMemo(() => surfacePos(skill.lat, skill.lon, GLOBE_RADIUS), [skill]);
  const n = useMemo(() => basePos.clone().normalize(), [basePos]);
  const quaternion = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    return q;
  }, [n]);

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    const cam = state.camera.position;
    const toCam = new THREE.Vector3().subVectors(cam, basePos).normalize();
    const facing = n.dot(toCam);

    // hide back-of-globe pins
    g.visible = facing > 0.04;

    // depth-based t: 0 at horizon, 1 at front (driving-map pop-out)
    const t = smoothstep(0.05, 0.5, facing);

    // stem length grows as the pin rotates to face the camera — wider range for
    // a stronger driving-map extrude (0.4 → 1.8)
    const stemLen = PIN_HEIGHT * (0.4 + 1.4 * t);
    if (stemRef.current) {
      stemRef.current.scale.y = stemLen / PIN_HEIGHT;
      stemRef.current.position.y = (stemLen * 0.5 + dotR) * (stemLen / PIN_HEIGHT);
    }
    if (tipRef.current) {
      tipRef.current.position.y = stemLen + dotR * 1.4;
      // tip pulses brighter + bigger on the front (driving-map accent)
      const tipScale = 0.6 + 0.9 * t;
      tipRef.current.scale.setScalar(tipScale);
      const mat = tipRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.4 + 0.6 * t;
    }
    if (haloRef.current) {
      const haloScale = 0.7 + 1.1 * t;
      haloRef.current.scale.setScalar(haloScale);
      const mat = haloRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.08 + 0.4 * t;
    }
  });

  return (
    <group ref={groupRef} position={basePos} quaternion={quaternion}>
      {/* glow halo at base */}
      <mesh ref={haloRef} position={[0, 0, 0]}>
        <sphereGeometry args={[dotR * 2.4, 14, 10]} />
        <meshBasicMaterial color={pinColor} transparent opacity={0.2} depthWrite={false} />
      </mesh>
      {/* pin head on the surface */}
      <mesh position={[0, dotR * 0.3, 0]}>
        <sphereGeometry args={[dotR, 16, 12]} />
        <meshBasicMaterial color={pinColor} />
      </mesh>
      {/* stem — scaled in Y each frame for the driving-map extrude */}
      <mesh ref={stemRef} position={[0, PIN_HEIGHT * 0.5 + dotR, 0]}>
        <cylinderGeometry args={[dotR * 0.18, dotR * 0.18, PIN_HEIGHT, 6, 1]} />
        <meshBasicMaterial color={pinColor} transparent opacity={0.9} />
      </mesh>
      {/* tip dot — pulses bigger + brighter as it faces the camera */}
      <mesh ref={tipRef} position={[0, PIN_HEIGHT + dotR * 1.4, 0]}>
        <sphereGeometry args={[dotR * 0.7, 12, 10]} />
        <meshBasicMaterial color={pinColor} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

function SkillLabel({ skill }: { skill: GlobeSkill }) {
  const ref = useRef<THREE.Sprite>(null);
  const basePos = useMemo(() => surfacePos(skill.lat, skill.lon, GLOBE_RADIUS), [skill]);
  const n = useMemo(() => basePos.clone().normalize(), [basePos]);
  const finalPos = useMemo(
    () => new THREE.Vector3().copy(basePos).addScaledVector(n, PIN_HEIGHT + 0.18),
    [basePos, n],
  );
  const tex = useMemo(() => makeLabelSprite(skill.name, CONTINENT_STYLE[skill.continent].color), [skill]);

  // base world-space size depends on the marker's tier
  const baseSize: [number, number, number] = useMemo(() => {
    return skill.size === "capital"
      ? [0.92, 0.23, 1]
      : skill.size === "major"
        ? [0.78, 0.20, 1]
        : [0.66, 0.17, 1];
  }, [skill.size]);

  useFrame((state) => {
    const s = ref.current;
    if (!s) return;
    const cam = state.camera.position;
    const toCam = new THREE.Vector3().subVectors(cam, basePos).normalize();
    const facing = n.dot(toCam);
    // depth-based visibility (wider range for stronger pop-out)
    const t = smoothstep(0.05, 0.35, facing);
    s.visible = t > 0.01;
    // scale grows significantly as the pin rotates toward the viewer
    // (driving-map pop-out: front labels feel 2× larger than horizon labels)
    const scaleK = 0.7 + 0.95 * t;
    s.scale.set(baseSize[0] * scaleK, baseSize[1] * scaleK, 1);
    // alpha fades in on the front hemisphere, out at the horizon
    const mat = s.material as THREE.SpriteMaterial;
    mat.opacity = smoothstep(0.05, 0.3, facing);
  });

  useEffect(() => () => { tex.dispose(); }, [tex]);

  return (
    <sprite ref={ref} position={finalPos} scale={baseSize}>
      <spriteMaterial map={tex} transparent depthWrite={false} opacity={0} />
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
