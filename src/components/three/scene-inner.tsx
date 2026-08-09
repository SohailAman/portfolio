"use client";

import { Canvas } from "@react-three/fiber";
import { GlobeScene } from "./globe/globe-scene";

export function SceneInner() {
  return (
    <Canvas
      camera={{ position: [0, 0.15, 7.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.75]}
      style={{ overflow: "visible" }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 5]} intensity={0.4} color="#5578F0" />
      <pointLight position={[-3, -2, 4]} intensity={0.2} color="#22C4CF" />
      <GlobeScene />
    </Canvas>
  );
}
