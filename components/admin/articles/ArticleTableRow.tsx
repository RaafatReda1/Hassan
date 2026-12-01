"use client";

import { Eye, EyeOff, Edit3, Trash2 } from "lucide-react";
import type { Article } from "@/types/article";

interface Props {
  article: Article;
  onEdit: (art: Article) => void;
  onDelete: (id: number) => void;
  onTogglePublish: (id: number, current: boolean) => void;
}

export function ArticleTableRow({ article, onEdit, onDelete, onTogglePublish }: Props) {
  return (
    <tr className="border-b border-slate-100 hover:bg-slate-50/80 dark:border-slate-800/60 dark:hover:bg-slate-800/40">
      <td className="py-3 px-4 text-xs font-bold text-slate-800 dark:text-slate-100 max-w-xs truncate">
        {article.title}
      </td>
      <td className="py-3 px-4 text-xs text-slate-500">
        <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
          {article.category?.name || "عام"}
        </span>
      </td>
      <td className="py-3 px-4 text-xs">
        <button
          onClick={() => onTogglePublish(article.id, article.is_published)}
          type="button"
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-bold text-[11px] cursor-pointer"
        >
          {article.is_published ? (
            <span className="flex items-center gap-1 text-emerald-600"><Eye size={12} /> منشور</span>
          ) : (
            <span className="flex items-center gap-1 text-amber-600"><EyeOff size={12} /> مسودة</span>
          )}
        </button>
      </td>
      <td className="py-3 px-4 text-xs text-slate-400">
        {new Date(article.created_at).toLocaleDateString("ar-IQ")}
      </td>
      <td className="py-3 px-4 text-end">
        <div className="flex items-center justify-end gap-1.5">
          <button onClick={() => onEdit(article)} type="button" className="p-1.5 text-slate-600 hover:text-emerald-600 cursor-pointer" title="تعديل"><Edit3 size={15} /></button>
          <button onClick={() => onDelete(article.id)} type="button" className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer" title="حذف"><Trash2 size={15} /></button>
        </div>
      </td>
    </tr>
  );
}
