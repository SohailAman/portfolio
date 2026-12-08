import { HelixScene } from "@/components/three/helix/helix-scene";

/** HeroHelix — desktop and mobile wrapper around the interactive DNA helix. */
export function HeroHelix() {
  return (
    <div className="relative size-full">
      <HelixScene />
    </div>
  );
}
