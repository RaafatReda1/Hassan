"use client";

import { Eye, EyeOff, Edit3, Trash2, Calendar, ExternalLink, History } from "lucide-react";
import type { Article } from "@/types/article";
import { SmartImage } from "@/components/ui/SmartImage";

interface Props {
  article: Article;
  onEdit: (art: Article) => void;
  onDelete: (id: number) => void;
  onTogglePublish: (id: number, current: boolean) => void;
}

export function ArticleAdminCard({ article, onEdit, onDelete, onTogglePublish }: Props) {
  const displayDate = article.previewed_publish_date || article.created_at;
  const meta = article.edit_metadata;

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70">
      <div className="relative">
        <SmartImage src={article.imgs_url?.cover || "/HeroImg.png"} alt={article.title} className="h-44 w-full" imgClassName="transition duration-300 group-hover:scale-105" />
        <span className="absolute top-3 start-3 z-20 rounded-full bg-[#03231c]/90 px-3 py-1 text-[10px] font-bold text-[#f4e4b2] backdrop-blur-xs">{article.category?.name || "بيانات رسمية"}</span>
        <button type="button" onClick={() => onTogglePublish(article.id, article.is_published)} className={`absolute top-3 end-3 z-20 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black shadow cursor-pointer ${article.is_published ? "bg-emerald-600 text-white" : "bg-amber-500 text-white"}`}>{article.is_published ? <><Eye size={11} /> منشور</> : <><EyeOff size={11} /> مسودة</>}</button>
      </div>
      <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1"><Calendar size={12} /> {new Date(displayDate).toLocaleDateString("ar-IQ")}</span>
            {meta && <span title={`آخر تعديل: ${new Date(meta.last_edited_at).toLocaleString("ar-IQ")} (${meta.changed_fields.join("، ")})`} className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"><History size={10} /> عُدّل {meta.edit_count}×</span>}
          </div>
          <h3 className="line-clamp-2 text-sm font-black text-slate-900 dark:text-white">{article.title}</h3>
          <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">{article.content}</p>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <button type="button" onClick={() => onEdit(article)} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#03231c] px-3 py-2 text-xs font-black text-white hover:bg-emerald-900 cursor-pointer"><Edit3 size={13} className="text-[#d4af37]" /> تعديل ومعاينة</button>
          <a href={`/articles/${article.slug}`} target="_blank" rel="noreferrer" title="فتح في الموقع" className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-300"><ExternalLink size={14} /></a>
          <button type="button" onClick={() => onDelete(article.id)} title="حذف المقال" className="rounded-xl border border-rose-200 bg-rose-50/70 p-2 text-rose-600 hover:bg-rose-100 cursor-pointer"><Trash2 size={14} /></button>
        </div>
      </div>
    </div>
  );
}
