import type { HeroConfig } from "@/types/hero-config";

export const HERO_RADIUS_CLS = {
  none: "rounded-none",
  md: "rounded-2xl",
  xl: "rounded-3xl",
} as const;

export function HeroCoverLayer({ config }: { config: HeroConfig }) {
  if (config.bgMode !== "cover" || !config.coverImage) return null;
  const fit = config.coverFit || "cover";
  const posX = config.coverPosX ?? 50;
  const posY = config.coverPosY ?? 50;
  const zoom = (config.coverZoom ?? 100) / 100;
  const blur = config.coverBlur ?? 0;

  return (
    <>
      {fit === "contain" && (
        <img
          src={config.coverImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
        />
      )}
      <img
        src={config.coverImage}
        alt="غلاف الواجهة"
        style={{
          objectPosition: `${posX}% ${posY}%`,
          transform: `scale(${zoom})`,
          filter: blur > 0 ? `blur(${blur}px)` : undefined,
        }}
        className={`pointer-events-none absolute inset-0 h-full w-full transition-all duration-150 ${fit === "contain" ? "object-contain" : "object-cover"}`}
      />
      <div style={{ opacity: (config.coverOverlay ?? 45) / 100 }} className="pointer-events-none absolute inset-0 bg-slate-950" />
    </>
  );
}
