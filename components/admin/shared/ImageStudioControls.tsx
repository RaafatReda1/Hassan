"use client";

import { useState } from "react";
import { RotateCw, FlipHorizontal2 } from "lucide-react";
import type { ImageEditState } from "@/lib/utils/render-edited-image";
import type { BgAiQuality, BgAiProgress } from "@/lib/utils/remove-image-bg";
import { ImageBgAiTab } from "./ImageBgAiTab";

const ASPECTS = [{ id: "original", l: "أصلي" }, { id: "1:1", l: "مربع 1:1" }, { id: "16:9", l: "عريض 16:9" }, { id: "3:4", l: "عمودي 3:4" }] as const;
const PRESETS = [{ l: "طبيعي", p: { brightness: 100, contrast: 100, saturate: 100, blur: 0 } }, { l: "واضح ومشرق", p: { brightness: 112, contrast: 110, saturate: 115, blur: 0 } }, { l: "فخم وعميق", p: { brightness: 98, contrast: 122, saturate: 120, blur: 0 } }, { l: "أبيض وأسود", p: { brightness: 104, contrast: 115, saturate: 0, blur: 0 } }];

function Slider({ label, val, min, max, unit, onChange }: { label: string; val: number; min: number; max: number; unit: string; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] font-bold"><span>{label}</span><span dir="ltr" className="text-emerald-700">{val}{unit}</span></div>
      <input type="range" min={min} max={max} value={val} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-emerald-700" />
    </div>
  );
}

interface Props { st: ImageEditState; onChange: (n: ImageEditState) => void; aiBusy: boolean; aiProg: BgAiProgress | null; aiErr: string; hasCutout: boolean; onRunAi: (q: BgAiQuality) => void; onUndoCutout: () => void; }

export function ImageStudioControls(p: Props) {
  const [tab, setTab] = useState<"size" | "filter" | "bg">("bg");

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
        {([["bg", "إزالة الخلفية AI"], ["size", "الأبعاد والقص"], ["filter", "الفلاتر"]] as const).map(([id, l]) => (
          <button key={id} type="button" onClick={() => setTab(id)} className={`rounded-xl py-2 text-[10px] font-black cursor-pointer ${tab === id ? "bg-[#03231c] text-white" : "text-slate-600 dark:text-slate-300"}`}>{l}</button>
        ))}
      </div>
      {tab === "bg" && <ImageBgAiTab aiBusy={p.aiBusy} aiProg={p.aiProg} aiErr={p.aiErr} hasCutout={p.hasCutout} onRunAi={p.onRunAi} onUndoCutout={p.onUndoCutout} />}
      {tab === "size" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-1.5">{ASPECTS.map((a) => <button key={a.id} type="button" onClick={() => p.onChange({ ...p.st, aspect: a.id })} className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${p.st.aspect === a.id ? "border-emerald-600 bg-emerald-50 text-emerald-900" : "border-slate-200 dark:border-slate-700"}`}>{a.l}</button>)}</div>
          <Slider label="دقة وحجم الصورة" val={p.st.maxSize} min={200} max={1600} unit="px" onChange={(maxSize) => p.onChange({ ...p.st, maxSize })} />
          <div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => p.onChange({ ...p.st, rotate: (p.st.rotate + 90) % 360 })} className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-bold hover:border-emerald-500 cursor-pointer"><RotateCw size={14} /> تدوير 90°</button><button type="button" onClick={() => p.onChange({ ...p.st, flipX: !p.st.flipX })} className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-bold hover:border-emerald-500 cursor-pointer"><FlipHorizontal2 size={14} /> عكس أفقي</button></div>
        </div>
      )}
      {tab === "filter" && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 gap-1.5">{PRESETS.map((pr) => <button key={pr.l} type="button" onClick={() => p.onChange({ ...p.st, ...pr.p })} className="rounded-xl border border-slate-200 py-1.5 text-[11px] font-bold hover:border-emerald-600 hover:bg-emerald-50 cursor-pointer">{pr.l}</button>)}</div>
          <Slider label="السطوع" val={p.st.brightness} min={50} max={150} unit="%" onChange={(brightness) => p.onChange({ ...p.st, brightness })} />
          <Slider label="التباين" val={p.st.contrast} min={50} max={160} unit="%" onChange={(contrast) => p.onChange({ ...p.st, contrast })} />
          <Slider label="قوة الألوان" val={p.st.saturate} min={0} max={200} unit="%" onChange={(saturate) => p.onChange({ ...p.st, saturate })} />
          <Slider label="التغبيش (Blur)" val={p.st.blur} min={0} max={10} unit="px" onChange={(blur) => p.onChange({ ...p.st, blur })} />
        </div>
      )}
    </div>
  );
}
