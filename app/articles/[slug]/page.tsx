import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { getArticleBySlug, getRelatedArticles } from "@/lib/data/articles";
import { generateArticleSchema } from "@/lib/seo/schemas/article";
import { generateBreadcrumbSchema } from "@/lib/seo/schemas/breadcrumb";
import { getArticleMetadata } from "@/lib/seo/article-metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleView } from "@/components/article/article-view/ArticleView";

export const instant = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return getArticleMetadata(slug);
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article.cat_id, article.id);
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "الرئيسية", url: siteConfig.url },
    { name: "الأخبار والمقالات", url: `${siteConfig.url}/news` },
    { name: article.title, url: `${siteConfig.url}/articles/${article.slug}` },
  ]);

  return (
    <>
      <JsonLd data={generateArticleSchema(article)} />
      <JsonLd data={breadcrumbs} />
      <ArticleView article={article} related={related} />
    </>
  );
}
