"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";
import type { Article, Category } from "@/types/article";
import { ArticleEditorFields } from "./ArticleEditorFields";
import { GoogleSeoPreview } from "./GoogleSeoPreview";
import { ArticleCardPreview } from "./ArticleCardPreview";

interface Props {
  article: Partial<Article> | null;
  categories: Category[];
  onClose: () => void;
  onSave: (art: Partial<Article>) => Promise<void>;
}

export function ArticleEditorModal({ article, categories, onClose, onSave }: Props) {
  const [title, setTitle] = useState(article?.title || "");
  const [content, setContent] = useState(article?.content || "");
  const [catId, setCatId] = useState(article?.cat_id || categories[0]?.id || 1);
  const [cover, setCover] = useState(article?.imgs_url?.cover || "");
  const [seoDesc, setSeoDesc] = useState(article?.seo_description || "");
  const [saving, setSaving] = useState(false);

  const autoSlug = article?.slug || title.trim().toLowerCase().replace(/\s+/g, "-").slice(0, 48);
  const catName = categories.find((c) => c.id === catId)?.name || "أخبار الإمارة";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const desc = seoDesc.trim() || content.slice(0, 155);
    await onSave({ ...article, title, slug: autoSlug || `post-${Date.now()}`, content, cat_id: Number(catId), imgs_url: { cover, gallery: article?.imgs_url?.gallery || [] }, seo_title: title, seo_description: desc, is_published: true, status: "published" });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-5">
      <form onSubmit={handleSubmit} className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
          <h3 className="text-base font-black text-slate-900 dark:text-white">{article?.id ? "تعديل المقال مع معاينة جوجل" : "كتابة خبر أو مقال جديد"}</h3>
          <button onClick={onClose} type="button" className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"><X size={20} /></button>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <ArticleEditorFields title={title} setTitle={setTitle} catId={catId} setCatId={setCatId} cover={cover} setCover={setCover} content={content} setContent={setContent} seoDesc={seoDesc} setSeoDesc={setSeoDesc} categories={categories} />
          <div className="space-y-4"><GoogleSeoPreview title={title} description={seoDesc || content} slug={autoSlug} /><ArticleCardPreview title={title} content={content} cover={cover} categoryName={catName} /></div>
        </div>
        <div className="flex justify-end gap-2 border-t pt-3 dark:border-slate-800"><button onClick={onClose} type="button" className="rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer">إلغاء</button><button disabled={saving} type="submit" className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-6 py-2.5 text-xs font-black text-white shadow hover:bg-emerald-800 cursor-pointer"><Check size={15} /> {saving ? "جاري النشر..." : "نشر المقال الآن"}</button></div>
      </form>
    </div>
  );
}
