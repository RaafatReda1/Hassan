import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { ClanPageContent } from "@/components/clan/ClanPageContent";

export const instant = false;

export const metadata: Metadata = buildMetadata({
  title: "رئاسة الإمارة الجنيدية في العراق",
  description: "ديوان رئاسة الإمارة الجنيدية في العراق، برئاسة وإشراف الأمين العام الشيخ حسن الفرحات الجنيدي، ورعاية الشؤون العشائرية والسلم الأهلي.",
  slug: "clan",
  image: "/og-clan.jpg",
  keywords: ["ديوان رئاسة الإمارة الجنيدية", "الأمانة العامة للإمارة الجنيدية", "عشيرة الجنيديين البغدادية"],
});

export default function ClanPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ClanPageContent />
    </Suspense>
  );
}
