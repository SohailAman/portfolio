import { HelixScene } from "@/components/three/helix/helix-scene";

/** HeroHelix — desktop and mobile wrapper around the interactive DNA helix. */
export function HeroHelix() {
  return (
    <>
      <div className="hidden h-full min-h-0 overflow-visible lg:block">
        <div className="relative h-full min-h-0 w-full overflow-visible">
          <div className="absolute inset-0 overflow-visible">
            <HelixScene />
          </div>
        </div>
      </div>

      <div className="relative h-[360px] w-full overflow-visible lg:hidden">
        <HelixScene />

        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg via-transparent to-transparent pointer-events-none"
        />
      </div>
    </>
  );
}
