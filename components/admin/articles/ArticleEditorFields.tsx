"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Calendar } from "lucide-react";
import type { Category } from "@/types/article";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";

interface Props {
  title: string; setTitle: (v: string) => void;
  catId: number; setCatId: (v: number) => void;
  cover: string; setCover: (v: string) => void;
  content: string; setContent: (v: string) => void;
  seoDesc: string; setSeoDesc: (v: string) => void;
  pubDate: string; setPubDate: (v: string) => void;
  categories: Category[];
}

export function ArticleEditorFields(p: Props) {
  const [showSeo, setShowSeo] = useState(false);

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-black text-slate-800 dark:text-slate-100">عنوان الخبر أو المقال</label>
        <input required placeholder="اكتب عنوان الخبر هنا..." value={p.title} onChange={(e) => p.setTitle(e.target.value)} className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-black text-slate-900 shadow-2xs outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-black text-slate-800 dark:text-slate-100">اختر تصنيف الخبر</label>
        <div className="flex flex-wrap gap-2">
          {p.categories.map((c) => <button key={c.id} type="button" onClick={() => p.setCatId(c.id)} className={`rounded-xl px-3.5 py-2 text-xs font-black transition cursor-pointer ${p.catId === c.id ? "bg-[#03231c] text-white shadow-sm ring-2 ring-[#d4af37]/60" : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"}`}>{c.name}</button>)}
        </div>
      </div>
      <div>
        <label className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-slate-100"><Calendar size={13} className="text-emerald-700" /> تاريخ النشر الظاهر للزوار</label>
        <input type="datetime-local" value={p.pubDate} onChange={(e) => p.setPubDate(e.target.value)} className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-800" />
      </div>
      <ImageDropzone label="صورة الغلاف (اسحبها هنا أو اضغط)" value={p.cover} onChange={p.setCover} hint="ترفع مباشرة لمكتبة الموقع" />
      <div>
        <label className="mb-1.5 block text-xs font-black text-slate-800 dark:text-slate-100">نص وتفاصيل الخبر</label>
        <textarea required rows={4} placeholder="اكتب تفاصيل الخبر بأسلوب واضح ومباشر..." value={p.content} onChange={(e) => p.setContent(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-800 shadow-2xs outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
      </div>
      <div>
        <button type="button" onClick={() => setShowSeo(!showSeo)} className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 hover:underline dark:text-emerald-400 cursor-pointer">{showSeo ? <ChevronUp size={14} /> : <ChevronDown size={14} />} تخصيص وصف محرك بحث جوجل (اختياري)</button>
        {showSeo && <input placeholder="ملخص مختصر يظهر تحت العنوان في نتائج جوجل..." value={p.seoDesc} onChange={(e) => p.setSeoDesc(e.target.value)} className="mt-2 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-800" />}
      </div>
    </div>
  );
}
