"use client";

import { Camera, Trash2, X } from "lucide-react";
import { ArrowLeftIcon } from "@/components/ui/icons/ArrowLeftIcon";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";
import { HERO_CTA_PRIMARY_CLS, HERO_IMG_FRAME_CLS } from "@/components/home/hero/HeroStyleDecor";
import { HeroCanvasText } from "./HeroCanvasText";
import type { HeroConfig } from "@/types/hero-config";

export type HeroPanel = "parts" | "bg" | "layout";
const IMG_SIZES = { sm: "h-40 w-auto sm:h-48", md: "h-52 w-auto sm:h-64", lg: "h-64 w-auto sm:h-80" };
const RING_SIZES = { sm: "h-36 w-36 sm:h-44 sm:w-44", md: "h-44 w-44 sm:h-56 sm:w-56", lg: "h-56 w-56 sm:h-68 sm:w-68" };

interface Props { part: "text" | "image" | "cta"; config: HeroConfig; onChange: (next: HeroConfig) => void; onSelect: (panel: HeroPanel) => void; }

export function HeroCanvasParts({ part, config, onChange, onSelect }: Props) {
  const isLight = config.textColor === "light";
  if (part === "text") return <HeroCanvasText config={config} onChange={onChange} onSelect={() => onSelect("parts")} />;

  if (part === "image") {
    if (!config.showHeroImage) return null;
    const frame = config.imageFrame || "clean";
    const sz = frame === "gold-ring" ? RING_SIZES[config.heroImageSize || "md"] : IMG_SIZES[config.heroImageSize || "md"];
    return (
      <div onClick={(e) => { e.stopPropagation(); onSelect("parts"); }} className="group relative cursor-pointer rounded-2xl border-2 border-transparent p-1 transition hover:border-dashed hover:border-emerald-400">
        <img src={config.heroImage || "/NewHero.png"} alt={config.title} className={`${sz} ${HERO_IMG_FRAME_CLS[frame]} transition-all`} />
        <div className="absolute bottom-2 inset-x-1 flex items-center justify-center gap-1.5 opacity-0 transition group-hover:opacity-100">
          <span className="inline-flex items-center gap-1 rounded-xl bg-slate-950/85 px-2.5 py-1 text-[10px] font-bold text-white"><Camera size={12} /> تغيير</span>
          <button type="button" onClick={(e) => { e.stopPropagation(); onChange({ ...config, showHeroImage: false }); }} className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-rose-700 cursor-pointer"><Trash2 size={12} /> حذف</button>
        </div>
      </div>
    );
  }

  if (!config.showCta) return null;
  const pCls = HERO_CTA_PRIMARY_CLS[config.ctaStyle || "emerald"];
  return (
    <div onClick={(e) => { e.stopPropagation(); onSelect("parts"); }} className="flex flex-wrap items-center gap-2.5 pt-1">
      {config.primaryCta.visible && (
        <div className={`group/btn relative inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-bold ${pCls}`}>
          <InlineEditableText value={config.primaryCta.label} onChange={(label) => onChange({ ...config, primaryCta: { ...config.primaryCta, label } })} /><ArrowLeftIcon />
          <button type="button" onClick={(e) => { e.stopPropagation(); onChange({ ...config, primaryCta: { ...config.primaryCta, visible: false } }); }} className="absolute -top-2 -start-2 rounded-full bg-rose-600 p-0.5 text-white opacity-0 shadow transition group-hover/btn:opacity-100 cursor-pointer"><X size={11} /></button>
        </div>
      )}
      {config.secondaryCta.visible && (
        <div className={`group/btn relative inline-flex items-center whitespace-nowrap rounded-xl border px-5 py-2.5 text-xs font-bold backdrop-blur-sm ${isLight ? "border-white/40 bg-white/15 text-white" : "border-slate-300 bg-white/90 text-slate-900"}`}>
          <InlineEditableText value={config.secondaryCta.label} onChange={(label) => onChange({ ...config, secondaryCta: { ...config.secondaryCta, label } })} />
          <button type="button" onClick={(e) => { e.stopPropagation(); onChange({ ...config, secondaryCta: { ...config.secondaryCta, visible: false } }); }} className="absolute -top-2 -start-2 rounded-full bg-rose-600 p-0.5 text-white opacity-0 shadow transition group-hover/btn:opacity-100 cursor-pointer"><X size={11} /></button>
        </div>
      )}
    </div>
  );
}
