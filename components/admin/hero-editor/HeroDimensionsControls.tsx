"use client";

import type { HeroConfig } from "@/types/hero-config";
import { ToggleSwitch } from "@/components/admin/shared/ToggleSwitch";

const HEIGHTS = [
  { val: 360, label: "قصير" },
  { val: 460, label: "متوسط" },
  { val: 580, label: "كبير" },
  { val: 700, label: "عالي" },
];

const RADII = [
  { id: "none" as const, label: "حادة" },
  { id: "md" as const, label: "متوسطة" },
  { id: "xl" as const, label: "فخمة" },
];

export function HeroDimensionsControls({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  const h = config.heroHeight ?? 460;
  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
      <ToggleSwitch label="غلاف بعرض الشاشة بالكامل (100vw)" checked={Boolean(config.fullWidth)} onChange={(fullWidth) => onChange({ ...config, fullWidth, heroRadius: fullWidth ? "none" : "xl" })} hint="يمتد الغلاف من أقصى اليمين لأقصى اليسار" />
      <div>
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-black"><span>ارتفاع وأبعاد الواجهة</span><span dir="ltr" className="text-emerald-700">{h}px</span></div>
        <div className="mb-2 grid grid-cols-4 gap-1">
          {HEIGHTS.map((p) => <button key={p.val} type="button" onClick={() => onChange({ ...config, heroHeight: p.val })} className={`rounded-lg py-1 text-[10px] font-bold cursor-pointer ${h === p.val ? "bg-[#03231c] text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>{p.label}</button>)}
        </div>
        <input type="range" min={300} max={760} step={10} value={h} onChange={(e) => onChange({ ...config, heroHeight: Number(e.target.value) })} className="w-full accent-emerald-700" />
      </div>
      {!config.fullWidth && (
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold">استدارة حواف الإطار:</span>
          <div className="flex gap-1">{RADII.map((r) => <button key={r.id} type="button" onClick={() => onChange({ ...config, heroRadius: r.id })} className={`rounded-lg px-2.5 py-1 text-[10px] font-bold cursor-pointer ${(config.heroRadius || "xl") === r.id ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>{r.label}</button>)}</div>
        </div>
      )}
      <ToggleSwitch label="لوح زجاجي خلف الكلام" checked={Boolean(config.textBackdrop)} onChange={(textBackdrop) => onChange({ ...config, textBackdrop })} hint="يجعل النصوص واضحة جداً فوق أي خلفية" />
    </div>
  );
}
