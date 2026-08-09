"use client";

/** GlobeScene — composes the wireframe globe (with continent blobs),
 *  skill markers, moon, satellites, particles and the interaction controller. */

import { useRef } from "react";
import type { Group } from "three";
import { WireframeGlobe } from "./wireframe-globe";
import { SkillMarkers } from "./skill-markers";
import { ParticleField } from "./particle-field";
import { InteractionController } from "./interaction-controller";
import { Moon, MoonOrbit } from "./moon";
import { Satellites } from "./satellites";

export function GlobeScene() {
  const group = useRef<Group>(null);
  return (
    <>
      <ParticleField />
      <group ref={group}>
        <WireframeGlobe />
        <SkillMarkers />
      </group>
      {/* moon + orbit live outside the main group so they aren't affected by parallax */}
      <MoonOrbit />
      <Moon />
      <Satellites />
      <InteractionController target={group} />
    </>
  );
}
