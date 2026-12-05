"use client";

import { Check, Hand, RotateCcw } from "lucide-react";
import { chipCls, cardSelectCls } from "@/lib/utils/ui-selection";
import { DEFAULT_HERO_CONFIG, type HeroConfig, type HeroPreset } from "@/types/hero-config";
import { HeroStyleControls } from "./HeroStyleControls";

const PRESETS: { id: HeroPreset; title: string; visual: string }[] = [
  { id: "right-text", title: "النص يمين • الصورة يسار", visual: "flex-row" },
  { id: "left-text", title: "الصورة يمين • النص يسار", visual: "flex-row-reverse" },
  { id: "centered", title: "توسيط في المنتصف", visual: "flex-col items-center" },
  { id: "bottom-left", title: "سفلي سينمائي", visual: "flex-col justify-end" },
  { id: "cover-only", title: "غلاف ونصوص بدون صورة", visual: "cover" },
];

export function HeroTabLayout({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  return (
    <div className="space-y-3.5">
      <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-50/60 p-3 dark:bg-emerald-950/30 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-black text-emerald-950 dark:text-emerald-100">السحب والإفلات الحر</span>
          <button type="button" onClick={() => onChange({ ...config, layoutMode: config.layoutMode === "free" ? "preset" : "free", templateId: undefined })} className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-black transition cursor-pointer ${chipCls(config.layoutMode === "free")}`}><Hand size={13} /> {config.layoutMode === "free" ? "مفعل الآن" : "تشغيل السحب"}</button>
        </div>
        <p className="text-[11px] text-emerald-800/80 dark:text-emerald-300/80">حرّك النصوص أو الصورة أو الأزرار لأي مكان بالماوس على الشاشة.</p>
        {config.layoutMode === "free" && <button type="button" onClick={() => onChange({ ...config, positions: DEFAULT_HERO_CONFIG.positions })} className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 underline dark:text-emerald-300 cursor-pointer"><RotateCcw size={12} /> إعادة الأماكن الافتراضية</button>}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {PRESETS.map((p) => {
          const active = config.layoutMode === "preset" && config.preset === p.id;
          return (
            <button key={p.id} type="button" onClick={() => onChange({ ...config, layoutMode: "preset", preset: p.id, templateId: undefined })} className={`relative space-y-1.5 rounded-2xl p-2 text-center transition cursor-pointer ${cardSelectCls(active)}`}>
              {active && <span className="absolute top-1.5 end-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white dark:bg-emerald-500"><Check size={10} /></span>}
              <div className={`flex h-10 items-center justify-center gap-1.5 rounded-xl bg-slate-100 p-1.5 dark:bg-slate-800 ${p.visual === "cover" ? "flex-col" : p.visual}`}>
                <div className="space-y-1"><span className="block h-1.5 w-8 rounded bg-slate-400" /><span className="block h-1 w-6 rounded bg-emerald-600" /></div>
                {p.visual !== "cover" && p.visual !== "flex-col justify-end" && <span className="h-6 w-5 rounded-md border border-emerald-600/50 bg-emerald-600/30" />}
              </div>
              <span className="block text-[10px] font-black text-slate-800 dark:text-slate-100">{p.title}</span>
            </button>
          );
        })}
      </div>
      <HeroStyleControls config={config} onChange={onChange} />
    </div>
  );
}
