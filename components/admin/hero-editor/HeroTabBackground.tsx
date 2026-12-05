"use client";

import { Palette, Image as ImageIcon } from "lucide-react";
import { SEGMENT_TRACK, tabPillCls, cardSelectCls } from "@/lib/utils/ui-selection";
import type { HeroConfig } from "@/types/hero-config";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";
import { HeroCoverControls } from "./HeroCoverControls";
import { HeroDimensionsControls } from "./HeroDimensionsControls";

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
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => onChange({ ...config, bgMode: "solid", templateId: undefined })} className={`flex items-center justify-center gap-1.5 rounded-2xl p-2.5 text-xs font-black transition cursor-pointer ${cardSelectCls(config.bgMode === "solid")}`}><Palette size={15} /> لون ثابت</button>
        <button type="button" onClick={() => onChange({ ...config, bgMode: "cover", textColor: "light", fullWidth: true, heroRadius: "none", templateId: undefined })} className={`flex items-center justify-center gap-1.5 rounded-2xl p-2.5 text-xs font-black transition cursor-pointer ${cardSelectCls(config.bgMode === "cover")}`}><ImageIcon size={15} /> صورة غلاف</button>
      </div>
      {config.bgMode === "solid" ? (
        <div className="space-y-2.5">
          <div className="grid grid-cols-3 gap-1.5">
            {COLORS.map((c) => <button key={c.hex} type="button" onClick={() => onChange({ ...config, bgColor: c.hex, textColor: c.text })} className={`flex items-center gap-1.5 rounded-xl p-2 text-[10px] font-bold transition cursor-pointer ${cardSelectCls((config.bgColor || "").toLowerCase() === c.hex.toLowerCase())}`}><span style={{ backgroundColor: c.hex }} className="h-4 w-4 shrink-0 rounded-full border border-slate-300 dark:border-slate-600" /><span className="truncate">{c.label}</span></button>)}
          </div>
          <label className="flex items-center gap-2 text-xs font-bold"><span>لون خاص:</span><input type="color" value={config.bgColor} onChange={(e) => onChange({ ...config, bgColor: e.target.value })} className="h-8 w-12 cursor-pointer rounded-lg border" /></label>
        </div>
      ) : (
        <div className="space-y-3">
          <ImageDropzone label="صورة الغلاف (خلفية الواجهة)" value={config.coverImage} onChange={(coverImage) => onChange({ ...config, coverImage })} hint="ترفع مباشرة لـ Supabase" />
          <HeroCoverControls config={config} onChange={onChange} />
        </div>
      )}
      <HeroDimensionsControls config={config} onChange={onChange} />
      <div className="flex items-center justify-between rounded-xl border border-slate-200 p-2.5 dark:border-slate-800">
        <span className="text-[11px] font-bold">لون النص:</span>
        <div className={SEGMENT_TRACK}>
          <button type="button" aria-pressed={config.textColor === "dark"} onClick={() => onChange({ ...config, textColor: "dark" })} className={`rounded-lg px-3 py-1 text-[11px] font-black transition cursor-pointer ${tabPillCls(config.textColor === "dark")}`}>أسود</button>
          <button type="button" aria-pressed={config.textColor === "light"} onClick={() => onChange({ ...config, textColor: "light" })} className={`rounded-lg px-3 py-1 text-[11px] font-black transition cursor-pointer ${tabPillCls(config.textColor === "light")}`}>أبيض</button>
        </div>
      </div>
    </div>
  );
}
