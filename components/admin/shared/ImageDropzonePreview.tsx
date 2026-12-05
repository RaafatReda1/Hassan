"use client";

import { UploadCloud, FolderOpen, Trash2, Wand2 } from "lucide-react";

interface Props {
  value: string;
  label: string;
  onUpload: () => void;
  onPick: () => void;
  onStudio: () => void;
  onRemove: () => void;
}

const OUTLINE_BTN =
  "inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500 cursor-pointer";

function getFileName(url: string) {
  try { return decodeURIComponent(url.split("?")[0].split("/").pop() || "") || "صورة مرفوعة"; }
  catch { return "صورة مرفوعة"; }
}

export function ImageDropzonePreview({ value, label, onUpload, onPick, onStudio, onRemove }: Props) {
  return (
    <div className="flex w-full flex-col items-center gap-3.5 text-start sm:flex-row">
      <div className="relative flex h-24 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-[radial-gradient(circle_at_50%_35%,#f8fafc_0%,#e2e8f0_100%)] p-1.5 shadow-2xs dark:border-slate-700/80 dark:bg-[radial-gradient(circle_at_50%_35%,#162238_0%,#0b1220_100%)] sm:w-32">
        <img src={value} alt={label} className="max-h-full max-w-full rounded-lg object-contain drop-shadow-xs" />
      </div>
      <div className="min-w-0 flex-1 space-y-2 text-center sm:text-start">
        <div>
          <p className="truncate text-xs font-black text-slate-800 dark:text-slate-100" title={getFileName(value)}>{getFileName(value)}</p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">اسحب صورة جديدة هنا للاستبدال الفوري</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
          <button type="button" onClick={(e) => { e.stopPropagation(); onStudio(); }} className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-[11px] font-black text-white shadow-2xs transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 cursor-pointer"><Wand2 size={12} className="text-[#d4af37]" /> تعديل وقص</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); onUpload(); }} className={OUTLINE_BTN}><UploadCloud size={12} /> تبديل</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); onPick(); }} className={OUTLINE_BTN}><FolderOpen size={12} /> المكتبة</button>
          <button type="button" onClick={(e) => { e.stopPropagation(); onRemove(); }} className="inline-flex items-center gap-1 rounded-lg border border-rose-200/80 bg-rose-50/70 px-2.5 py-1.5 text-[11px] font-bold text-rose-600 transition hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-400 dark:hover:bg-rose-950/60 cursor-pointer"><Trash2 size={12} /> حذف</button>
        </div>
      </div>
    </div>
  );
}
