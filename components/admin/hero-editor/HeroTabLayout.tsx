"use client";

import { Hand, RotateCcw, LayoutTemplate } from "lucide-react";
import { DEFAULT_HERO_CONFIG, type HeroConfig, type HeroPreset } from "@/types/hero-config";

const PRESETS: { id: HeroPreset; title: string; desc: string }[] = [
  { id: "right-text", title: "النص يمين والصورة يسار", desc: "التصميم الكلاسيكي الرسمي" },
  { id: "left-text", title: "الصورة يمين والنص يسار", desc: "ترتيب معكوس أنيق" },
  { id: "centered", title: "كل شيء في المنتصف", desc: "مناسب للغلاف الموسط" },
  { id: "cover-only", title: "غلاف ونصوص فقط", desc: "بدون صورة شخصية جانبية" },
];

export function HeroTabLayout({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border-2 border-emerald-600/40 bg-emerald-50/70 p-3.5 dark:bg-emerald-950/30">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-black text-emerald-900 dark:text-emerald-200">السحب والإفلات الحر بالماوس</p>
            <p className="text-[11px] text-emerald-800/80 dark:text-emerald-300/80">فعّل هذا الخيار ثم اسحب النص أو الصورة أو الأزرار لأي مكان تريده في المعاينة.</p>
          </div>
          <button type="button" onClick={() => onChange({ ...config, layoutMode: "free" })} className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black cursor-pointer ${config.layoutMode === "free" ? "bg-emerald-700 text-white" : "bg-white text-emerald-800 shadow-xs"}`}>
            <Hand size={15} /> {config.layoutMode === "free" ? "مفعل الآن" : "تفعيل السحب"}
          </button>
        </div>
        {config.layoutMode === "free" && (
          <button type="button" onClick={() => onChange({ ...config, positions: DEFAULT_HERO_CONFIG.positions })} className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 underline dark:text-emerald-300 cursor-pointer">
            <RotateCcw size={12} /> إعادة أماكن العناصر للوضع الطبيعي
          </button>
        )}
      </div>
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-700 dark:text-slate-200"><LayoutTemplate size={14} /> أو اختر ترتيباً جاهزاً بنقرة واحدة:</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PRESETS.map((p) => (
            <button key={p.id} type="button" onClick={() => onChange({ ...config, layoutMode: "preset", preset: p.id })} className={`rounded-2xl border-2 p-3 text-start transition cursor-pointer ${config.layoutMode === "preset" && config.preset === p.id ? "border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40" : "border-slate-200 hover:border-emerald-400 dark:border-slate-800"}`}>
              <p className="text-xs font-black text-slate-900 dark:text-white">{p.title}</p>
              <p className="text-[11px] text-slate-500">{p.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
