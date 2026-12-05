import type { Metadata } from "next";
import { siteConfig, toAbsoluteUrl } from "@/lib/config/site";
import type { SeoMetaOptions } from "@/types/seo";

export function buildMetadata(opts: SeoMetaOptions): Metadata {
  const url = opts.slug ? `${siteConfig.url}/${opts.slug.replace(/^\//, "")}` : `${siteConfig.url}/`;
  const image = toAbsoluteUrl(opts.image || siteConfig.defaultOgImage);
  const imgType = image.endsWith(".png") ? "image/png" : image.endsWith(".webp") ? "image/webp" : "image/jpeg";
  const keywords = opts.keywords ? [...opts.keywords, ...siteConfig.keywords] : siteConfig.keywords;
  const title = !opts.slug || opts.title.includes(siteConfig.name) ? { absolute: opts.title } : opts.title;

  return {
    title,
    applicationName: siteConfig.name,
    description: opts.description,
    keywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.clanName,
    alternates: { canonical: url, languages: { "ar-IQ": url, ar: url } },
    robots: opts.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: siteConfig.name,
      images: [{ url: image, secureUrl: image, width: 1200, height: 630, type: imgType, alt: opts.title }],
      locale: siteConfig.locale,
      type: opts.type || "website",
      ...(opts.publishedTime && { publishedTime: opts.publishedTime }),
      ...(opts.modifiedTime && { modifiedTime: opts.modifiedTime }),
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [{ url: image, alt: opts.title }],
    },
  };
}
