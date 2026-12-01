import Link from "next/link";
import { ArrowLeftIcon } from "@/components/ui/icons/ArrowLeftIcon";
import type { HeroConfig } from "@/types/hero-config";

const IMG_MAX = { sm: "max-h-[260px]", md: "max-h-[380px]", lg: "max-h-[480px]" };

export function HeroTextContent({ config }: { config: HeroConfig }) {
  if (!config.showTitle && !config.showSubtitle && !config.showBio) return null;
  const isLight = config.textColor === "light";
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {config.showTitle && <h1 className={`text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl ${isLight ? "text-white" : "text-slate-950 dark:text-white"}`}>{config.title}</h1>}
        {config.showSubtitle && <p className={`text-lg font-bold sm:text-xl ${isLight ? "text-emerald-300" : "text-emerald-800 dark:text-emerald-400"}`}>{config.subtitle}</p>}
      </div>
      {config.showBio && <p className={`max-w-2xl text-base leading-relaxed sm:text-lg ${isLight ? "text-white/90" : "text-slate-700 dark:text-slate-300"}`}>{config.bio}</p>}
    </div>
  );
}

export function HeroCtaButtons({ config }: { config: HeroConfig }) {
  if (!config.showCta || (!config.primaryCta.visible && !config.secondaryCta.visible)) return null;
  const isLight = config.textColor === "light";
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {config.primaryCta.visible && (
        <Link href={config.primaryCta.href} className="group inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-700 px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:scale-[1.02]">
          <span>{config.primaryCta.label}</span>
          <span className="transition-transform group-hover:-translate-x-1"><ArrowLeftIcon /></span>
        </Link>
      )}
      {config.secondaryCta.visible && (
        <Link href={config.secondaryCta.href} className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-7 py-3.5 text-sm font-bold backdrop-blur-sm transition ${isLight ? "border-white/40 bg-white/15 text-white hover:bg-white/25" : "border-slate-300 bg-white/85 text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"}`}>
          {config.secondaryCta.label}
        </Link>
      )}
    </div>
  );
}

export function HeroPortrait({ config }: { config: HeroConfig }) {
  if (!config.showHeroImage || config.preset === "cover-only") return null;
  return (
    <div className="relative flex items-center justify-center">
      <img src={config.heroImage || "/HeroImg.png"} alt={`صورة ${config.title}`} className={`${IMG_MAX[config.heroImageSize || "md"]} w-auto rounded-2xl object-contain`} />
    </div>
  );
}
