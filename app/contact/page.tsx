import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { fetchSiteSettings } from "@/lib/data/settings";
import { fetchPublicPageBySlug, mergeWithDefaults } from "@/lib/data/cms-pages";
import { generateBreadcrumbSchema } from "@/lib/seo/schemas/breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactHeader } from "@/components/contact/ContactHeader";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { DynamicSections } from "@/components/cms/DynamicSections";
import { LiveEditableSection } from "@/components/live-edit/LiveEditableSection";

export const instant = false;

export const metadata: Metadata = buildMetadata({
  title: "تواصل معنا والمكتب الرسمي",
  description: "قنوات التواصل الرسمية والحسابات الموثّقة لمكتب الأمين العام لرئاسة الإمارة الجنيدية في العراق، الشيخ حسن الفرحات الجنيدي (البغدادية - الأنبار).",
  slug: "contact", image: "/og-contact.jpg", keywords: ["التواصل مع حسن الفرحات الجنيدي", "مكتب الإمارة الجنيدية البغدادية"],
});

async function ContactContent() {
  const [settings, cms] = await Promise.all([fetchSiteSettings(), fetchPublicPageBySlug("contact")]);
  const all = mergeWithDefaults(cms?.sections || [], "contact");
  const headerSec = all.find((s) => s.section_type === "page_header");
  const contactSec = all.find((s) => s.section_type === "contact_info");
  const extraSecs = all.filter((s) => !["page_header", "contact_info"].includes(s.section_type));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <JsonLd data={generateBreadcrumbSchema([{ name: "الرئيسية", url: siteConfig.url }, { name: "تواصل معنا", url: `${siteConfig.url}/contact` }])} />
      <LiveEditableSection sectionType="page_header" label="عنوان صفحة التواصل" pageSlug="contact" section={headerSec}>
        <ContactHeader section={headerSec} />
      </LiveEditableSection>
      <LiveEditableSection sectionType="contact_info" label="بيانات التواصل والحسابات" pageSlug="contact" section={contactSec}>
        <ContactInfo settings={settings} section={contactSec} />
      </LiveEditableSection>
      <DynamicSections sections={extraSecs} pageSlug="contact" />
    </div>
  );
}

export default function ContactPage() {
  return <Suspense fallback={<div className="min-h-[50vh]" />}><ContactContent /></Suspense>;
}
