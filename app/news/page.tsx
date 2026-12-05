import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { getPublishedArticles } from "@/lib/data/articles";
import { fetchPublicPageBySlug, mergeWithDefaults } from "@/lib/data/cms-pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import { generateBreadcrumbSchema } from "@/lib/seo/schemas/breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleCard } from "@/components/article/article-card/ArticleCard";
import { DynamicSections } from "@/components/cms/DynamicSections";
import { LiveEditableSection } from "@/components/live-edit/LiveEditableSection";

export const instant = false;
export const metadata: Metadata = buildMetadata({
  title: "الأخبار والبيانات الرسمية",
  description: "أحدث الأخبار، البيانات الرسمية، اللقاءات العشائرية، والمقالات الصادرة عن الأمين العام لرئاسة الإمارة الجنيدية في العراق، حسن الفرحات الجنيدي.",
  slug: "news", image: "/og-news.jpg", keywords: ["أخبار حسن الفرحات الجنيدي", "بيانات الإمارة الجنيدية", "لقاءات البغدادية العشائرية"],
});
async function NewsContent() {
  const [articles, cms] = await Promise.all([getPublishedArticles(), fetchPublicPageBySlug("news")]);
  const all = mergeWithDefaults(cms?.sections || [], "news");
  const headerSec = all.find((s) => s.section_type === "page_header"), articlesSec = all.find((s) => s.section_type === "articles");
  const extraSecs = all.filter((s) => !["page_header", "articles"].includes(s.section_type)), hc = headerSec?.content || {};
  const hs = resolveSectionAppearance(headerSec?.styles), as = resolveSectionAppearance(articlesSec?.styles);
  const hasH = Boolean(headerSec?.styles?.background || (headerSec?.styles?.template && headerSec.styles.template !== "classic"));
  const hasA = Boolean(articlesSec?.styles?.background || (articlesSec?.styles?.template && articlesSec.styles.template !== "classic"));

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-6">
      <JsonLd data={generateBreadcrumbSchema([{ name: "الرئيسية", url: siteConfig.url }, { name: "الأخبار والمقالات", url: `${siteConfig.url}/news` }])} />
      <LiveEditableSection sectionType="page_header" label="عنوان صفحة الأخبار" pageSlug="news" section={headerSec}>
        <header style={hasH ? hs.style : undefined} className={hasH ? `${hs.className} p-7` : "mb-4"}>
          {hc.badge && <span className={`text-xs font-extrabold uppercase tracking-widest ${hs.isLight ? "text-[#d4af37]" : "text-emerald-800 dark:text-emerald-400"}`}>{hc.badge}</span>}
          <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">{hc.title || "الأخبار والبيانات الرسمية"}</h1>
          <p className={`mt-2 text-base ${hs.isLight ? "text-white/85" : "text-slate-600 dark:text-slate-400"}`}>{hc.description || "متابعة لأحدث البيانات الرسمية، اللقاءات العشائرية، ونشاطات ديوان رئاسة الإمارة الجنيدية في العراق."}</p>
        </header>
      </LiveEditableSection>
      <DynamicSections sections={extraSecs} pageSlug="news" />
      <LiveEditableSection sectionType="articles" label="قائمة الأخبار والمقالات" pageSlug="news" section={articlesSec}>
        <section aria-label="قائمة المقالات" style={hasA ? as.style : undefined} className={hasA ? `${as.className} p-6 grid grid-cols-1 gap-8 sm:grid-cols-2` : "grid grid-cols-1 gap-8 sm:grid-cols-2"}>
          {articles.map((article) => <ArticleCard key={article.id} article={article} headingLevel="h2" />)}
        </section>
      </LiveEditableSection>
    </div>
  );
}

export default function NewsPage() { return <Suspense fallback={<div className="min-h-[60vh]" />}><NewsContent /></Suspense>; }
