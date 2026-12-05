import { siteConfig, toAbsoluteUrl } from "@/lib/config/site";
import type { Profile } from "@/types/profile";
import { generatePersonSchema } from "./person";

export function generateOrganizationSchema(socialLinks?: Record<string, string>) {
  const sameAs = Array.from(new Set(Object.values(socialLinks || {}).filter((u) => typeof u === "string" && u.startsWith("http"))));
  return {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.clanName,
    alternateName: ["ديوان رئاسة الإمارة الجنيدية", "الأمانة العامة للإمارة الجنيدية", "Al-Junaidiyya Clan Presidency Iraq"],
    url: `${siteConfig.url}/clan`,
    logo: { "@type": "ImageObject", url: toAbsoluteUrl(siteConfig.squareIcon), width: 512, height: 512 },
    description: "ديوان رئاسة الإمارة الجنيدية في العراق، هيئة اجتماعية وعشائرية عريقة تعنى برعاية شؤون العشيرة وتعزيز السلم الأهلي والتآخي المجتمعي.",
    address: { "@type": "PostalAddress", addressLocality: "البغدادية", addressRegion: "الأنبار", addressCountry: "IQ" },
    member: { "@id": `${siteConfig.url}/#person` },
    ...(sameAs.length > 0 && { sameAs }),
  };
}

export function generateWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: `${siteConfig.url}/`,
    name: siteConfig.name,
    alternateName: [siteConfig.clanName, siteConfig.englishName, "الشيخ حسن الفرحات الجنيدي"],
    description: siteConfig.description,
    inLanguage: "ar-IQ",
    publisher: { "@id": `${siteConfig.url}/#organization` },
    about: { "@id": `${siteConfig.url}/#person` },
  };
}

export function generateSiteGraphSchema(profile: Profile, socialLinks?: Record<string, string>) {
  const person = { ...generatePersonSchema(profile, socialLinks) } as Record<string, unknown>;
  delete person["@context"];
  return {
    "@context": "https://schema.org",
    "@graph": [generateWebsiteSchema(), generateOrganizationSchema(socialLinks), person],
  };
}
