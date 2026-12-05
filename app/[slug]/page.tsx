import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/config/site";
import { fetchPublicPageBySlug } from "@/lib/data/cms-pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import { generateBreadcrumbSchema } from "@/lib/seo/schemas/breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { DynamicSections } from "@/components/cms/DynamicSections";
import { LiveEditableSection } from "@/components/live-edit/LiveEditableSection";

export const instant = false;
interface Props { params: Promise<{ slug: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchPublicPageBySlug(decodeURIComponent(slug));
  if (!data) return {};
  return buildMetadata({ title: data.page.seo_title || data.page.title, description: data.page.seo_description || `${data.page.title} — ${siteConfig.name}، ${siteConfig.clanName}.`, slug: data.page.slug });
}

export default async function DynamicCmsPage({ params }: Props) {
  const { slug } = await params;
  const data = await fetchPublicPageBySlug(decodeURIComponent(slug));
  if (!data) notFound();
  const headerSec = data.sections.find((s) => s.section_type === "page_header") || { id: -900 - data.page.id, page_id: data.page.id, section_type: "page_header", title: "عنوان الصفحة", content: { badge: "الموقع الرسمي", title: data.page.title, description: data.page.seo_description || "" }, sort_order: 0, is_visible: true };
  const bodySecs = data.sections.filter((s) => s.section_type !== "page_header");
  const hc = headerSec.content || {};
  const hs = resolveSectionAppearance(headerSec.styles);
  const hasH = Boolean(headerSec.styles?.background || (headerSec.styles?.template && headerSec.styles.template !== "classic"));

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 space-y-6">
      <JsonLd data={generateBreadcrumbSchema([{ name: "الرئيسية", url: siteConfig.url }, { name: data.page.title, url: `${siteConfig.url}/${data.page.slug}` }])} />
      <LiveEditableSection sectionType="page_header" label="عنوان الصفحة" pageSlug={data.page.slug} section={headerSec}>
        <header style={hasH ? hs.style : undefined} className={hasH ? `${hs.className} p-7` : "border-b border-slate-200/80 pb-6 dark:border-slate-800"}>
          <span className={`text-xs font-extrabold uppercase tracking-widest ${hs.isLight ? "text-[#d4af37]" : "text-emerald-800 dark:text-emerald-400"}`}>{hc.badge || "الموقع الرسمي"}</span>
          <h1 className="mt-2 text-3xl font-black sm:text-5xl">{hc.title || data.page.title}</h1>
          {hc.description && <p className={`mt-2 text-base ${hs.isLight ? "text-white/85" : "text-slate-600 dark:text-slate-400"}`}>{hc.description}</p>}
        </header>
      </LiveEditableSection>
      <DynamicSections sections={bodySecs} pageSlug={data.page.slug} />
    </div>
  );
}
