"use client";

import { useState, useRef } from "react";
import { UploadCloud, FolderOpen, Loader2 } from "lucide-react";
import { uploadMediaFile, getMediaUrl, type UploadFeedback } from "@/lib/data/media-actions";
import { ImageDropzonePreview } from "./ImageDropzonePreview";
import { MediaPickerModal } from "./MediaPickerModal";
import { ImageStudioModal } from "./ImageStudioModal";
import { UploadStatusBadge } from "./UploadStatusBadge";

interface Props { label: string; value?: string; onChange: (url: string) => void; hint?: string; }

export function ImageDropzone({ label, value, onChange, hint }: Props) {
  const [dragging, setDragging] = useState(false), [feedback, setFeedback] = useState<UploadFeedback>({ stage: "idle" });
  const [showPicker, setShowPicker] = useState(false), [showStudio, setShowStudio] = useState(false);
  const lastFileRef = useRef<File | null>(null), inputRef = useRef<HTMLInputElement>(null);
  const uploading = ["compressing", "uploading", "slow", "saving"].includes(feedback.stage);

  const handleFile = async (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    lastFileRef.current = file;
    const asset = await uploadMediaFile(file, setFeedback);
    if (asset) { onChange(getMediaUrl(asset.storage_path)); setTimeout(() => setFeedback({ stage: "idle" }), 4000); }
    if (inputRef.current) inputRef.current.value = "";
  };

  const boxCls = dragging ? "border-2 border-dashed border-emerald-600 bg-emerald-50/70 p-3 dark:bg-emerald-950/30" : value ? "border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60" : "cursor-pointer border-2 border-dashed border-slate-300 bg-slate-50/60 p-3.5 text-center hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900/50";

  return (
    <div className="space-y-2">
      <span className="block text-xs font-black text-slate-700 dark:text-slate-200">{label}</span>
      <div onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files?.[0]); }} onClick={() => !uploading && !value && inputRef.current?.click()} className={`relative flex flex-col items-center justify-center rounded-2xl transition ${boxCls}`}>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
        {uploading ? <div className="flex flex-col items-center gap-1.5 py-2 text-emerald-700 dark:text-emerald-400"><Loader2 size={22} className="animate-spin" /><span className="text-xs font-bold">{feedback.detail || "جاري الرفع..."}</span></div> : value ? (
          <ImageDropzonePreview value={value} label={label} onUpload={() => inputRef.current?.click()} onPick={() => setShowPicker(true)} onStudio={() => setShowStudio(true)} onRemove={() => onChange("")} />
        ) : (
          <div className="flex flex-col items-center gap-1.5 py-1.5 text-slate-500">
            <UploadCloud size={22} className="text-emerald-600 dark:text-emerald-400" />
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">اسحب الصورة هنا أو اضغط للرفع</p>
            {hint && <p className="text-[10px] text-slate-400">{hint}</p>}
            <div className="flex flex-wrap justify-center gap-1.5"><button type="button" onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }} className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-800 dark:bg-emerald-600 cursor-pointer"><UploadCloud size={12} /> رفع صورة</button><button type="button" onClick={(e) => { e.stopPropagation(); setShowPicker(true); }} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"><FolderOpen size={12} /> اختيار من المكتبة</button></div>
          </div>
        )}
      </div>
      <UploadStatusBadge feedback={feedback} onRetry={() => handleFile(lastFileRef.current || undefined)} />
      {showPicker && <MediaPickerModal onSelect={onChange} onClose={() => setShowPicker(false)} />}
      {showStudio && value && <ImageStudioModal src={value} onApply={onChange} onClose={() => setShowStudio(false)} />}
    </div>
  );
}
