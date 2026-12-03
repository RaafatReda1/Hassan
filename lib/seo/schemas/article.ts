import { siteConfig, toAbsoluteUrl } from "@/lib/config/site";
import type { Article } from "@/types/article";

export function generateArticleSchema(article: Article) {
  const url = `${siteConfig.url}/articles/${article.slug}`;
  const cover = toAbsoluteUrl(article.imgs_url?.cover);

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: article.seo_title || article.title,
    description: article.seo_description || (article.content || "").slice(0, 160),
    image: [{ "@type": "ImageObject", url: cover }],
    inLanguage: "ar-IQ",
    articleSection: article.category?.name || "بيانات وأخبار رسمية",
    datePublished: article.previewed_publish_date || article.created_at,
    dateModified: article.edit_metadata?.last_edited_at || article.is_edited?.updated_at || article.previewed_publish_date || article.created_at,
    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      url: `${siteConfig.url}/profile`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.clanName,
      logo: { "@type": "ImageObject", url: toAbsoluteUrl(siteConfig.squareIcon), width: 512, height: 512 },
    },
  };
}
