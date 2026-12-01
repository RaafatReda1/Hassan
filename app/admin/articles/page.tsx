import type { Metadata } from "next";
import { fetchAdminArticles, fetchAdminCategories } from "@/lib/data/articles-admin";
import { ArticlesManager } from "@/components/admin/articles/ArticlesManager";

export const instant = false;

export const metadata: Metadata = {
  title: "المقالات والأخبار | لوحة التحكم",
};

export default async function AdminArticlesPage() {
  const articles = await fetchAdminArticles();
  const categories = await fetchAdminCategories();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">المقالات والأخبار الرسمية</h2>
        <p className="text-xs text-slate-500">إدارة المقالات المنشورة في ديوان الإمارة وتصنيفاتها وبيانات الـ SEO.</p>
      </div>
      <ArticlesManager initialArticles={articles} categories={categories} />
    </div>
  );
}
