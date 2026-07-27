"use client";

import { Canvas } from "@react-three/fiber";
import { GlobeScene } from "./globe/globe-scene";

export function SceneInner() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.5} />
      <GlobeScene />
    </Canvas>
  );
}
