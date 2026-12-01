"use client";

import type { Article } from "@/types/article";
import { ArticleTableRow } from "./ArticleTableRow";

interface Props {
  articles: Article[];
  onEdit: (art: Article) => void;
  onDelete: (id: number) => void;
  onTogglePublish: (id: number, current: boolean) => void;
}

export function ArticlesTable({ articles, onEdit, onDelete, onTogglePublish }: Props) {
  if (articles.length === 0) {
    return (
      <div className="py-12 text-center text-xs text-slate-500">
        لا توجد مقالات مضافة بعد. اضغط &quot;إضافة مقال جديد&quot; للبدء.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-start">
        <thead>
          <tr className="border-b border-slate-200/80 text-[11px] font-bold text-slate-500 dark:border-slate-800">
            <th className="py-3 px-4 text-start">عنوان المقال</th>
            <th className="py-3 px-4 text-start">التصنيف</th>
            <th className="py-3 px-4 text-start">الحالة</th>
            <th className="py-3 px-4 text-start">تاريخ النشر</th>
            <th className="py-3 px-4 text-end">إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((art) => (
            <ArticleTableRow
              key={art.id}
              article={art}
              onEdit={onEdit}
              onDelete={onDelete}
              onTogglePublish={onTogglePublish}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
