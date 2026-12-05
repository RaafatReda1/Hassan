import { getProfile } from "@/lib/data/profile";
import { fetchSiteSettings } from "@/lib/data/settings";
import { fetchPublicPageBySlug, mergeWithDefaults } from "@/lib/data/cms-pages";
import { siteConfig } from "@/lib/config/site";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import { generateProfilePageSchema, generateFaqSchema } from "@/lib/seo/schemas/pages";
import { generateBreadcrumbSchema } from "@/lib/seo/schemas/breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProfileDossier } from "@/components/profile/ProfileDossier";
import { ProfileBiography } from "@/components/profile/ProfileBiography";
import { PROFILE_FAQ_ITEMS } from "@/components/profile/faq-data";
import { DynamicSections } from "@/components/cms/DynamicSections";
import { LiveEditableSection } from "@/components/live-edit/LiveEditableSection";

export async function ProfilePageContent() {
  const [profile, cms, settings] = await Promise.all([getProfile(), fetchPublicPageBySlug("profile"), fetchSiteSettings()]);
  const all = mergeWithDefaults(cms?.sections || [], "profile");
  const headerSec = all.find((s) => s.section_type === "page_header");
  const dossierSec = all.find((s) => s.section_type === "profile_dossier");
  const bioSec = all.find((s) => s.section_type === "profile_bio");
  const extraSecs = all.filter((s) => !["page_header", "profile_dossier", "profile_bio"].includes(s.section_type));
  const hc = headerSec?.content || {};
  const hasHStyle = Boolean(headerSec?.styles?.background || (headerSec?.styles?.template && headerSec.styles.template !== "classic"));
  const hs = resolveSectionAppearance(headerSec?.styles);
  const faqs = Array.isArray(bioSec?.content?.faqs) && bioSec.content.faqs.length > 0 ? bioSec.content.faqs : PROFILE_FAQ_ITEMS;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 space-y-6">
      <JsonLd data={generateProfilePageSchema(profile, settings.social_links)} />
      <JsonLd data={generateFaqSchema(faqs)} />
      <JsonLd data={generateBreadcrumbSchema([{ name: "الرئيسية", url: siteConfig.url }, { name: "السيرة والمسيرة", url: `${siteConfig.url}/profile` }])} />
      <LiveEditableSection sectionType="page_header" label="عنوان صفحة السيرة" pageSlug="profile" section={headerSec}>
        <header style={hasHStyle ? hs.style : undefined} className={hasHStyle ? `${hs.className} p-7` : "border-b border-slate-200/80 pb-8 dark:border-slate-800"}>
          <span className={`text-xs font-bold uppercase tracking-widest ${hs.isLight ? "text-[#d4af37]" : "text-emerald-800 dark:text-emerald-400"}`}>{hc.badge || "الملف القيادي الرسمي"}</span>
          <h1 className="mt-2 text-4xl font-black sm:text-5xl">{hc.title || "السيرة الذاتية والمسيرة"}</h1>
          <p className={`mt-2 text-base font-bold ${hs.isLight ? "text-white/85" : "text-emerald-800 dark:text-emerald-400"}`}>{hc.description || `${profile.name} — ${profile.profession}`}</p>
        </header>
      </LiveEditableSection>
      <LiveEditableSection sectionType="profile_dossier" label="البطاقة التعريفية والمعلومات" pageSlug="profile" section={dossierSec}>
        <ProfileDossier profile={profile} section={dossierSec} />
      </LiveEditableSection>
      <LiveEditableSection sectionType="profile_bio" label="السيرة التفصيلية والأسئلة الشائعة" pageSlug="profile" section={bioSec}>
        <ProfileBiography bio={profile.bio} section={bioSec} />
      </LiveEditableSection>
      <DynamicSections sections={extraSecs} pageSlug="profile" />
    </div>
  );
}
