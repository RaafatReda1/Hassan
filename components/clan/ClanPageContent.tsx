import { siteConfig } from "@/lib/config/site";
import { fetchPublicPageBySlug, mergeWithDefaults } from "@/lib/data/cms-pages";
import { fetchSiteSettings } from "@/lib/data/settings";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import { generateOrganizationSchema } from "@/lib/seo/schemas/organization";
import { generateBreadcrumbSchema } from "@/lib/seo/schemas/breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { CrestIcon } from "@/components/ui/icons/CrestIcon";
import { DynamicSections } from "@/components/cms/DynamicSections";
import { LiveEditableSection } from "@/components/live-edit/LiveEditableSection";

export async function ClanPageContent() {
  const [cms, settings] = await Promise.all([fetchPublicPageBySlug("clan"), fetchSiteSettings()]);
  const all = mergeWithDefaults(cms?.sections || [], "clan");
  const headerSec = all.find((s) => s.section_type === "page_header");
  const bodySecs = all.filter((s) => s.section_type !== "page_header");
  const hc = headerSec?.content || {};
  const hasHStyle = Boolean(headerSec?.styles?.background || (headerSec?.styles?.template && headerSec.styles.template !== "classic"));
  const hs = resolveSectionAppearance(headerSec?.styles);
  const orgSchema = { "@context": "https://schema.org", ...generateOrganizationSchema(settings.social_links) };
  const breadcrumbs = generateBreadcrumbSchema([{ name: "الرئيسية", url: siteConfig.url }, { name: "رئاسة الإمارة الجنيدية", url: `${siteConfig.url}/clan` }]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <JsonLd data={orgSchema} />
      <JsonLd data={breadcrumbs} />
      <LiveEditableSection sectionType="page_header" label="عنوان صفحة الإمارة" pageSlug="clan" section={headerSec}>
        <header style={hasHStyle ? hs.style : undefined} className={hasHStyle ? `${hs.className} mb-8 p-7` : "mb-10 border-b border-slate-200 pb-8 dark:border-slate-800"}>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-300"><CrestIcon /></div>
            <span className={`text-xs font-extrabold uppercase tracking-widest ${hs.isLight ? "text-[#d4af37]" : "text-emerald-800 dark:text-emerald-400"}`}>{hc.badge || "ديوان الإمارة الرسمي"}</span>
          </div>
          <h1 className="mt-4 text-4xl font-black sm:text-5xl">{hc.title || "رئاسة الإمارة الجنيدية في العراق"}</h1>
          <p className={`mt-2 text-base font-bold ${hs.isLight ? "text-white/85" : "text-emerald-800 dark:text-emerald-400"}`}>{hc.description || "الأمين العام: الشيخ حسن الفرحات الجنيدي — قضاء البغدادية، الأنبار"}</p>
        </header>
      </LiveEditableSection>
      <DynamicSections sections={bodySecs} pageSlug="clan" />
    </div>
  );
}
