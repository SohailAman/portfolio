import { useState } from "react";
import { cn } from "@/lib/utils";
/**
 * Avatar — large, prominent profile photo.
 * Falls back to a styled monogram tile when no photo is provided.
 * Drop your photo at /public/images/me.jpg and the page picks it up.
 */
export function Avatar({
  photo,
  initials = "SA",
  className,
  size = 220,
}: {
  photo?: string;
  initials?: string;
  className?: string;
  size?: number;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const showFallback = !photo || imageFailed;

  return (
    <div
      className={cn(
        "relative rounded-3xl overflow-hidden border border-white/8",
        "shadow-[0_24px_60px_-12px_rgba(85,120,240,0.35)]",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {/* gradient ring (outside the rounded mask) */}
      <div
        aria-hidden
        className="absolute -inset-1 rounded-3xl bg-linear-to-br from-blue via-violet to-teal opacity-60 pointer-events-none blur-[2px]"
      />
      <div className="relative w-full h-full rounded-3xl overflow-hidden bg-card">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt="Sohail Aman"
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : null}

        {/* monogram fallback */}
        {showFallback ? <div className="absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center gap-2">
            <div
              className="font-display font-extrabold text-white text-[88px] leading-none"
              style={{
                background:
                  "linear-gradient(135deg, #5578F0 0%, #8B5CF6 50%, #22C4CF 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {initials}
            </div>
            <span className="font-mono text-[10px] text-white/50 tracking-[0.24em] uppercase">
              sohail · aman
            </span>
          </div>
        </div> : null}

        {/* bottom overlay badge — explains the placeholder */}
        {showFallback ? (
          <div className="absolute bottom-0 inset-x-0 px-3 py-2 bg-linear-to-t from-black/70 to-transparent">
            <span className="font-mono text-[8px] text-white/55 tracking-[0.16em] uppercase block text-center">
              /public/images/me.jpg
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
