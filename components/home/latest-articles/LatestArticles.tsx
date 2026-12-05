import Link from "next/link";
import { ArticleCard } from "@/components/article/article-card/ArticleCard";
import { ArrowLeftIcon } from "@/components/ui/icons/ArrowLeftIcon";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import type { LatestArticlesProps } from "./types";

export function LatestArticles({ articles, section }: LatestArticlesProps) {
  const c = section?.content || {};
  const hasStyled = Boolean(section?.styles?.background || (section?.styles?.template && section.styles.template !== "classic"));
  const { className, style, isLight } = resolveSectionAppearance(section?.styles);

  return (
    <section
      id="section-articles"
      aria-labelledby="latest-articles-heading"
      style={hasStyled ? style : undefined}
      className={hasStyled ? `${className} my-6 px-6 py-10 sm:px-8` : "scroll-mt-24 rounded-3xl py-12 target:ring-4 target:ring-emerald-500/60"}
    >
      <div className="mb-10 flex items-center justify-between border-b border-slate-200 pb-6 dark:border-slate-800">
        <div>
          <span className={`text-xs font-extrabold uppercase tracking-widest ${isLight ? "text-[#d4af37]" : "text-emerald-800 dark:text-emerald-400"}`}>
            {c.badge || "النشرة الرسمية"}
          </span>
          <h2 id="latest-articles-heading" className="mt-1 text-3xl font-black">
            {c.title || "أحدث البيانات والأخبار"}
          </h2>
        </div>
        <Link href="/news" className={`group inline-flex items-center gap-2 text-xs font-bold transition hover:gap-3 ${isLight ? "text-[#d4af37]" : "text-emerald-800 dark:text-emerald-400"}`}>
          <span>أرشيف الأخبار</span>
          <ArrowLeftIcon />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {articles.map((article) => <ArticleCard key={article.id} article={article} headingLevel="h3" />)}
      </div>
    </section>
  );
}
