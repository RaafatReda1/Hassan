"use client";

import { Hand, RotateCcw } from "lucide-react";
import { DEFAULT_HERO_CONFIG, type HeroConfig, type HeroPreset } from "@/types/hero-config";

const PRESETS: { id: HeroPreset; title: string; visual: string }[] = [
  { id: "right-text", title: "النص يمين • الصورة يسار", visual: "flex-row" },
  { id: "left-text", title: "الصورة يمين • النص يسار", visual: "flex-row-reverse" },
  { id: "centered", title: "توسيط في المنتصف", visual: "flex-col items-center" },
  { id: "cover-only", title: "غلاف ونصوص بدون صورة", visual: "cover" },
];

export function HeroTabLayout({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  return (
    <div className="space-y-3.5">
      <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-50/60 p-3 dark:bg-emerald-950/30 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-black text-emerald-950 dark:text-emerald-100">السحب والإفلات الحر</span>
          <button type="button" onClick={() => onChange({ ...config, layoutMode: config.layoutMode === "free" ? "preset" : "free" })} className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-black cursor-pointer ${config.layoutMode === "free" ? "bg-emerald-700 text-white" : "bg-white text-emerald-800 shadow-xs"}`}>
            <Hand size={13} /> {config.layoutMode === "free" ? "مفعل الآن" : "تشغيل السحب"}
          </button>
        </div>
        <p className="text-[11px] text-emerald-800/80 dark:text-emerald-300/80">حرّك النصوص أو الصورة أو الأزرار لأي مكان بالماوس على الشاشة.</p>
        {config.layoutMode === "free" && <button type="button" onClick={() => onChange({ ...config, positions: DEFAULT_HERO_CONFIG.positions })} className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 underline dark:text-emerald-300 cursor-pointer"><RotateCcw size={12} /> إعادة الأماكن الافتراضية</button>}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {PRESETS.map((p) => (
          <button key={p.id} type="button" onClick={() => onChange({ ...config, layoutMode: "preset", preset: p.id })} className={`space-y-2 rounded-2xl border-2 p-2.5 text-center transition cursor-pointer ${config.layoutMode === "preset" && config.preset === p.id ? "border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40" : "border-slate-200 hover:border-emerald-400 dark:border-slate-800"}`}>
            <div className={`flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-100 p-2 dark:bg-slate-800 ${p.visual === "cover" ? "flex-col" : p.visual}`}>
              <div className="space-y-1"><span className="block h-1.5 w-10 rounded bg-slate-400" /><span className="block h-1 w-7 rounded bg-emerald-600" /></div>
              {p.visual !== "cover" && <span className="h-7 w-6 rounded-md bg-emerald-600/30 border border-emerald-600/50" />}
            </div>
            <span className="block text-[10px] font-black text-slate-800 dark:text-slate-100">{p.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
