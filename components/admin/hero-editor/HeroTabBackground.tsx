"use client";

import { Palette, Image as ImageIcon } from "lucide-react";
import type { HeroConfig } from "@/types/hero-config";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";

const COLORS = [
  { hex: "#fafbfc", text: "dark" as const, label: "أبيض ناصع" },
  { hex: "#f0fdf4", text: "dark" as const, label: "أخضر فاتح" },
  { hex: "#fffbeb", text: "dark" as const, label: "ذهبي هادئ" },
  { hex: "#03231c", text: "light" as const, label: "زمردي ملكي" },
  { hex: "#0f172a", text: "light" as const, label: "كحلي رسمي" },
  { hex: "#1c1917", text: "light" as const, label: "داكن فخم" },
];

export function HeroTabBackground({ config, onChange }: { config: HeroConfig; onChange: (n: HeroConfig) => void }) {
  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => onChange({ ...config, bgMode: "solid" })} className={`flex items-center justify-center gap-2 rounded-2xl border-2 p-2.5 text-xs font-black cursor-pointer ${config.bgMode === "solid" ? "border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-white" : "border-slate-200 dark:border-slate-800"}`}><Palette size={16} /> لون خلفية ثابت</button>
        <button type="button" onClick={() => onChange({ ...config, bgMode: "cover", textColor: "light" })} className={`flex items-center justify-center gap-2 rounded-2xl border-2 p-2.5 text-xs font-black cursor-pointer ${config.bgMode === "cover" ? "border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-white" : "border-slate-200 dark:border-slate-800"}`}><ImageIcon size={16} /> صورة غلاف كاملة</button>
      </div>
      {config.bgMode === "solid" ? (
        <div className="space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            {COLORS.map((c) => (
              <button key={c.hex} type="button" onClick={() => onChange({ ...config, bgColor: c.hex, textColor: c.text })} className={`flex items-center gap-2 rounded-xl border p-2 text-[11px] font-bold cursor-pointer ${config.bgColor === c.hex ? "border-emerald-600 ring-2 ring-emerald-500/30" : "border-slate-200 dark:border-slate-700"}`}><span style={{ backgroundColor: c.hex }} className="h-5 w-5 shrink-0 rounded-full border border-slate-300" /><span className="truncate">{c.label}</span></button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-xs font-bold"><span>أو اختر أي لون خاص:</span><input type="color" value={config.bgColor} onChange={(e) => onChange({ ...config, bgColor: e.target.value })} className="h-8 w-12 cursor-pointer rounded-lg border" /></label>
        </div>
      ) : (
        <div className="space-y-3">
          <ImageDropzone label="صورة الغلاف (خلفية الواجهة)" value={config.coverImage} onChange={(url) => onChange({ ...config, coverImage: url })} hint="ترفع مباشرة لمكتبة الموقع (Supabase)" />
          <div><div className="flex justify-between text-xs font-bold"><span>درجة تعتيم الغلاف لوضوح الكلام</span><span>{config.coverOverlay}%</span></div><input type="range" min={0} max={80} value={config.coverOverlay} onChange={(e) => onChange({ ...config, coverOverlay: Number(e.target.value) })} className="mt-1 w-full accent-emerald-700" /></div>
        </div>
      )}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 p-2.5 dark:border-slate-800">
        <span className="text-xs font-bold">لون الكتابة فوق الخلفية:</span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => onChange({ ...config, textColor: "dark" })} className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${config.textColor === "dark" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"}`}>أسود (فاتح)</button>
          <button type="button" onClick={() => onChange({ ...config, textColor: "light" })} className={`rounded-lg px-3 py-1 text-xs font-bold cursor-pointer ${config.textColor === "light" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-700"}`}>أبيض (غامق/صورة)</button>
        </div>
      </div>
    </div>
  );
}
