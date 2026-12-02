"use client";

import { X, Check, Wand2, RotateCcw, Loader2 } from "lucide-react";
import { ImageStudioControls } from "./ImageStudioControls";
import { UploadStatusBadge } from "./UploadStatusBadge";
import { useImageStudio } from "./useImageStudio";

interface Props { src: string; onApply: (newUrl: string) => void; onClose: () => void; }

const CHECKER_BG = "bg-[linear-gradient(45deg,#e2e8f0_25%,transparent_25%,transparent_75%,#e2e8f0_75%),linear-gradient(45deg,#e2e8f0_25%,transparent_25%,transparent_75%,#e2e8f0_75%)] bg-[length:20px_20px] bg-[position:0_0,10px_10px]";

export function ImageStudioModal({ src, onApply, onClose }: Props) {
  const s = useImageStudio(src, onApply, onClose);

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-5">
      <div onClick={(e) => e.stopPropagation()} className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between bg-[#03231c] px-5 py-3.5 text-white">
          <span className="inline-flex items-center gap-2 text-sm font-black"><Wand2 size={17} className="text-[#d4af37]" /> استوديو تعديل الصورة (AI عزل الخلفية • الأبعاد • الفلاتر)</span>
          <button type="button" onClick={onClose} className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"><X size={17} /></button>
        </div>
        <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-5 lg:grid-cols-[1fr_330px]">
          <div className={`flex min-h-[280px] items-center justify-center rounded-2xl border border-slate-200 p-4 dark:border-slate-800 ${CHECKER_BG}`}>
            <canvas ref={s.canvasRef} className="max-h-[380px] max-w-full rounded-xl" />
          </div>
          <div className="space-y-4">
            <ImageStudioControls st={s.st} onChange={s.setSt} aiBusy={s.aiBusy} aiProg={s.aiProg} aiErr={s.aiErr} hasCutout={s.hasCutout} onRunAi={s.handleRunAi} onUndoCutout={s.undoCutout} />
            <UploadStatusBadge feedback={s.feedback} onRetry={s.handleSave} />
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 dark:border-slate-800">
          <button type="button" onClick={s.resetAll} className="inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-bold hover:bg-slate-50 cursor-pointer"><RotateCcw size={13} /> إعادة للأصل</button>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer">إلغاء</button>
            <button disabled={s.saving || s.aiBusy || !s.loaded} type="button" onClick={s.handleSave} className="inline-flex items-center gap-1.5 rounded-xl bg-[#03231c] px-5 py-2 text-xs font-black text-white shadow hover:bg-emerald-900 disabled:opacity-50 cursor-pointer">
              {s.saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} className="text-[#d4af37]" />} {s.saving ? "جاري الحفظ..." : "حفظ الصورة المعدّلة"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
