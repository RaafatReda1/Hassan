"use client";

import { Search, CheckCircle2, AlertCircle } from "lucide-react";

interface Props {
  title: string;
  description: string;
  slug: string;
}

export function GoogleSeoPreview({ title, description, slug }: Props) {
  const displayTitle = title.trim() || "عنوان المقال سيظهر هنا في نتائج جوجل";
  const displayDesc = description.trim() || "اكتب نص المقال أو وصفاً مختصراً ليظهر للناس عندما يبحثون عنك في جوجل.";
  const titleOk = displayTitle.length >= 10 && displayTitle.length <= 65;

  return (
    <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-700 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-white"><Search size={14} className="text-blue-600" /> هكذا سيظهر المقال في بحث جوجل (SEO)</span>
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${titleOk ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
          {titleOk ? <CheckCircle2 size={11} /> : <AlertCircle size={11} />}
          {titleOk ? "ممتاز لجوجل" : "اجعل العنوان أوضح"}
        </span>
      </div>
      <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/70 space-y-1">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-800 text-[10px] font-black text-white">ح</span>
          <div className="leading-tight">
            <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200">حسن الفرحات الجنيدي — الموقع الرسمي</p>
            <p dir="ltr" className="truncate text-[10px] text-slate-500">https://hassan-elgnedy.com › articles › {slug || "new-article"}</p>
          </div>
        </div>
        <h4 className="line-clamp-1 pt-1 text-base font-bold text-[#1a0dab] dark:text-blue-400">{displayTitle}</h4>
        <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{displayDesc.slice(0, 155)}</p>
      </div>
    </div>
  );
}
