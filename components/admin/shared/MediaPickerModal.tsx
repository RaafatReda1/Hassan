"use client";

import { useEffect, useState } from "react";
import { X, Image as ImageIcon } from "lucide-react";
import { fetchMediaAssets } from "@/lib/data/media";
import { getMediaUrl } from "@/lib/data/media-actions";
import { SmartImage } from "@/components/ui/SmartImage";
import type { MediaAsset } from "@/types/cms";

interface Props { onSelect: (url: string) => void; onClose: () => void; }

export function MediaPickerModal({ onSelect, onClose }: Props) {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { fetchMediaAssets().then((d) => { setAssets(d); setLoading(false); }); }, []);

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white"><ImageIcon size={18} className="text-emerald-600" /><span>اختر صورة من مكتبة الموقع</span></div>
          <button onClick={onClose} type="button" className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"><X size={18} /></button>
        </div>
        {loading ? (
          <p className="py-10 text-center text-xs font-bold text-slate-500">جاري تحميل الصور...</p>
        ) : (
          <div className="grid max-h-80 grid-cols-2 gap-3 overflow-y-auto p-1 sm:grid-cols-3">
            {assets.map((asset) => {
              const url = getMediaUrl(asset.storage_path);
              return (
                <button key={asset.id} type="button" onClick={() => { onSelect(url); onClose(); }} className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 text-start transition hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-950/60 cursor-pointer">
                  <SmartImage src={url} alt={asset.alt_text || asset.file_name} className="aspect-video w-full" imgClassName="transition group-hover:scale-105" />
                  <p className="truncate px-2.5 py-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-200">{asset.file_name}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
