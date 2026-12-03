import type { MetadataRoute } from "next";
import { siteConfig, toAbsoluteUrl } from "@/lib/config/site";
import { getPublishedArticles } from "@/lib/data/articles";
import { fetchPages } from "@/lib/data/cms-pages";

const RESERVED = new Set(["home", "profile", "clan", "news", "contact"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, pages] = await Promise.all([getPublishedArticles(), fetchPages()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "daily", priority: 1.0 },
    { url: `${siteConfig.url}/profile`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${siteConfig.url}/clan`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${siteConfig.url}/news`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const cmsRoutes: MetadataRoute.Sitemap = pages
    .filter((p) => p.status === "published" && !RESERVED.has(p.slug))
    .map((p) => ({
      url: `${siteConfig.url}/${encodeURIComponent(p.slug)}`,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((art) => ({
    url: `${siteConfig.url}/articles/${art.slug}`,
    lastModified: art.edit_metadata?.last_edited_at || art.previewed_publish_date || art.created_at,
    changeFrequency: "weekly",
    priority: 0.85,
    images: art.imgs_url?.cover ? [toAbsoluteUrl(art.imgs_url.cover)] : undefined,
  }));

  return [...staticRoutes, ...cmsRoutes, ...articleRoutes];
}
