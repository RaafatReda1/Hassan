"use client";

import { useRef } from "react";
import { Palette, Hand } from "lucide-react";
import type { HeroConfig, HeroPos } from "@/types/hero-config";
import { DraggableHeroBlock } from "./DraggableHeroBlock";
import { HeroCanvasParts, type HeroPanel } from "./HeroCanvasParts";

interface Props {
  config: HeroConfig;
  onChange: (next: HeroConfig) => void;
  onSelect: (panel: HeroPanel) => void;
}

export function HeroInteractiveCanvas({ config, onChange, onSelect }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const hasCover = config.bgMode === "cover" && Boolean(config.coverImage);
  const dirCls = config.preset === "left-text" ? "md:flex-row-reverse" : config.preset === "centered" ? "flex-col text-center items-center" : "md:flex-row";
  const setPos = (key: "text" | "image" | "cta", pos: HeroPos) => onChange({ ...config, layoutMode: "free", positions: { ...config.positions, [key]: pos } });

  return (
    <div ref={boxRef} onClick={() => onSelect("bg")} style={{ backgroundColor: hasCover ? "#03231c" : config.bgColor }} className="relative min-h-[430px] w-full cursor-pointer overflow-hidden transition-colors">
      {hasCover && <img src={config.coverImage} alt="غلاف" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />}
      {hasCover && <div style={{ opacity: config.coverOverlay / 100 }} className="pointer-events-none absolute inset-0 bg-slate-950" />}
      <div className="relative z-30 flex items-center justify-between gap-2 p-3">
        <button type="button" onClick={(e) => { e.stopPropagation(); onSelect("bg"); }} className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs hover:bg-emerald-700 cursor-pointer"><Palette size={13} /> تغيير الخلفية / الغلاف</button>
        <button type="button" onClick={(e) => { e.stopPropagation(); onChange({ ...config, layoutMode: config.layoutMode === "free" ? "preset" : "free" }); onSelect("layout"); }} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold backdrop-blur-xs cursor-pointer ${config.layoutMode === "free" ? "bg-emerald-600 text-white" : "bg-slate-950/75 text-white hover:bg-emerald-700"}`}>
          <Hand size={13} /> {config.layoutMode === "free" ? "السحب الحر مفعل" : "سحب وإفلات المواقع"}
        </button>
      </div>
      {config.layoutMode === "free" ? (
        <div className="relative h-[380px] w-full">
          <DraggableHeroBlock label="النصوص" pos={config.positions.text} containerRef={boxRef} onMove={(p) => setPos("text", p)}><HeroCanvasParts part="text" config={config} onChange={onChange} onSelect={onSelect} /></DraggableHeroBlock>
          {config.showHeroImage && <DraggableHeroBlock label="الصورة" pos={config.positions.image} containerRef={boxRef} onMove={(p) => setPos("image", p)}><HeroCanvasParts part="image" config={config} onChange={onChange} onSelect={onSelect} /></DraggableHeroBlock>}
          {config.showCta && <DraggableHeroBlock label="الأزرار" pos={config.positions.cta} containerRef={boxRef} onMove={(p) => setPos("cta", p)}><HeroCanvasParts part="cta" config={config} onChange={onChange} onSelect={onSelect} /></DraggableHeroBlock>}
        </div>
      ) : (
        <div className={`relative z-10 flex min-h-[380px] flex-col-reverse items-center justify-between gap-8 px-6 pb-8 pt-2 sm:px-10 ${dirCls}`}>
          <div className={`flex flex-1 flex-col space-y-5 ${config.preset === "centered" ? "items-center text-center" : "text-right"}`}>
            <HeroCanvasParts part="text" config={config} onChange={onChange} onSelect={onSelect} />
            <HeroCanvasParts part="cta" config={config} onChange={onChange} onSelect={onSelect} />
          </div>
          {config.preset !== "cover-only" && <HeroCanvasParts part="image" config={config} onChange={onChange} onSelect={onSelect} />}
        </div>
      )}
    </div>
  );
}
