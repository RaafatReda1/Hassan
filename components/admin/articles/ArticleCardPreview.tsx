"use client";

import { Eye, Image as ImageIcon } from "lucide-react";

interface Props {
  title: string;
  content: string;
  cover: string;
  categoryName: string;
}

export function ArticleCardPreview({ title, content, cover, categoryName }: Props) {
  return (
    <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
      <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-white"><Eye size={14} className="text-emerald-600" /> معاينة شكل الخبر داخل الموقع</span>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-950">
        {cover ? (
          <img src={cover} alt={title} className="h-32 w-full object-cover" />
        ) : (
          <div className="flex h-28 items-center justify-center bg-slate-100 text-slate-400 dark:bg-slate-800"><ImageIcon size={28} /></div>
        )}
        <div className="space-y-1.5 p-3.5">
          <span className="inline-block rounded-lg bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">{categoryName || "أخبار الإمارة"}</span>
          <h4 className="line-clamp-1 text-sm font-black text-slate-900 dark:text-white">{title || "عنوان المقال سيظهر هنا"}</h4>
          <p className="line-clamp-2 text-[11px] leading-relaxed text-slate-500">{content || "بداية نص الخبر أو المقال ستظهر للزائر بهذا الشكل الأنيق..."}</p>
        </div>
      </div>
    </div>
  );
}
