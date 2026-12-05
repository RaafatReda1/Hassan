"use client";

import type { HeroTemplateWire } from "@/lib/templates/hero-templates";

export function HeroTemplateWireframe({ wire }: { wire: HeroTemplateWire }) {
  const txtCls = wire.light ? "bg-white/85" : "bg-slate-800";
  const accentCls = wire.gold ? "bg-[#d4af37]" : "bg-emerald-500";
  const imgShapeCls = wire.shape === "circle" ? "h-7 w-7 rounded-full border border-[#d4af37]" : wire.shape === "arch" ? "h-8 w-6 rounded-t-full rounded-b-sm border border-[#d4af37]/70" : "h-7 w-6 rounded-md border border-white/25";
  const rowCls = wire.align === "center" ? "flex-col items-center justify-center text-center" : wire.align === "bottom" ? "flex-col justify-end items-end" : wire.img === "right" ? "flex-row items-center justify-between" : "flex-row-reverse items-center justify-between";

  return (
    <div style={{ backgroundColor: wire.bg }} className={`relative flex h-14 w-full overflow-hidden rounded-lg border border-slate-300/40 p-2 ${rowCls}`}>
      {wire.img !== "none" && <div className={`shrink-0 bg-emerald-400/25 ${imgShapeCls}`} />}
      <div className={`flex flex-col gap-1 ${wire.align === "center" ? "items-center" : "items-start"}`}>
        <span className={`h-1.5 w-12 rounded-full ${txtCls}`} />
        <span className={`h-1 w-8 rounded-full opacity-70 ${txtCls}`} />
        {wire.cta && <span className={`mt-0.5 h-2 w-7 rounded-xs ${accentCls}`} />}
      </div>
    </div>
  );
}
