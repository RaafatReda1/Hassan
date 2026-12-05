import { DEFAULT_HERO_CONFIG } from "@/types/hero-config";
import { HeroCredentials } from "./HeroCredentials";
import { HeroTextContent, HeroCtaButtons, HeroPortrait } from "./HeroDynamicBlocks";
import { HeroCoverLayer, HERO_RADIUS_CLS } from "./HeroCoverLayer";
import { HeroStyleDecor } from "./HeroStyleDecor";
import type { HeroProps } from "./types";

export function HomeHero({ profile, heroConfig }: HeroProps) {
  const cfg = heroConfig || { ...DEFAULT_HERO_CONFIG, title: profile.name, subtitle: profile.profession, bio: profile.bio, heroImage: profile.img_url || "/HeroImg.png" };
  const hasCover = cfg.bgMode === "cover" && Boolean(cfg.coverImage);
  const customBg = hasCover || (cfg.bgColor && cfg.bgColor !== "#fafbfc");
  const isFull = Boolean(cfg.fullWidth);
  const h = cfg.heroHeight ?? 460;
  const isBottom = cfg.preset === "bottom-left" && cfg.layoutMode !== "free";
  const glassCls = cfg.textBackdrop ? "rounded-3xl bg-slate-950/55 p-6 backdrop-blur-md border border-white/15 shadow-lg" : "";
  const dirCls = cfg.preset === "left-text" ? "lg:flex-row-reverse" : cfg.preset === "centered" ? "flex-col text-center items-center" : cfg.preset === "bottom-left" ? "flex-col items-start justify-end pt-20" : "lg:flex-row";
  const boxCls = isFull ? "w-full rounded-none px-4 py-10 sm:px-8 shadow-md" : customBg ? `my-4 ${HERO_RADIUS_CLS[cfg.heroRadius || "xl"]} p-8 sm:p-12 shadow-lg` : "pb-16 pt-8";

  return (
    <section
      id="section-hero"
      aria-label="التعريف بالأمين العام"
      style={{ ...(customBg ? { backgroundColor: hasCover ? "#03231c" : cfg.bgColor } : {}), minHeight: customBg || isFull ? `${h}px` : undefined }}
      className={`animate-luxury-fade scroll-mt-24 relative flex overflow-hidden border-b border-slate-200/80 target:ring-4 target:ring-emerald-500/60 dark:border-slate-800 ${isBottom ? "items-end" : "items-center"} ${boxCls}`}
    >
      <HeroCoverLayer config={cfg} />
      <HeroStyleDecor config={cfg} />
      {cfg.layoutMode === "free" && (
        <div style={{ minHeight: `${h}px` }} className={`relative z-10 hidden w-full md:block ${isFull ? "mx-auto max-w-6xl" : ""}`}>
          <div style={{ left: `${cfg.positions.text.x}%`, top: `${cfg.positions.text.y}%`, transform: "translate(-50%, -50%)" }} className={`absolute max-w-xl ${glassCls}`}><HeroTextContent config={cfg} /></div>
          {cfg.showHeroImage && <div style={{ left: `${cfg.positions.image.x}%`, top: `${cfg.positions.image.y}%`, transform: "translate(-50%, -50%)" }} className="absolute"><HeroPortrait config={cfg} /></div>}
          {cfg.showCta && <div style={{ left: `${cfg.positions.cta.x}%`, top: `${cfg.positions.cta.y}%`, transform: "translate(-50%, -50%)" }} className="absolute"><HeroCtaButtons config={cfg} /></div>}
        </div>
      )}
      <div className={`relative z-10 flex w-full flex-col-reverse items-center justify-between gap-10 lg:gap-16 ${isFull ? "mx-auto max-w-6xl" : ""} ${dirCls} ${cfg.layoutMode === "free" ? "md:hidden" : ""}`}>
        <div className={`flex flex-1 flex-col space-y-6 ${glassCls} ${cfg.preset === "centered" ? "items-center text-center" : "text-right"}`}>
          <HeroTextContent config={cfg} />
          {!hasCover && cfg.textColor !== "light" && cfg.preset !== "bottom-left" && <HeroCredentials items={profile.credentials} />}
          <HeroCtaButtons config={cfg} />
        </div>
        <HeroPortrait config={cfg} />
      </div>
    </section>
  );
}
