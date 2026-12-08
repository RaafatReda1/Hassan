import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/config/site";
import { SITE_PAUSED } from "@/lib/config/pause";
import { generateWebsiteSchema } from "@/lib/seo/schemas/organization";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomePageContent } from "@/components/home/HomePageContent";
import { PausedScreen } from "@/components/paused/PausedScreen";

export const instant = false;
export const metadata: Metadata = SITE_PAUSED
  ? { title: { absolute: "App Paused" }, description: "This application is currently paused.", robots: { index: false, follow: false } }
  : buildMetadata({ title: siteConfig.defaultTitle, description: siteConfig.description, image: "/og-main.jpg" });

export default function HomePage() {
  if (SITE_PAUSED) return <PausedScreen />;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...generateWebsiteSchema() }} />
      <Suspense fallback={<div className="min-h-[70vh]" />}><HomePageContent /></Suspense>
    </>
  );
}
