import Link from "next/link";
import { ArrowLeftIcon } from "@/components/ui/icons/ArrowLeftIcon";
import { HERO_CTA_PRIMARY_CLS, HERO_IMG_FRAME_CLS } from "./HeroStyleDecor";
import type { HeroConfig } from "@/types/hero-config";

const IMG_MAX = { sm: "max-h-[240px]", md: "max-h-[380px]", lg: "max-h-[470px]" };
const RING_SZ = { sm: "h-44 w-44 sm:h-52 sm:w-52", md: "h-56 w-56 sm:h-64 sm:w-64", lg: "h-64 w-64 sm:h-80 sm:w-80" };

export function HeroTextContent({ config }: { config: HeroConfig }) {
  if (!config.showTitle && !config.showSubtitle && !config.showBio) return null;
  const isLight = config.textColor === "light";
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {config.showTitle && <h1 className={`text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl ${isLight ? "text-white" : "text-slate-950 dark:text-white"}`}>{config.title}</h1>}
        {config.showSubtitle && <p className={`text-lg font-bold sm:text-xl ${isLight ? "text-[#f3d576]" : "text-emerald-800 dark:text-emerald-400"}`}>{config.subtitle}</p>}
      </div>
      {config.showBio && <p className={`max-w-2xl text-base leading-relaxed sm:text-lg ${isLight ? "text-white/90" : "text-slate-700 dark:text-slate-300"}`}>{config.bio}</p>}
    </div>
  );
}

export function HeroCtaButtons({ config }: { config: HeroConfig }) {
  if (!config.showCta || (!config.primaryCta.visible && !config.secondaryCta.visible)) return null;
  const isLight = config.textColor === "light";
  const pCls = HERO_CTA_PRIMARY_CLS[config.ctaStyle || "emerald"];
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {config.primaryCta.visible && <Link href={config.primaryCta.href} className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-7 py-3.5 text-sm font-black transition hover:scale-[1.02] ${pCls}`}><span>{config.primaryCta.label}</span><span className="transition-transform group-hover:-translate-x-1"><ArrowLeftIcon /></span></Link>}
      {config.secondaryCta.visible && <Link href={config.secondaryCta.href} className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-7 py-3.5 text-sm font-bold backdrop-blur-sm transition ${isLight ? "border-white/40 bg-white/15 text-white hover:bg-white/25" : "border-slate-300 bg-white/85 text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"}`}>{config.secondaryCta.label}</Link>}
    </div>
  );
}

export function HeroPortrait({ config }: { config: HeroConfig }) {
  if (!config.showHeroImage || config.preset === "cover-only") return null;
  const sz = config.heroImageSize || "md";
  const frame = config.imageFrame || "clean";
  const sizeCls = frame === "gold-ring" ? RING_SZ[sz] : `${IMG_MAX[sz]} w-auto`;
  return (
    <div className="relative flex items-center justify-center">
      <img src={config.heroImage || "/NewHero.png"} alt={`صورة ${config.title}`} className={`${sizeCls} ${HERO_IMG_FRAME_CLS[frame]} transition-all`} />
    </div>
  );
}
