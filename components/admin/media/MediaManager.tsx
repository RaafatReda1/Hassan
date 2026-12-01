"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { MediaAsset } from "@/types/cms";
import { MediaCard } from "./MediaCard";
import { MediaUploader } from "./MediaUploader";
import { deleteMediaAsset } from "@/lib/data/media-actions";

export function MediaManager({ initialAssets }: { initialAssets: MediaAsset[] }) {
  const [assets, setAssets] = useState<MediaAsset[]>(initialAssets);
  const [search, setSearch] = useState("");

  const filtered = assets.filter((a) =>
    a.file_name.toLowerCase().includes(search.toLowerCase()) ||
    (a.alt_text && a.alt_text.toLowerCase().includes(search.toLowerCase()))
  );

  const handleUploaded = (newAsset: MediaAsset) => {
    setAssets((prev) => [newAsset, ...prev]);
  };

  const handleDelete = async (id: number, storagePath: string) => {
    if (!confirm("هل أنت متأكد من رغبتك في حذف هذا الملف من الوسائط؟")) return;
    await deleteMediaAsset(id, storagePath);
    setAssets((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute start-3 top-2.5 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث في أسماء الملفات..."
            className="w-full h-9 rounded-xl border ps-9 pe-3 text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
          />
        </div>
        <MediaUploader onUploaded={handleUploaded} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((asset) => (
          <MediaCard key={asset.id} asset={asset} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
