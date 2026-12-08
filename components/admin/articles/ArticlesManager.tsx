"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import type { Article, Category } from "@/types/article";
import { ArticleAdminCard } from "./ArticleAdminCard";
import { ArticleEditorModal } from "./ArticleEditorModal";
import { saveAdminArticle, deleteAdminArticle, toggleArticlePublish } from "@/lib/data/articles-mutations";
import { confirmDialog } from "@/lib/utils/app-dialog";

export function ArticlesManager({ initialArticles, categories }: { initialArticles: Article[]; categories: Category[] }) {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [search, setSearch] = useState(""), [err, setErr] = useState("");
  const [modalItem, setModalItem] = useState<Partial<Article> | null | undefined>(undefined);
  const filtered = articles.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));
  const handleSave = async (art: Partial<Article>) => {
    setErr("");
    const res = await saveAdminArticle(art);
    if (!res.ok || !res.saved) { setErr(res.error || "تعذر حفظ المقال"); return; }
    if (art.id && articles.some((a) => a.id === res.saved!.id)) setArticles((p) => p.map((a) => (a.id === res.saved!.id ? res.saved! : a)));
    else setArticles((p) => [res.saved!, ...p]);
    setModalItem(undefined);
  };
  const handleDelete = async (id: number) => {
    if (!(await confirmDialog({ title: "حذف الخبر أو المقال", message: "هل أنت متأكد من رغبتك في حذف هذا المقال نهائياً؟ لا يمكن التراجع بعد الحذف.", confirmText: "نعم، حذف المقال", tone: "danger" }))) return;
    await deleteAdminArticle(id); setArticles((prev) => prev.filter((a) => a.id !== id));
  };
  const handleToggle = async (id: number, current: boolean) => {
    await toggleArticlePublish(id, !current); setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, is_published: !current } : a)));
  };

  return (
    <div className="space-y-5">
      {err && <p className="rounded-2xl bg-rose-50 px-4 py-2.5 text-xs font-black text-rose-700">{err}</p>}
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute start-3.5 top-3 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ابحث عن خبر أو مقال..." className="h-10 w-full rounded-2xl border border-slate-200 bg-white ps-10 pe-3 text-xs font-bold shadow-2xs dark:border-slate-800 dark:bg-slate-900" />
        </div>
        <button onClick={() => setModalItem({})} type="button" className="inline-flex items-center justify-center gap-2 self-stretch rounded-2xl bg-[#03231c] px-5 py-2.5 text-xs font-black text-white shadow-sm hover:bg-emerald-900 sm:self-auto cursor-pointer"><Plus size={16} className="text-[#d4af37]" /> نشر خبر أو مقال جديد</button>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map((art) => <ArticleAdminCard key={art.id} article={art} onEdit={(a) => setModalItem(a)} onDelete={handleDelete} onTogglePublish={handleToggle} />)}</div>
      {modalItem !== undefined && <ArticleEditorModal article={modalItem} categories={categories} onClose={() => setModalItem(undefined)} onSave={handleSave} />}
    </div>
  );
}
