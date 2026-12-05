"use client";

import { HardDrive } from "lucide-react";
import type { MediaAsset } from "@/types/cms";

const QUOTA = 1024 * 1024 * 1024;

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < QUOTA) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / QUOTA).toFixed(2)} GB`;
}

export function MediaStorageBar({ assets }: { assets: MediaAsset[] }) {
  const used = assets.reduce((sum, a) => sum + Math.max(0, Number(a.file_size) || 0), 0);
  const free = Math.max(0, QUOTA - used);
  const pct = Math.min(100, (used / QUOTA) * 100);
  const barColor = pct >= 90 ? "bg-rose-600" : pct >= 70 ? "bg-amber-500" : "bg-emerald-600";

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-black text-slate-900 dark:text-white">
          <HardDrive size={16} className="text-emerald-700 dark:text-[#d4af37]" />
          <span>مساحة تخزين Supabase Storage</span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{assets.length} ملف</span>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-black text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
          {pct > 0 && pct < 0.1 ? "أقل من 0.1%" : `${pct.toFixed(1)}%`}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div style={{ width: `${used > 0 ? Math.max(1.2, pct) : 0}%` }} className={`h-full rounded-full transition-all duration-300 ${barColor}`} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-950/60"><span className="block text-[10px] font-bold text-slate-500">المساحة المستخدمة</span><strong dir="ltr" className="text-xs font-black text-slate-900 dark:text-white">{formatBytes(used)}</strong></div>
        <div className="rounded-xl bg-emerald-50/70 px-3 py-2 dark:bg-emerald-950/40"><span className="block text-[10px] font-bold text-emerald-800 dark:text-emerald-400">المساحة المتبقية</span><strong dir="ltr" className="text-xs font-black text-emerald-900 dark:text-emerald-300">{formatBytes(free)}</strong></div>
        <div className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-950/60"><span className="block text-[10px] font-bold text-slate-500">السعة الإجمالية</span><strong dir="ltr" className="text-xs font-black text-slate-900 dark:text-white">1 GB (1024 MB)</strong></div>
      </div>
    </div>
  );
}
