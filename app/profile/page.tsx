import type { Metadata } from "next";
import { getProfile } from "@/lib/data/profile";
import { fetchSiteSettings } from "@/lib/data/settings";
import { fetchPublicPageBySlug } from "@/lib/data/cms-pages";
import { siteConfig } from "@/lib/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { generateProfilePageSchema, generateFaqSchema } from "@/lib/seo/schemas/pages";
import { generateBreadcrumbSchema } from "@/lib/seo/schemas/breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProfileDossier } from "@/components/profile/ProfileDossier";
import { ProfileBiography } from "@/components/profile/ProfileBiography";
import { PROFILE_FAQ_ITEMS } from "@/components/profile/faq-data";
import { DynamicSections } from "@/components/cms/DynamicSections";

export const instant = false;

export const metadata: Metadata = buildMetadata({
  title: "السيرة الذاتية والمسيرة — حسن الفرحات الجنيدي",
  description: "السيرة الذاتية الرسمية للشيخ حسن الفرحات الجنيدي، الأمين العام لرئاسة الإمارة الجنيدية في العراق، مواليد 1991 البغدادية، ودوره القيادي والمجتمعي.",
  slug: "profile",
  image: "/og-profile.jpg",
  type: "profile",
  keywords: ["السيرة الذاتية حسن الفرحات الجنيدي", "من هو حسن الفرحات الجنيدي", "مواليد 1991 البغدادية"],
});

export default async function ProfilePage() {
  const [profile, cms, settings] = await Promise.all([getProfile(), fetchPublicPageBySlug("profile"), fetchSiteSettings()]);
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "الرئيسية", url: siteConfig.url },
    { name: "السيرة والمسيرة", url: `${siteConfig.url}/profile` },
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <JsonLd data={generateProfilePageSchema(profile, settings.social_links)} />
      <JsonLd data={generateFaqSchema(PROFILE_FAQ_ITEMS)} />
      <JsonLd data={breadcrumbs} />
      <header className="mb-10 border-b border-slate-200/80 pb-8 dark:border-slate-800">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 dark:text-emerald-400">الملف القيادي الرسمي</span>
        <h1 className="mt-2 text-4xl font-black text-slate-900 sm:text-5xl dark:text-slate-50">السيرة الذاتية والمسيرة</h1>
        <p className="mt-2 text-base font-bold text-emerald-800 dark:text-emerald-400">{profile.name} — {profile.profession}</p>
      </header>
      <ProfileDossier profile={profile} />
      <ProfileBiography bio={profile.bio} />
      {cms && <DynamicSections sections={cms.sections} pageSlug="profile" />}
    </div>
  );
}
