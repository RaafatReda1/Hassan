import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/config/site";
import { generateWebsiteSchema } from "@/lib/seo/schemas/organization";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomePageContent } from "@/components/home/HomePageContent";

export const instant = false;
export const metadata: Metadata = buildMetadata({
  title: siteConfig.defaultTitle,
  description: siteConfig.description,
  image: "/og-main.jpg",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...generateWebsiteSchema() }} />
      <Suspense fallback={<div className="min-h-[70vh]" />}><HomePageContent /></Suspense>
    </>
  );
}
