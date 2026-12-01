"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import type { Article, Category } from "@/types/article";
import { ArticlesTable } from "./ArticlesTable";
import { ArticleEditorModal } from "./ArticleEditorModal";
import { saveAdminArticle, deleteAdminArticle, toggleArticlePublish } from "@/lib/data/articles-mutations";

export function ArticlesManager({ initialArticles, categories }: { initialArticles: Article[]; categories: Category[] }) {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [search, setSearch] = useState("");
  const [modalItem, setModalItem] = useState<Partial<Article> | null | undefined>(undefined);

  const filtered = articles.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));

  const handleSave = async (art: Partial<Article>) => {
    await saveAdminArticle(art);
    if (art.id) {
      setArticles((prev) => prev.map((a) => (a.id === art.id ? { ...a, ...art } as Article : a)));
    } else {
      const newArt = { ...art, id: Date.now(), created_at: new Date().toISOString() } as Article;
      setArticles((prev) => [newArt, ...prev]);
    }
    setModalItem(undefined);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("هل أنت متأكد من رغبتك في حذف هذا المقال؟")) return;
    await deleteAdminArticle(id);
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  const handleToggle = async (id: number, current: boolean) => {
    await toggleArticlePublish(id, !current);
    setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, is_published: !current } : a)));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute start-3 top-2.5 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث في المقالات..." className="w-full h-9 rounded-xl border ps-9 pe-3 text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800" />
        </div>
        <button onClick={() => setModalItem({})} type="button" className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 cursor-pointer self-stretch sm:self-auto justify-center"><Plus size={16} /> إضافة مقال جديد</button>
      </div>
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/60">
        <ArticlesTable articles={filtered} onEdit={(a) => setModalItem(a)} onDelete={handleDelete} onTogglePublish={handleToggle} />
      </div>
      {modalItem !== undefined && <ArticleEditorModal article={modalItem} categories={categories} onClose={() => setModalItem(undefined)} onSave={handleSave} />}
    </div>
  );
}
