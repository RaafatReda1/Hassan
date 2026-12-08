"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { MediaAsset } from "@/types/cms";
import { MediaCard } from "./MediaCard";
import { MediaUploader } from "./MediaUploader";
import { MediaStorageBar } from "./MediaStorageBar";
import { deleteMediaAsset } from "@/lib/data/media-actions";
import { confirmDialog } from "@/lib/utils/app-dialog";

export function MediaManager({ initialAssets }: { initialAssets: MediaAsset[] }) {
  const [assets, setAssets] = useState<MediaAsset[]>(initialAssets);
  const [search, setSearch] = useState("");

  const filtered = assets.filter((a) =>
    a.file_name.toLowerCase().includes(search.toLowerCase()) ||
    (a.alt_text && a.alt_text.toLowerCase().includes(search.toLowerCase()))
  );

  const handleUploaded = (newAsset: MediaAsset) => setAssets((prev) => [newAsset, ...prev]);

  const handleDelete = async (id: number, storagePath: string) => {
    if (!(await confirmDialog({ title: "حذف ملف من الوسائط", message: "هل أنت متأكد من رغبتك في حذف هذا الملف نهائياً من مكتبة الوسائط؟", confirmText: "نعم، حذف الملف", tone: "danger" }))) return;
    await deleteMediaAsset(id, storagePath);
    setAssets((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-6">
      <MediaStorageBar assets={assets} />
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute start-3 top-2.5 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث في أسماء الملفات..." className="h-9 w-full rounded-xl border border-slate-200 bg-white pe-3 ps-9 text-xs dark:border-slate-800 dark:bg-slate-900" />
        </div>
        <MediaUploader onUploaded={handleUploaded} />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((asset) => <MediaCard key={asset.id} asset={asset} onDelete={handleDelete} />)}
      </div>
    </div>
  );
}
