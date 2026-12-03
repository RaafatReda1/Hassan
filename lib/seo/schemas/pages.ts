import { siteConfig } from "@/lib/config/site";
import type { Profile } from "@/types/profile";
import { generatePersonSchema } from "./person";

export interface FaqItem {
  question: string;
  answer: string;
}

export function generateProfilePageSchema(profile: Profile, socialLinks?: Record<string, string>) {
  const person = { ...generatePersonSchema(profile, socialLinks) } as Record<string, unknown>;
  delete person["@context"];
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteConfig.url}/profile#profilepage`,
    url: `${siteConfig.url}/profile`,
    name: `السيرة الذاتية والمسيرة — ${profile.name}`,
    inLanguage: "ar-IQ",
    mainEntity: person,
  };
}

export function generateFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
