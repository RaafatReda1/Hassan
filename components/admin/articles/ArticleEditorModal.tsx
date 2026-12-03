"use client";

import { useState } from "react";
import { X, Check, FileText, Eye, EyeOff } from "lucide-react";
import type { Article, Category } from "@/types/article";
import { toDateTimeLocal } from "@/lib/utils/article-edit-meta";
import { ArticleEditorFields } from "./ArticleEditorFields";
import { GoogleSeoPreview } from "./GoogleSeoPreview";
import { ArticleCardPreview } from "./ArticleCardPreview";
import { ArticleEditHistoryBadge } from "./ArticleEditHistoryBadge";

interface Props { article: Partial<Article> | null; categories: Category[]; onClose: () => void; onSave: (art: Partial<Article>) => Promise<void>; }

export function ArticleEditorModal({ article, categories, onClose, onSave }: Props) {
  const [title, setTitle] = useState(article?.title || "");
  const [content, setContent] = useState(article?.content || "");
  const [catId, setCatId] = useState(article?.cat_id || categories[0]?.id || 1);
  const [cover, setCover] = useState(article?.imgs_url?.cover || "");
  const [seoDesc, setSeoDesc] = useState(article?.seo_description || "");
  const [pubDate, setPubDate] = useState(toDateTimeLocal(article?.previewed_publish_date || article?.created_at));
  const [published, setPublished] = useState(article?.is_published ?? true);
  const [saving, setSaving] = useState(false);

  const autoSlug = article?.slug || (article?.id ? String(article.id) : title.trim().toLowerCase().replace(/\s+/g, "-").slice(0, 48));
  const catName = categories.find((c) => c.id === catId)?.name || categories[0]?.name || "بيانات رسمية";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const desc = seoDesc.trim() || content.slice(0, 155);
    const isoPub = pubDate ? new Date(pubDate).toISOString() : new Date().toISOString();
    await onSave({ ...article, title, slug: autoSlug, content, cat_id: Number(catId), imgs_url: { cover, gallery: article?.imgs_url?.gallery || [] }, seo_title: title, seo_description: desc, previewed_publish_date: isoPub, is_published: published, status: published ? "published" : "draft" });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-3 sm:p-5">
      <form onSubmit={handleSubmit} className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center justify-between bg-[#03231c] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#d4af37]"><FileText size={18} /></span><div><h3 className="text-sm font-black">{article?.id ? "تعديل الخبر أو المقال" : "نشر خبر أو مقال جديد"}</h3><p className="text-[11px] text-emerald-200/80">تحكم بتاريخ النشر وشاهد سجل التعديلات ومعاينة جوجل فوراً</p></div></div>
          <button onClick={onClose} type="button" className="rounded-xl bg-white/10 p-2 text-white/80 hover:bg-white/20 cursor-pointer"><X size={18} /></button>
        </div>
        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto bg-slate-50/70 p-5 lg:grid-cols-2 dark:bg-slate-950">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"><ArticleEditorFields title={title} setTitle={setTitle} catId={catId} setCatId={setCatId} cover={cover} setCover={setCover} content={content} setContent={setContent} seoDesc={seoDesc} setSeoDesc={setSeoDesc} pubDate={pubDate} setPubDate={setPubDate} categories={categories} /></div>
          <div className="space-y-4"><ArticleEditHistoryBadge metadata={article?.edit_metadata} /><ArticleCardPreview title={title} content={content} cover={cover} categoryName={catName} publishDate={pubDate} /><GoogleSeoPreview title={title} description={seoDesc || content} slug={autoSlug} /></div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-6 py-3.5 dark:border-slate-800 dark:bg-slate-900">
          <button type="button" onClick={() => setPublished(!published)} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-black transition cursor-pointer ${published ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-500/40" : "bg-amber-50 text-amber-800 ring-1 ring-amber-500/40"}`}>{published ? <Eye size={15} /> : <EyeOff size={15} />} {published ? "سيُنشر مباشرة للزوار" : "محفوظ كمسودة مخفية"}</button>
          <div className="flex items-center gap-2"><button onClick={onClose} type="button" className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer">إلغاء</button><button disabled={saving} type="submit" className="flex items-center gap-2 rounded-xl bg-[#03231c] px-6 py-2.5 text-xs font-black text-white shadow-md hover:bg-emerald-900 cursor-pointer"><Check size={15} className="text-[#d4af37]" /> {saving ? "جاري الحفظ..." : published ? "نشر الخبر الآن" : "حفظ كمسودة"}</button></div>
        </div>
      </form>
    </div>
  );
}
