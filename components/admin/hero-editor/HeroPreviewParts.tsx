"use client";

import type { HeroConfig } from "@/types/hero-config";

interface Props {
  part: "text" | "image" | "cta" | "preset";
  config: HeroConfig;
}

export function HeroPreviewParts({ part, config }: Props) {
  const isLight = config.textColor === "light";
  const subCls = isLight ? "text-emerald-300" : "text-emerald-700";
  const bioCls = isLight ? "text-white/85" : "text-slate-600";

  const textBlock = (
    <div className="space-y-1.5">
      <h3 className="text-xl font-black sm:text-2xl">{config.title || "العنوان الرئيسي"}</h3>
      <p className={`text-xs font-bold sm:text-sm ${subCls}`}>{config.subtitle}</p>
      <p className={`max-w-md text-[11px] leading-relaxed ${bioCls}`}>{config.bio}</p>
    </div>
  );

  const imgBlock = config.showHeroImage ? (
    <img src={config.heroImage || "/HeroImg.png"} alt={config.title} className="h-44 w-36 rounded-2xl object-contain sm:h-52 sm:w-44" />
  ) : null;

  const ctaBlock = config.showCta ? (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {config.primaryCta.visible && <span className="rounded-xl bg-emerald-700 px-4 py-2 text-[11px] font-bold text-white shadow">{config.primaryCta.label}</span>}
      {config.secondaryCta.visible && <span className={`rounded-xl border px-4 py-2 text-[11px] font-bold ${isLight ? "border-white/40 bg-white/10 text-white" : "border-slate-300 bg-white text-slate-800"}`}>{config.secondaryCta.label}</span>}
    </div>
  ) : null;

  if (part === "text") return textBlock;
  if (part === "image") return imgBlock;
  if (part === "cta") return ctaBlock;

  const dirCls = config.preset === "left-text" ? "md:flex-row-reverse" : config.preset === "centered" ? "flex-col text-center items-center" : "md:flex-row";
  return (
    <div className={`relative z-10 flex min-h-[340px] flex-col items-center justify-between gap-6 p-6 sm:p-8 ${dirCls}`}>
      <div className={`space-y-3 ${config.preset === "centered" ? "flex flex-col items-center" : "flex-1"}`}>
        {textBlock}
        {ctaBlock}
      </div>
      {config.preset !== "cover-only" && imgBlock}
    </div>
  );
}
