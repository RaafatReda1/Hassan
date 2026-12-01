import { DEFAULT_HERO_CONFIG } from "@/types/hero-config";
import { HeroCredentials } from "./HeroCredentials";
import { HeroTextContent, HeroCtaButtons, HeroPortrait } from "./HeroDynamicBlocks";
import type { HeroProps } from "./types";

export function HomeHero({ profile, heroConfig }: HeroProps) {
  const cfg = heroConfig || { ...DEFAULT_HERO_CONFIG, title: profile.name, subtitle: profile.profession, bio: profile.bio, heroImage: profile.img_url || "/HeroImg.png" };
  const hasCover = cfg.bgMode === "cover" && Boolean(cfg.coverImage);
  const customBg = hasCover || (cfg.bgColor && cfg.bgColor !== "#fafbfc");
  const dirCls = cfg.preset === "left-text" ? "lg:flex-row-reverse" : cfg.preset === "centered" ? "flex-col text-center items-center" : "lg:flex-row";

  return (
    <section
      id="section-hero"
      aria-label="التعريف بالأمين العام"
      style={customBg ? { backgroundColor: hasCover ? "#03231c" : cfg.bgColor } : undefined}
      className={`animate-luxury-fade scroll-mt-24 relative overflow-hidden border-b border-slate-200/80 target:ring-4 target:ring-emerald-500/60 dark:border-slate-800 ${customBg ? "my-4 rounded-3xl p-8 sm:p-12 shadow-lg" : "pb-16 pt-8"}`}
    >
      {hasCover && <img src={cfg.coverImage} alt="غلاف الموقع" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />}
      {hasCover && <div style={{ opacity: cfg.coverOverlay / 100 }} className="pointer-events-none absolute inset-0 bg-slate-950" />}
      {cfg.layoutMode === "free" && (
        <div className="relative z-10 hidden min-h-[500px] w-full md:block">
          <div style={{ left: `${cfg.positions.text.x}%`, top: `${cfg.positions.text.y}%`, transform: "translate(-50%, -50%)" }} className="absolute max-w-xl"><HeroTextContent config={cfg} /></div>
          {cfg.showHeroImage && <div style={{ left: `${cfg.positions.image.x}%`, top: `${cfg.positions.image.y}%`, transform: "translate(-50%, -50%)" }} className="absolute"><HeroPortrait config={cfg} /></div>}
          {cfg.showCta && <div style={{ left: `${cfg.positions.cta.x}%`, top: `${cfg.positions.cta.y}%`, transform: "translate(-50%, -50%)" }} className="absolute"><HeroCtaButtons config={cfg} /></div>}
        </div>
      )}
      <div className={`relative z-10 flex flex-col-reverse items-center justify-between gap-10 lg:gap-16 ${dirCls} ${cfg.layoutMode === "free" ? "md:hidden" : ""}`}>
        <div className={`flex flex-1 flex-col space-y-6 ${cfg.preset === "centered" ? "items-center text-center" : "text-right"}`}>
          <HeroTextContent config={cfg} />
          {!hasCover && cfg.textColor !== "light" && <HeroCredentials items={profile.credentials} />}
          <HeroCtaButtons config={cfg} />
        </div>
        <HeroPortrait config={cfg} />
      </div>
    </section>
  );
}
