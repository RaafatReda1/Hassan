"use client";

import { useState } from "react";
import { Copy, Check, Trash2, Image as ImageIcon } from "lucide-react";
import type { MediaAsset } from "@/types/cms";
import { getMediaUrl } from "@/lib/data/media-actions";
import { SmartImage } from "@/components/ui/SmartImage";

interface Props {
  asset: MediaAsset;
  onDelete: (id: number, path: string) => void;
}

export function MediaCard({ asset, onDelete }: Props) {
  const [copied, setCopied] = useState(false);
  const url = getMediaUrl(asset.storage_path);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900/60 overflow-hidden flex flex-col justify-between">
      <div className="relative aspect-video w-full rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden flex items-center justify-center">
        {asset.file_type === "image" ? (
          <SmartImage src={url} alt={asset.alt_text || asset.file_name} className="h-full w-full" imgClassName="group-hover:scale-105 transition duration-300" />
        ) : (
          <ImageIcon className="text-slate-400" size={32} />
        )}
      </div>
      <div className="mt-3 space-y-1">
        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate" title={asset.file_name}>{asset.file_name}</h4>
        <p className="text-[10px] text-slate-400">
          {asset.file_size ? `${(asset.file_size / 1024).toFixed(1)} KB` : "غير محدد"}
        </p>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
        <button onClick={handleCopy} type="button" className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 cursor-pointer">
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? "تم النسخ" : "نسخ الرابط"}</span>
        </button>
        <button onClick={() => onDelete(asset.id, asset.storage_path)} type="button" className="text-slate-400 hover:text-rose-600 cursor-pointer p-1" title="حذف الملف"><Trash2 size={14} /></button>
      </div>
    </div>
  );
}
