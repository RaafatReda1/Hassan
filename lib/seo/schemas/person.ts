import { siteConfig, toAbsoluteUrl } from "@/lib/config/site";
import type { Profile } from "@/types/profile";

export function generatePersonSchema(profile: Profile, extraLinks?: Record<string, string>) {
  const rawLinks = [...Object.values(profile.links || {}), ...Object.values(extraLinks || {})];
  const sameAs = Array.from(new Set(rawLinks.filter((u) => typeof u === "string" && u.startsWith("http") && u !== "https://facebook.com")));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: profile.name,
    alternateName: siteConfig.alternateNames,
    honorificPrefix: "الشيخ",
    jobTitle: profile.profession,
    description: profile.bio,
    birthDate: String(profile.birth_year || 1991),
    birthPlace: { "@type": "Place", name: "البغدادية، الأنبار، العراق" },
    nationality: { "@type": "Country", name: "العراق" },
    image: { "@type": "ImageObject", url: toAbsoluteUrl(profile.img_url), caption: `${profile.name} — ${profile.profession}` },
    url: siteConfig.url,
    mainEntityOfPage: `${siteConfig.url}/profile`,
    worksFor: { "@id": `${siteConfig.url}/#organization` },
    memberOf: { "@id": `${siteConfig.url}/#organization` },
    knowsAbout: [
      "رئاسة الإمارة الجنيدية في العراق",
      "الإصلاح الاجتماعي والسلم الأهلي",
      "الشأن العشائري العراقي",
      "التراث والقيم العربية الأصيلة",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "البغدادية",
      addressRegion: "الأنبار",
      addressCountry: "IQ",
    },
    ...(sameAs.length > 0 && { sameAs }),
  };
}
