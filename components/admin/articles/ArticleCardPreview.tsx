"use client";

import { Eye, Image as ImageIcon, Calendar, ArrowLeft } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";

interface Props {
  title: string;
  content: string;
  cover: string;
  categoryName: string;
  publishDate?: string;
}

export function ArticleCardPreview({ title, content, cover, categoryName, publishDate }: Props) {
  const formattedDate = publishDate && !Number.isNaN(new Date(publishDate).getTime())
    ? new Date(publishDate).toLocaleDateString("ar-IQ", { year: "numeric", month: "long", day: "numeric" })
    : "اليوم";

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-800 dark:text-white"><Eye size={14} className="text-emerald-700" /> شكل بطاقة الخبر للزوار في الموقع</span>
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#fafbfc] shadow-2xs dark:border-slate-800 dark:bg-slate-950">
        {cover ? (
          <SmartImage src={cover} alt={title} className="h-44 w-full" />
        ) : (
          <div className="flex h-32 flex-col items-center justify-center gap-1 bg-gradient-to-br from-[#03231c]/10 to-emerald-50 text-emerald-800/50 dark:from-slate-800 dark:to-slate-900"><ImageIcon size={28} /><span className="text-[10px] font-bold">اسحب صورة غلاف لتظهر هنا</span></div>
        )}
        <div className="space-y-2 p-4">
          <div className="flex items-center justify-between text-[10px]">
            <span className="rounded-full bg-[#03231c] px-2.5 py-0.5 font-bold text-[#f4e4b2]">{categoryName}</span>
            <span className="inline-flex items-center gap-1 text-slate-400"><Calendar size={11} /> {formattedDate}</span>
          </div>
          <h4 className="line-clamp-1 text-sm font-black text-slate-900 dark:text-white">{title || "عنوان الخبر سيظهر هنا"}</h4>
          <p className="line-clamp-2 text-[11px] leading-relaxed text-slate-500">{content || "بداية تفاصيل الخبر ستظهر للزوار بهذا الشكل الأنيق..."}</p>
          <span className="inline-flex items-center gap-1 pt-1 text-[11px] font-black text-emerald-800 dark:text-emerald-400">قراءة التفاصيل <ArrowLeft size={12} /></span>
        </div>
      </div>
    </div>
  );
}
