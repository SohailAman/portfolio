import { HelixScene } from "@/components/three/helix/helix-scene";

/** HeroHelix — desktop and mobile wrapper around the interactive DNA helix. */
export function HeroHelix() {
  return (
    <div className="relative h-[360px] min-h-0 w-full overflow-visible lg:h-full">
      <div className="absolute inset-0 overflow-visible">
        <HelixScene />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg via-transparent to-transparent lg:hidden"
      />
    </div>
  );
}
