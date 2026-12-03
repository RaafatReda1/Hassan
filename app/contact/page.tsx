import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { fetchSiteSettings } from "@/lib/data/settings";
import { generateBreadcrumbSchema } from "@/lib/seo/schemas/breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactHeader } from "@/components/contact/ContactHeader";
import { ContactInfo } from "@/components/contact/ContactInfo";

export const instant = false;

export const metadata: Metadata = buildMetadata({
  title: "تواصل معنا — مكتب حسن الفرحات الجنيدي",
  description: "قنوات التواصل الرسمية والحسابات الموثّقة لمكتب الأمين العام لرئاسة الإمارة الجنيدية في العراق، الشيخ حسن الفرحات الجنيدي (البغدادية - الأنبار).",
  slug: "contact",
  image: "/og-contact.jpg",
  keywords: ["التواصل مع حسن الفرحات الجنيدي", "مكتب الإمارة الجنيدية البغدادية"],
});

export default async function ContactPage() {
  const settings = await fetchSiteSettings();
  const breadcrumbs = generateBreadcrumbSchema([{ name: "الرئيسية", url: siteConfig.url }, { name: "تواصل معنا", url: `${siteConfig.url}/contact` }]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd data={breadcrumbs} />
      <ContactHeader />
      <ContactInfo settings={settings} />
    </div>
  );
}
