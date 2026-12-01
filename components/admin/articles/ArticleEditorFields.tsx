"use client";

import type { Category } from "@/types/article";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";

interface Props {
  title: string; setTitle: (v: string) => void;
  catId: number; setCatId: (v: number) => void;
  cover: string; setCover: (v: string) => void;
  content: string; setContent: (v: string) => void;
  seoDesc: string; setSeoDesc: (v: string) => void;
  categories: Category[];
}

export function ArticleEditorFields(p: Props) {
  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-xs font-black text-slate-700 dark:text-slate-200">١. عنوان الخبر أو المقال</label>
        <input required placeholder="اكتب عنواناً واضحاً يجذب القارئ..." value={p.title} onChange={(e) => p.setTitle(e.target.value)} className="h-10 w-full rounded-xl border border-slate-300 px-3 text-xs font-bold dark:border-slate-700 dark:bg-slate-800" />
      </div>
      <div>
        <label className="mb-1 block text-xs font-black text-slate-700 dark:text-slate-200">٢. قسم أو تصنيف الخبر</label>
        <select value={p.catId} onChange={(e) => p.setCatId(Number(e.target.value))} className="h-10 w-full rounded-xl border border-slate-300 px-3 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
          {p.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <ImageDropzone label="٣. صورة الغلاف للخبر (اسحبها هنا)" value={p.cover} onChange={p.setCover} hint="ترفع تلقائياً لمكتبة الموقع" />
      <div>
        <label className="mb-1 block text-xs font-black text-slate-700 dark:text-slate-200">٤. تفاصيل الخبر أو المقال</label>
        <textarea required rows={4} placeholder="اكتب تفاصيل الخبر هنا..." value={p.content} onChange={(e) => p.setContent(e.target.value)} className="w-full rounded-xl border border-slate-300 p-3 text-xs leading-relaxed dark:border-slate-700 dark:bg-slate-800" />
      </div>
      <div>
        <label className="mb-1 block text-xs font-black text-slate-700 dark:text-slate-200">٥. ملخص قصير لمحرك بحث جوجل (اختياري)</label>
        <input placeholder="إذا تركته فارغاً سنأخذ أول سطرين من المقال تلقائياً" value={p.seoDesc} onChange={(e) => p.setSeoDesc(e.target.value)} className="h-9 w-full rounded-xl border border-slate-300 px-3 text-xs dark:border-slate-700 dark:bg-slate-800" />
      </div>
    </div>
  );
}
