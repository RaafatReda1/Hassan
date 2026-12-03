"use client";

import { Search, CheckCircle2, Sparkles } from "lucide-react";

interface Props {
  title: string;
  description: string;
  slug: string;
}

export function GoogleSeoPreview({ title, description, slug }: Props) {
  const displayTitle = title.trim() || "عنوان الخبر سيظهر هنا في نتائج جوجل";
  const displayDesc = description.trim() || "بمجرد كتابة الخبر سيعرض جوجل هنا ملخصاً واضحاً يجذب القراء.";
  const titleOk = displayTitle.length >= 10 && displayTitle.length <= 65;

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-white"><Search size={14} className="text-emerald-700" /> كيف يظهر الخبر في بحث جوجل</span>
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-black ${titleOk ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300"}`}>
          {titleOk ? <CheckCircle2 size={11} /> : <Sparkles size={11} />}
          {titleOk ? "جاهز وممتاز لجوجل" : "اجعل العنوان أوضح"}
        </span>
      </div>
      <div className="space-y-1.5 rounded-2xl border border-slate-100 bg-[#fbfcfd] p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#03231c] text-[11px] font-black text-[#d4af37]">ح</span>
          <div className="min-w-0 leading-tight">
            <p className="text-[11px] font-bold text-slate-900 dark:text-slate-100">حسن الفرحات الجنيدي — الموقع الرسمي</p>
            <p dir="ltr" className="truncate text-[10px] text-slate-400">hassan-aljunaidy.vercel.app › articles › {slug || "news"}</p>
          </div>
        </div>
        <h4 className="line-clamp-1 pt-0.5 text-[15px] font-bold text-[#1a0dab] dark:text-blue-400">{displayTitle}</h4>
        <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{displayDesc.slice(0, 155)}</p>
      </div>
    </div>
  );
}
