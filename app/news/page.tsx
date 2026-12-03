import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { getPublishedArticles } from "@/lib/data/articles";
import { buildMetadata } from "@/lib/seo/metadata";
import { generateBreadcrumbSchema } from "@/lib/seo/schemas/breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleCard } from "@/components/article/article-card/ArticleCard";

export const instant = false;

export const metadata: Metadata = buildMetadata({
  title: "الأخبار والبيانات الرسمية — حسن الفرحات الجنيدي",
  description: "أحدث الأخبار، البيانات الرسمية، اللقاءات العشائرية، والمقالات الصادرة عن الأمين العام لرئاسة الإمارة الجنيدية في العراق، حسن الفرحات الجنيدي.",
  slug: "news",
  image: "/og-news.jpg",
  keywords: ["أخبار حسن الفرحات الجنيدي", "بيانات الإمارة الجنيدية", "لقاءات البغدادية العشائرية"],
});

export default async function NewsPage() {
  const articles = await getPublishedArticles();
  const breadcrumbs = generateBreadcrumbSchema([{ name: "الرئيسية", url: siteConfig.url }, { name: "الأخبار والمقالات", url: `${siteConfig.url}/news` }]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <JsonLd data={breadcrumbs} />
      <header className="mb-10">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">الأخبار والبيانات الرسمية</h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">متابعة لأحدث البيانات الرسمية، اللقاءات العشائرية، ونشاطات ديوان رئاسة الإمارة الجنيدية في العراق.</p>
      </header>
      <section aria-label="قائمة المقالات" className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {articles.map((article) => <ArticleCard key={article.id} article={article} headingLevel="h2" />)}
      </section>
    </div>
  );
}
