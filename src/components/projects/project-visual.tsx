import Image from "next/image";

export function ProjectVisual({ cover, title, featured = false }: { cover: string; title: string; featured?: boolean }) {
  const isAppIcon = cover.endsWith("-icon.png");

  return (
    <div className={`relative grid place-items-center overflow-hidden bg-bg2 ${featured ? "min-h-40 sm:min-h-56" : "aspect-video"}`}>
      {isAppIcon ? (
        <Image src={cover} alt={`${title} app icon`} width={128} height={128} className="size-24 object-contain sm:size-28" />
      ) : (
        <Image
          src={cover}
          alt={`${title} project preview`}
          fill
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-contain"
        />
      )}
    </div>
  );
}
