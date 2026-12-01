"use client";

import { useRef } from "react";
import { Hand, Eye } from "lucide-react";
import type { HeroConfig, HeroPos } from "@/types/hero-config";
import { DraggableHeroBlock } from "./DraggableHeroBlock";
import { HeroPreviewParts } from "./HeroPreviewParts";

interface Props {
  config: HeroConfig;
  onChange: (next: HeroConfig) => void;
}

export function HeroLiveCanvas({ config, onChange }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const isLight = config.textColor === "light";
  const hasCover = config.bgMode === "cover" && Boolean(config.coverImage);

  const setPos = (key: "text" | "image" | "cta", pos: HeroPos) => {
    onChange({ ...config, layoutMode: "free", positions: { ...config.positions, [key]: pos } });
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-white"><Eye size={15} className="text-emerald-600" /> معاينة حية لشكل الموقع أمام الزوار</span>
        <button type="button" onClick={() => onChange({ ...config, layoutMode: config.layoutMode === "free" ? "preset" : "free" })} className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${config.layoutMode === "free" ? "bg-emerald-700 text-white" : "border border-emerald-600/40 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"}`}>
          <Hand size={13} /> {config.layoutMode === "free" ? "وضع السحب الحر مفعل (اسحب أي عنصر)" : "تفعيل السحب والإفلات الحر"}
        </button>
      </div>
      <div
        ref={boxRef}
        style={{ backgroundColor: hasCover ? "#03231c" : config.bgColor }}
        className={`relative min-h-[340px] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-inner dark:border-slate-800 ${isLight ? "text-white" : "text-slate-900"}`}
      >
        {hasCover && <img src={config.coverImage} alt="غلاف" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />}
        {hasCover && <div style={{ opacity: config.coverOverlay / 100 }} className="pointer-events-none absolute inset-0 bg-slate-950" />}
        {config.layoutMode === "free" ? (
          <div className="relative h-[340px] w-full">
            <DraggableHeroBlock label="النصوص" pos={config.positions.text} containerRef={boxRef} onMove={(p) => setPos("text", p)}><HeroPreviewParts part="text" config={config} /></DraggableHeroBlock>
            {config.showHeroImage && <DraggableHeroBlock label="الصورة" pos={config.positions.image} containerRef={boxRef} onMove={(p) => setPos("image", p)}><HeroPreviewParts part="image" config={config} /></DraggableHeroBlock>}
            {config.showCta && <DraggableHeroBlock label="الأزرار" pos={config.positions.cta} containerRef={boxRef} onMove={(p) => setPos("cta", p)}><HeroPreviewParts part="cta" config={config} /></DraggableHeroBlock>}
          </div>
        ) : (
          <HeroPreviewParts part="preset" config={config} />
        )}
      </div>
    </div>
  );
}
