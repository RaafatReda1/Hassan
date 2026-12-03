"use client";

import { useState, useRef } from "react";
import { UploadCloud, Loader2 } from "lucide-react";
import { uploadMediaFile, type UploadFeedback } from "@/lib/data/media-actions";
import { UploadStatusBadge } from "@/components/admin/shared/UploadStatusBadge";
import type { MediaAsset } from "@/types/cms";

export function MediaUploader({ onUploaded }: { onUploaded: (asset: MediaAsset) => void }) {
  const [feedback, setFeedback] = useState<UploadFeedback>({ stage: "idle" });
  const [dragging, setDragging] = useState(false);
  const lastFileRef = useRef<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const uploading = ["compressing", "uploading", "slow", "saving"].includes(feedback.stage);

  const handleFiles = async (files: FileList | File[] | null) => {
    if (!files || files.length === 0) return;
    for (const file of Array.from(files)) {
      lastFileRef.current = file;
      const asset = await uploadMediaFile(file, setFeedback);
      if (asset) onUploaded(asset);
    }
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="space-y-2">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-5 py-4 text-center transition ${dragging ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" : "border-emerald-500/40 bg-emerald-50/40 hover:border-emerald-600 dark:bg-emerald-950/20"}`}
      >
        <input ref={inputRef} type="file" multiple accept="image/*" onChange={(e) => handleFiles(e.target.files)} className="hidden" />
        {uploading ? <Loader2 size={22} className="animate-spin text-emerald-700" /> : <UploadCloud size={24} className="text-emerald-700" />}
        <div className="text-start">
          <p className="text-xs font-black text-emerald-900 dark:text-emerald-200">{uploading ? feedback.detail : "اسحب الصور وأفلتها هنا لرفعها فوراً (تُضغط تلقائياً لتسريع الرفع)"}</p>
          <p className="text-[11px] text-emerald-800/70 dark:text-emerald-300/70">تحفظ مباشرة في Supabase Storage ويمكنك استخدامها في أي صفحة.</p>
        </div>
      </div>
      <UploadStatusBadge feedback={feedback} onRetry={() => lastFileRef.current && handleFiles([lastFileRef.current])} />
    </div>
  );
}
