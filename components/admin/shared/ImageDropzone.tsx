"use client";

import { useState, useRef } from "react";
import { UploadCloud, FolderOpen, Trash2, Loader2, Wand2 } from "lucide-react";
import { uploadMediaFile, getMediaUrl, type UploadFeedback } from "@/lib/data/media-actions";
import { SmartImage } from "@/components/ui/SmartImage";
import { MediaPickerModal } from "./MediaPickerModal";
import { ImageStudioModal } from "./ImageStudioModal";
import { UploadStatusBadge } from "./UploadStatusBadge";

interface Props { label: string; value?: string; onChange: (url: string) => void; hint?: string; }

export function ImageDropzone({ label, value, onChange, hint }: Props) {
  const [dragging, setDragging] = useState(false);
  const [feedback, setFeedback] = useState<UploadFeedback>({ stage: "idle" });
  const [showPicker, setShowPicker] = useState(false);
  const [showStudio, setShowStudio] = useState(false);
  const lastFileRef = useRef<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const uploading = ["compressing", "uploading", "slow", "saving"].includes(feedback.stage);

  const handleFile = async (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    lastFileRef.current = file;
    const asset = await uploadMediaFile(file, setFeedback);
    if (asset) { onChange(getMediaUrl(asset.storage_path)); setTimeout(() => setFeedback({ stage: "idle" }), 4000); }
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="text-xs font-black text-slate-700 dark:text-slate-200">{label}</span>
        <div className="flex items-center gap-1.5">
          <button type="button" disabled={uploading} onClick={() => inputRef.current?.click()} className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-800 cursor-pointer"><UploadCloud size={13} /> رفع صورة جديدة</button>
          <button type="button" onClick={() => setShowPicker(true)} className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"><FolderOpen size={13} /> المكتبة</button>
        </div>
      </div>
      <div onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files?.[0]); }} onClick={() => !uploading && inputRef.current?.click()} className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-3.5 text-center transition cursor-pointer ${dragging ? "border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/30" : "border-slate-300 bg-slate-50/60 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900/50"}`}>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
        {uploading ? <div className="flex flex-col items-center gap-1.5 py-2 text-emerald-700"><Loader2 size={22} className="animate-spin" /><span className="text-xs font-bold">{feedback.detail || "جاري الرفع..."}</span></div> : value ? (
          <div className="relative w-full overflow-hidden rounded-xl"><SmartImage src={value} alt={label} className="h-36 w-full rounded-xl" /><div className="absolute top-2 end-2 z-20 flex gap-1.5"><button type="button" onClick={(e) => { e.stopPropagation(); setShowStudio(true); }} className="flex items-center gap-1 rounded-lg bg-[#03231c] px-2.5 py-1 text-[11px] font-bold text-white shadow hover:bg-emerald-900 cursor-pointer"><Wand2 size={12} className="text-[#d4af37]" /> تعديل وقص</button><button type="button" onClick={(e) => { e.stopPropagation(); onChange(""); }} className="flex items-center gap-1 rounded-lg bg-rose-600 px-2 py-1 text-[11px] font-bold text-white shadow cursor-pointer"><Trash2 size={12} /> حذف</button></div></div>
        ) : <div className="flex flex-col items-center gap-1 py-1 text-slate-500"><UploadCloud size={24} className="text-emerald-600" /><p className="text-xs font-bold text-slate-700 dark:text-slate-200">اسحب الصورة هنا أو اضغط للرفع</p>{hint && <p className="text-[10px] text-slate-400">{hint}</p>}</div>}
      </div>
      <UploadStatusBadge feedback={feedback} onRetry={() => handleFile(lastFileRef.current || undefined)} />
      {showPicker && <MediaPickerModal onSelect={onChange} onClose={() => setShowPicker(false)} />}
      {showStudio && value && <ImageStudioModal src={value} onApply={onChange} onClose={() => setShowStudio(false)} />}
    </div>
  );
}
