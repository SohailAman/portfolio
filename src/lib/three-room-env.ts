/**
 * applyRoomEnvironment — bake Three.js's RoomEnvironment into a PMREM
 * cube map and assign it to the scene as the environment map.
 *
 * Why: MeshPhysicalMaterial's `clearcoat`/`metalness` channels need an
 * environment map to render correctly — without one the card looks flat
 * and the reflections disappear. Drei's `<Environment />` would normally
 * handle this, but its CDN/HDR loader was the source of the runtime crash
 * (`drei/core/Texture.js` factory missing under Turbopack). RoomEnvironment
 * is a small synthetic studio shipped with three.js — no network fetch.
 *
 * Called from `<Canvas onCreated>` so it runs once on mount.
 */

import type { Scene, WebGLRenderer } from "three";
import { PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function applyRoomEnvironment(
  gl: WebGLRenderer,
  scene: Scene,
  intensity = 0.04,
): void {
  const pmrem = new PMREMGenerator(gl);
  pmrem.compileEquirectangularShader();
  const env = pmrem.fromScene(new RoomEnvironment(), intensity);
  scene.environment = env.texture;
  pmrem.dispose();
}
