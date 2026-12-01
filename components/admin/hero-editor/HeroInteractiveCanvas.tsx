"use client";

import { useRef } from "react";
import { Palette, Hand, RotateCcw } from "lucide-react";
import { DEFAULT_HERO_CONFIG, type HeroConfig, type HeroPos } from "@/types/hero-config";
import { DraggableHeroBlock } from "./DraggableHeroBlock";
import { HeroCanvasParts, type HeroPanel } from "./HeroCanvasParts";
import { HeroHiddenBar } from "./HeroHiddenBar";

interface Props {
  config: HeroConfig;
  onChange: (next: HeroConfig) => void;
  onSelect: (panel: HeroPanel) => void;
}

export function HeroInteractiveCanvas({ config, onChange, onSelect }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const hasCover = config.bgMode === "cover" && Boolean(config.coverImage);
  const hasText = config.showTitle || config.showSubtitle || config.showBio;
  const hasCta = config.showCta && (config.primaryCta.visible || config.secondaryCta.visible);
  const dirCls = config.preset === "left-text" ? "@md:flex-row-reverse" : config.preset === "centered" ? "flex-col text-center items-center" : "@md:flex-row";
  const setPos = (key: "text" | "image" | "cta", pos: HeroPos) => onChange({ ...config, layoutMode: "free", positions: { ...config.positions, [key]: pos } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3.5 py-2 dark:border-slate-800 dark:bg-slate-900">
        <span className="text-[11px] font-bold text-slate-500">اضغط على أي نص للكتابة • مرّر للحذف أو التغيير</span>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => onSelect("bg")} className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-[11px] font-black text-slate-800 hover:bg-emerald-50 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"><Palette size={13} /> الغلاف</button>
          <button type="button" onClick={() => onChange({ ...config, layoutMode: config.layoutMode === "free" ? "preset" : "free" })} className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-black cursor-pointer ${config.layoutMode === "free" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-800 hover:bg-emerald-50 dark:bg-slate-800 dark:text-slate-100"}`}><Hand size={13} /> {config.layoutMode === "free" ? "السحب مفعل" : "سحب حر"}</button>
          {config.layoutMode === "free" && <button type="button" onClick={() => onChange({ ...config, positions: DEFAULT_HERO_CONFIG.positions })} title="إعادة الأماكن" className="rounded-xl bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200 cursor-pointer"><RotateCcw size={14} /></button>}
        </div>
      </div>
      <div ref={boxRef} onClick={() => onSelect("bg")} style={{ backgroundColor: hasCover ? "#03231c" : config.bgColor }} className="relative min-h-[440px] w-full overflow-hidden transition-colors">
        {hasCover && <img src={config.coverImage} alt="غلاف" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />}
        {hasCover && <div style={{ opacity: config.coverOverlay / 100 }} className="pointer-events-none absolute inset-0 bg-slate-950" />}
        {config.layoutMode === "free" && (
          <div className="relative hidden min-h-[440px] w-full @md:block">
            {hasText && <DraggableHeroBlock label="النصوص" pos={config.positions.text} containerRef={boxRef} onMove={(p) => setPos("text", p)} onRemove={() => onChange({ ...config, showTitle: false, showSubtitle: false, showBio: false })}><HeroCanvasParts part="text" config={config} onChange={onChange} onSelect={onSelect} /></DraggableHeroBlock>}
            {config.showHeroImage && <DraggableHeroBlock label="الصورة" pos={config.positions.image} containerRef={boxRef} onMove={(p) => setPos("image", p)} onRemove={() => onChange({ ...config, showHeroImage: false })}><HeroCanvasParts part="image" config={config} onChange={onChange} onSelect={onSelect} /></DraggableHeroBlock>}
            {hasCta && <DraggableHeroBlock label="الأزرار" pos={config.positions.cta} containerRef={boxRef} onMove={(p) => setPos("cta", p)} onRemove={() => onChange({ ...config, showCta: false })}><HeroCanvasParts part="cta" config={config} onChange={onChange} onSelect={onSelect} /></DraggableHeroBlock>}
          </div>
        )}
        <div className={`relative z-10 flex min-h-[440px] flex-col-reverse items-center justify-between gap-6 px-6 py-8 @md:px-10 ${dirCls} ${config.layoutMode === "free" ? "@md:hidden" : ""}`}>
          <div className={`flex flex-1 flex-col space-y-4 ${config.preset === "centered" ? "items-center text-center" : "text-right"}`}>{hasText && <HeroCanvasParts part="text" config={config} onChange={onChange} onSelect={onSelect} />}{hasCta && <HeroCanvasParts part="cta" config={config} onChange={onChange} onSelect={onSelect} />}</div>
          {config.preset !== "cover-only" && <HeroCanvasParts part="image" config={config} onChange={onChange} onSelect={onSelect} />}
        </div>
      </div>
      <HeroHiddenBar config={config} onChange={onChange} />
    </div>
  );
}
