"use client";

import { useState, useRef } from "react";
import { Upload, Loader2 } from "lucide-react";
import { uploadMediaFile } from "@/lib/data/media-actions";
import type { MediaAsset } from "@/types/cms";

interface Props {
  onUploaded: (asset: MediaAsset) => void;
}

export function MediaUploader({ onUploaded }: Props) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const asset = await uploadMediaFile(file);
    if (asset) onUploaded(asset);
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        id="media-file-input"
      />
      <label
        htmlFor="media-file-input"
        className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 cursor-pointer shadow-xs transition"
      >
        {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
        <span>{uploading ? "جاري الرفع..." : "رفع وسائط جديدة"}</span>
      </label>
    </div>
  );
}
