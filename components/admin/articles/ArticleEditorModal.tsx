"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";
import type { Article, Category } from "@/types/article";

interface Props {
  article: Partial<Article> | null;
  categories: Category[];
  onClose: () => void;
  onSave: (art: Partial<Article>) => Promise<void>;
}

export function ArticleEditorModal({ article, categories, onClose, onSave }: Props) {
  const [title, setTitle] = useState(article?.title || "");
  const [slug, setSlug] = useState(article?.slug || "");
  const [content, setContent] = useState(article?.content || "");
  const [catId, setCatId] = useState(article?.cat_id || categories[0]?.id || 1);
  const [cover, setCover] = useState(article?.imgs_url?.cover || "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const s = slug || title.trim().toLowerCase().replace(/\s+/g, "-");
    const imgs_url = { cover, gallery: article?.imgs_url?.gallery || [] };
    await onSave({ ...article, title, slug: s, content, cat_id: Number(catId), imgs_url, is_published: true, status: "published" });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between border-b pb-2 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">{article?.id ? "تعديل المقال" : "إضافة مقال جديد"}</h3>
          <button onClick={onClose} type="button" className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <input required placeholder="عنوان المقال" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full h-8 rounded-lg border px-3 text-xs dark:bg-slate-800 dark:border-slate-700" />
          <input placeholder="الرابط (Slug)" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full h-8 rounded-lg border px-3 text-xs dark:bg-slate-800 dark:border-slate-700" />
          <select value={catId} onChange={(e) => setCatId(Number(e.target.value))} className="w-full h-8 rounded-lg border px-3 text-xs dark:bg-slate-800 dark:border-slate-700">
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input placeholder="رابط صورة الغلاف" value={cover} onChange={(e) => setCover(e.target.value)} className="w-full h-8 rounded-lg border px-3 text-xs dark:bg-slate-800 dark:border-slate-700" />
          <textarea required rows={4} placeholder="المحتوى..." value={content} onChange={(e) => setContent(e.target.value)} className="w-full rounded-lg border p-2.5 text-xs dark:bg-slate-800 dark:border-slate-700" />
          <div className="flex justify-end gap-2 pt-1">
            <button onClick={onClose} type="button" className="px-3 py-1.5 text-xs font-bold border rounded-lg">إلغاء</button>
            <button disabled={saving} type="submit" className="px-4 py-1.5 text-xs font-bold bg-emerald-700 text-white rounded-lg flex items-center gap-1.5"><Check size={14} />{saving ? "جاري الحفظ..." : "حفظ المقال"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
