import type { Metadata } from "next";
import { getProfile } from "@/lib/data/profile";
import { getHeroConfig } from "@/lib/data/hero-config";
import { getFeaturedArticles } from "@/lib/data/articles";
import { fetchSiteSettings } from "@/lib/data/settings";
import { fetchPublicPageBySlug, mergeWithDefaults } from "@/lib/data/cms-pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { generateSiteGraphSchema } from "@/lib/seo/schemas/organization";
import { siteConfig } from "@/lib/config/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomeHero } from "@/components/home/hero/HomeHero";
import { HomePillars } from "@/components/home/pillars/HomePillars";
import { LatestArticles } from "@/components/home/latest-articles/LatestArticles";
import { DynamicSections } from "@/components/cms/DynamicSections";
import { LiveEditableSection } from "@/components/live-edit/LiveEditableSection";

export const instant = false;
export const metadata: Metadata = buildMetadata({ title: siteConfig.defaultTitle, description: siteConfig.description });

export default async function HomePage() {
  const [profile, articles, homeCms, settings] = await Promise.all([
    getProfile(), getFeaturedArticles(), fetchPublicPageBySlug("home"), fetchSiteSettings(),
  ]);
  const heroConfig = await getHeroConfig(profile);
  const allHome = mergeWithDefaults(homeCms?.sections || [], "home");
  const pillarsSection = allHome.find((s) => s.section_type === "pillars");
  const dynamicSections = allHome.filter((s) => !["hero", "articles", "pillars"].includes(s.section_type));

  return (
    <>
      <JsonLd data={generateSiteGraphSchema(profile, settings.social_links)} />
      <div className={heroConfig.fullWidth ? "w-full" : "mx-auto max-w-6xl px-4 pt-8 sm:px-8"}>
        <LiveEditableSection sectionType="hero" label="الواجهة الرئيسية (Hero)" pageSlug="home">
          <HomeHero profile={profile} heroConfig={heroConfig} />
        </LiveEditableSection>
      </div>
      <div className="relative mx-auto max-w-6xl px-4 pb-8 sm:px-8">
        <DynamicSections sections={dynamicSections} pageSlug="home" />
        <LiveEditableSection sectionType="pillars" label="المسؤوليات والقطاعات القيادية" pageSlug="home" section={pillarsSection}>
          <HomePillars section={pillarsSection} />
        </LiveEditableSection>
        <LiveEditableSection sectionType="articles" label="الأخبار والمقالات (إضافة خبر)" pageSlug="home">
          <LatestArticles articles={articles} />
        </LiveEditableSection>
      </div>
    </>
  );
}
