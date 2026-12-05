"use client";

import { useState } from "react";
import { Sparkles, Loader2, Undo2 } from "lucide-react";
import { cardSelectCls } from "@/lib/utils/ui-selection";
import type { BgAiQuality, BgAiProgress } from "@/lib/utils/remove-image-bg";
interface Props { aiBusy: boolean; aiProg: BgAiProgress | null; aiErr: string; hasCutout: boolean; onRunAi: (q: BgAiQuality) => void; onUndoCutout: () => void; }
export function ImageBgAiTab({ aiBusy, aiProg, aiErr, hasCutout, onRunAi, onUndoCutout }: Props) {
  const [quality, setQuality] = useState<BgAiQuality>("isnet_fp16");
  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 p-3.5 dark:border-slate-800">
      <div className="grid grid-cols-2 gap-1.5">
        <button type="button" aria-pressed={quality === "isnet_fp16"} onClick={() => setQuality("isnet_fp16")} className={`rounded-xl py-2 text-[11px] font-black transition cursor-pointer ${cardSelectCls(quality === "isnet_fp16")}`}>
          دقة فائقة (استوديو)
        </button>
        <button type="button" aria-pressed={quality === "isnet_quint8"} onClick={() => setQuality("isnet_quint8")} className={`rounded-xl py-2 text-[11px] font-black transition cursor-pointer ${cardSelectCls(quality === "isnet_quint8")}`}>
          سريع للنت الضعيف
        </button>
      </div>
      <button disabled={aiBusy} type="button" onClick={() => onRunAi(quality)} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#03231c] py-3 text-xs font-black text-white shadow hover:bg-emerald-900 disabled:opacity-60 cursor-pointer">
        {aiBusy ? <Loader2 size={15} className="animate-spin text-[#d4af37]" /> : <Sparkles size={15} className="text-[#d4af37]" />}
        {aiBusy ? "جاري المعالجة بالذكاء الاصطناعي..." : hasCutout ? "إعادة العزل بالذكاء الاصطناعي" : "إزالة الخلفية بالذكاء الاصطناعي"}
      </button>
      {aiProg && (
        <div className="space-y-1">
          <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">{aiProg.label}</p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div style={{ width: `${aiProg.percent}%` }} className="h-full bg-emerald-600 transition-all" />
          </div>
        </div>
      )}
      {aiErr && <p className="rounded-xl bg-rose-50 p-2 text-[11px] font-bold text-rose-700">{aiErr}</p>}
      {hasCutout && !aiBusy && (
        <button type="button" onClick={onUndoCutout} className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-bold hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer">
          <Undo2 size={13} /> إرجاع الخلفية الأصلية
        </button>
      )}
      <p className="text-[10px] leading-relaxed text-slate-400">
        يستخدم نموذج ذكاء اصطناعي حقيقي (IS-Net) لعزل الشخصية بدقة عالية دون المساس بالملابس البيضاء أو السوداء.
      </p>
    </div>
  );
}
