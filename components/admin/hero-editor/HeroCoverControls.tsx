"use client";

import type { HeroConfig } from "@/types/hero-config";

function SliderRow({ label, val, min, max, unit, onChange }: { label: string; val: number; min: number; max: number; unit: string; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] font-bold text-slate-700 dark:text-slate-200"><span>{label}</span><span dir="ltr" className="text-emerald-700">{val}{unit}</span></div>
      <input type="range" min={min} max={max} value={val} onChange={(e) => onChange(Number(e.target.value))} className="mt-0.5 w-full accent-emerald-700" />
    </div>
  );
}

export function HeroCoverControls({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  const fit = config.coverFit || "cover";
  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
      <div className="space-y-1.5">
        <span className="block text-[11px] font-black text-slate-700 dark:text-slate-200">طريقة احتواء صورة الخلفية:</span>
        <div className="grid grid-cols-2 gap-1.5">
          <button type="button" onClick={() => onChange({ ...config, coverFit: "cover" })} className={`rounded-xl py-2 text-[11px] font-black cursor-pointer ${fit === "cover" ? "bg-[#03231c] text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>ملء الإطار كامل</button>
          <button type="button" onClick={() => onChange({ ...config, coverFit: "contain", coverZoom: 100 })} className={`rounded-xl py-2 text-[11px] font-black cursor-pointer ${fit === "contain" ? "bg-[#03231c] text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>كاملة بدون قصّ</button>
        </div>
      </div>
      {fit === "cover" && (
        <div className="space-y-2 border-t border-slate-100 pt-2 dark:border-slate-800">
          <SliderRow label="تحريك الصورة للأعلى / للأسفل" val={config.coverPosY ?? 50} min={0} max={100} unit="%" onChange={(coverPosY) => onChange({ ...config, coverPosY })} />
          <SliderRow label="تحريك الصورة لليمين / لليسار" val={config.coverPosX ?? 50} min={0} max={100} unit="%" onChange={(coverPosX) => onChange({ ...config, coverPosX })} />
          <SliderRow label="تكبير / تقريب الصورة (Zoom)" val={config.coverZoom ?? 100} min={100} max={160} unit="%" onChange={(coverZoom) => onChange({ ...config, coverZoom })} />
        </div>
      )}
      <div className="space-y-2 border-t border-slate-100 pt-2 dark:border-slate-800">
        <SliderRow label="درجة التعتيم لوضوح الكلام" val={config.coverOverlay ?? 45} min={0} max={85} unit="%" onChange={(coverOverlay) => onChange({ ...config, coverOverlay })} />
        <SliderRow label="تغبيش ناعم للخلفية (Blur)" val={config.coverBlur ?? 0} min={0} max={12} unit="px" onChange={(coverBlur) => onChange({ ...config, coverBlur })} />
      </div>
    </div>
  );
}
