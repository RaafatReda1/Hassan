"use client";

import { useState } from "react";
import { X, Check, Wand2, RotateCcw, Loader2 } from "lucide-react";
import { SEGMENT_TRACK, tabPillCls } from "@/lib/utils/ui-selection";
import { ImageStudioControls } from "./ImageStudioControls";
import { UploadStatusBadge } from "./UploadStatusBadge";
import { useImageStudio } from "./useImageStudio";

interface Props { src: string; onApply: (newUrl: string) => void; onClose: () => void; }
const STAGE_BG = {
  checker: "studio-checker",
  dark: "bg-[#070b14]",
  light: "bg-white",
} as const;
const STAGES = [["checker", "شفاف"], ["dark", "داكن"], ["light", "فاتح"]] as const;

export function ImageStudioModal({ src, onApply, onClose }: Props) {
  const s = useImageStudio(src, onApply, onClose);
  const [stageBg, setStageBg] = useState<keyof typeof STAGE_BG>("checker");
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-5">
      <div onClick={(e) => e.stopPropagation()} className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between bg-[#03231c] px-5 py-3.5 text-white">
          <span className="inline-flex items-center gap-2 text-sm font-black"><Wand2 size={17} className="text-[#d4af37]" /> استوديو تعديل الصورة (AI عزل الخلفية • الأبعاد • الفلاتر)</span>
          <button type="button" onClick={onClose} className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"><X size={17} /></button>
        </div>
        <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-5 lg:grid-cols-[1fr_330px]">
          <div className={`relative flex min-h-[280px] items-center justify-center rounded-2xl border border-slate-200 p-4 pt-12 dark:border-slate-800 ${STAGE_BG[stageBg]}`}>
            <div className={`absolute top-2.5 start-2.5 ${SEGMENT_TRACK}`}>
              {STAGES.map(([id, l]) => <button key={id} type="button" aria-pressed={stageBg === id} onClick={() => setStageBg(id)} className={`rounded-lg px-2 py-0.5 text-[10px] font-black transition cursor-pointer ${tabPillCls(stageBg === id)}`}>{l}</button>)}
            </div>
            <canvas ref={s.canvasRef} className="max-h-[360px] max-w-full rounded-xl shadow-[0_12px_32px_rgba(0,0,0,0.22)] ring-1 ring-black/10 dark:ring-white/10" />
          </div>
          <div className="space-y-4"><ImageStudioControls st={s.st} onChange={s.setSt} aiBusy={s.aiBusy} aiProg={s.aiProg} aiErr={s.aiErr} hasCutout={s.hasCutout} onRunAi={s.handleRunAi} onUndoCutout={s.undoCutout} /><UploadStatusBadge feedback={s.feedback} onRetry={s.handleSave} /></div>
        </div>
        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 dark:border-slate-800">
          <button type="button" onClick={s.resetAll} className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"><RotateCcw size={13} /> إعادة للأصل</button>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer">إلغاء</button>
            <button disabled={s.saving || s.aiBusy || !s.loaded} type="button" onClick={s.handleSave} className="inline-flex items-center gap-1.5 rounded-xl bg-[#03231c] px-5 py-2 text-xs font-black text-white shadow hover:bg-emerald-900 disabled:opacity-50 cursor-pointer">
              {s.saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} className="text-[#d4af37]" />} {s.saving ? "جاري الحفظ..." : "حفظ الصورة المعدّلة"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
