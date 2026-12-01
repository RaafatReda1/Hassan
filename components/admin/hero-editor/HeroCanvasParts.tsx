"use client";

import { Camera } from "lucide-react";
import { ArrowLeftIcon } from "@/components/ui/icons/ArrowLeftIcon";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";
import type { HeroConfig } from "@/types/hero-config";

export type HeroPanel = "bg" | "media" | "layout" | "texts";

interface Props {
  part: "text" | "image" | "cta";
  config: HeroConfig;
  onChange: (next: HeroConfig) => void;
  onSelect: (panel: HeroPanel) => void;
}

export function HeroCanvasParts({ part, config, onChange, onSelect }: Props) {
  const isLight = config.textColor === "light";

  if (part === "text") {
    return (
      <div className="space-y-3" onClick={(e) => { e.stopPropagation(); onSelect("texts"); }}>
        <InlineEditableText value={config.title} onChange={(title) => onChange({ ...config, title })} onSelect={() => onSelect("texts")} className={`text-3xl font-black tracking-tight sm:text-4xl ${isLight ? "text-white" : "text-slate-950 dark:text-white"}`} />
        <InlineEditableText value={config.subtitle} onChange={(subtitle) => onChange({ ...config, subtitle })} onSelect={() => onSelect("texts")} className={`block text-base font-bold sm:text-lg ${isLight ? "text-emerald-300" : "text-emerald-800 dark:text-emerald-400"}`} />
        <InlineEditableText multiline value={config.bio} onChange={(bio) => onChange({ ...config, bio })} onSelect={() => onSelect("texts")} className={`block max-w-xl text-sm leading-relaxed ${isLight ? "text-white/90" : "text-slate-700 dark:text-slate-300"}`} />
      </div>
    );
  }

  if (part === "image") {
    if (!config.showHeroImage) return null;
    return (
      <div onClick={(e) => { e.stopPropagation(); onSelect("media"); }} className="group relative cursor-pointer rounded-2xl border-2 border-transparent p-1 transition hover:border-dashed hover:border-emerald-500">
        <img src={config.heroImage || "/HeroImg.png"} alt={config.title} className="h-56 w-44 rounded-2xl object-contain sm:h-72 sm:w-56" />
        <span className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-center gap-1 rounded-xl bg-slate-950/80 py-1.5 text-[11px] font-bold text-white opacity-0 transition group-hover:opacity-100"><Camera size={13} /> اضغط لتغيير الصورة</span>
      </div>
    );
  }

  if (!config.showCta) return null;
  return (
    <div onClick={(e) => { e.stopPropagation(); onSelect("media"); }} className="flex flex-wrap items-center gap-3 pt-1">
      {config.primaryCta.visible && (
        <div className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-700 px-5 py-3 text-xs font-bold text-white shadow-md">
          <InlineEditableText value={config.primaryCta.label} onChange={(label) => onChange({ ...config, primaryCta: { ...config.primaryCta, label } })} onSelect={() => onSelect("media")} className="text-white" />
          <ArrowLeftIcon />
        </div>
      )}
      {config.secondaryCta.visible && (
        <div className={`inline-flex items-center rounded-xl border px-5 py-3 text-xs font-bold backdrop-blur-sm ${isLight ? "border-white/40 bg-white/15 text-white" : "border-slate-300 bg-white/90 text-slate-900"}`}>
          <InlineEditableText value={config.secondaryCta.label} onChange={(label) => onChange({ ...config, secondaryCta: { ...config.secondaryCta, label } })} onSelect={() => onSelect("media")} />
        </div>
      )}
    </div>
  );
}
