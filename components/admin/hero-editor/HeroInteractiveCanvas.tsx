"use client";

import { useRef } from "react";
import { Palette, Hand, RotateCcw, Maximize2, Minimize2 } from "lucide-react";
import { chipCls } from "@/lib/utils/ui-selection";
import { DEFAULT_HERO_CONFIG, type HeroConfig, type HeroPos } from "@/types/hero-config";
import { HeroCoverLayer, HERO_RADIUS_CLS } from "@/components/home/hero/HeroCoverLayer";
import { HeroStyleDecor } from "@/components/home/hero/HeroStyleDecor";
import { DraggableHeroBlock } from "./DraggableHeroBlock";
import { HeroCanvasParts, type HeroPanel } from "./HeroCanvasParts";
import { HeroHiddenBar } from "./HeroHiddenBar";

export function HeroInteractiveCanvas({ config, onChange, onSelect }: { config: HeroConfig; onChange: (n: HeroConfig) => void; onSelect: (p: HeroPanel) => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const hasCover = config.bgMode === "cover" && Boolean(config.coverImage);
  const hasText = config.showTitle || config.showSubtitle || config.showBio, hasCta = config.showCta && (config.primaryCta.visible || config.secondaryCta.visible);
  const h = config.heroHeight ?? 460;
  const glassCls = config.textBackdrop ? "rounded-3xl bg-slate-950/55 p-5 backdrop-blur-md border border-white/15 shadow-lg" : "";
  const dirCls = config.preset === "left-text" ? "@md:flex-row-reverse" : config.preset === "centered" ? "flex-col text-center items-center" : config.preset === "bottom-left" ? "flex-col items-start justify-end pt-16" : "@md:flex-row";
  const setPos = (key: "text" | "image" | "cta", pos: HeroPos) => onChange({ ...config, layoutMode: "free", positions: { ...config.positions, [key]: pos } });
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3.5 py-2 dark:border-slate-800 dark:bg-slate-900">
        <span className="text-[11px] font-bold text-slate-500">اضغط على أي نص للكتابة • أو اختر قالباً من الأعلى</span>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" aria-pressed={Boolean(config.fullWidth)} onClick={() => onChange({ ...config, fullWidth: !config.fullWidth, heroRadius: !config.fullWidth ? "none" : "xl" })} className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-black transition cursor-pointer ${chipCls(Boolean(config.fullWidth))}`}>{config.fullWidth ? <Minimize2 size={13} className="text-[#d4af37]" /> : <Maximize2 size={13} />} {config.fullWidth ? "ملء الشاشة 100vw" : "داخل إطار"}</button>
          <button type="button" onClick={() => onSelect("bg")} className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-[11px] font-black text-slate-800 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"><Palette size={13} /> الخلفية</button>
          <button type="button" aria-pressed={config.layoutMode === "free"} onClick={() => onChange({ ...config, layoutMode: config.layoutMode === "free" ? "preset" : "free" })} className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-black transition cursor-pointer ${chipCls(config.layoutMode === "free")}`}><Hand size={13} /> {config.layoutMode === "free" ? "السحب مفعل" : "سحب حر"}</button>
          {config.layoutMode === "free" && <button type="button" onClick={() => onChange({ ...config, positions: DEFAULT_HERO_CONFIG.positions })} title="إعادة الأماكن" className="rounded-xl bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"><RotateCcw size={14} /></button>}
        </div>
      </div>
      <div ref={boxRef} onClick={() => onSelect("bg")} style={{ backgroundColor: hasCover ? "#03231c" : config.bgColor, minHeight: `${h}px` }} className={`relative w-full overflow-hidden transition-all ${config.fullWidth ? "rounded-none" : HERO_RADIUS_CLS[config.heroRadius || "xl"]}`}>
        <HeroCoverLayer config={config} />
        <HeroStyleDecor config={config} />
        {config.layoutMode === "free" && (
          <div style={{ minHeight: `${h}px` }} className="relative z-10 hidden w-full @md:block">
            {hasText && <DraggableHeroBlock label="النصوص" pos={config.positions.text} containerRef={boxRef} onMove={(p) => setPos("text", p)} onRemove={() => onChange({ ...config, showTitle: false, showSubtitle: false, showBio: false })}><div className={glassCls}><HeroCanvasParts part="text" config={config} onChange={onChange} onSelect={onSelect} /></div></DraggableHeroBlock>}
            {config.showHeroImage && <DraggableHeroBlock label="الصورة" pos={config.positions.image} containerRef={boxRef} onMove={(p) => setPos("image", p)} onRemove={() => onChange({ ...config, showHeroImage: false })}><HeroCanvasParts part="image" config={config} onChange={onChange} onSelect={onSelect} /></DraggableHeroBlock>}
            {hasCta && <DraggableHeroBlock label="الأزرار" pos={config.positions.cta} containerRef={boxRef} onMove={(p) => setPos("cta", p)} onRemove={() => onChange({ ...config, showCta: false })}><HeroCanvasParts part="cta" config={config} onChange={onChange} onSelect={onSelect} /></DraggableHeroBlock>}
          </div>
        )}
        <div style={{ minHeight: `${h}px` }} className={`relative z-10 flex flex-col-reverse items-center justify-between gap-6 px-6 py-8 @md:px-10 ${dirCls} ${config.layoutMode === "free" ? "@md:hidden" : ""}`}>
          <div className={`flex flex-1 flex-col space-y-4 ${glassCls} ${config.preset === "centered" ? "items-center text-center" : "text-right"}`}>{hasText && <HeroCanvasParts part="text" config={config} onChange={onChange} onSelect={onSelect} />}{hasCta && <HeroCanvasParts part="cta" config={config} onChange={onChange} onSelect={onSelect} />}</div>
          {config.preset !== "cover-only" && <HeroCanvasParts part="image" config={config} onChange={onChange} onSelect={onSelect} />}
        </div>
      </div>
      <HeroHiddenBar config={config} onChange={onChange} />
    </div>
  );
}
