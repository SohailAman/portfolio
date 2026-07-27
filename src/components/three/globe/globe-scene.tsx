"use client";

/** GlobeScene — composes the wireframe, labels, particles and the controller. */

import { useRef } from "react";
import type { Group } from "three";
import { WireframeGlobe } from "./wireframe-globe";
import { SkillLabels } from "./skill-labels";
import { ParticleField } from "./particle-field";
import { InteractionController } from "./interaction-controller";

export function GlobeScene() {
  const group = useRef<Group>(null);
  return (
    <>
      <ParticleField />
      <group ref={group}>
        <WireframeGlobe />
        <SkillLabels />
      </group>
      <InteractionController target={group} />
    </>
  );
}
