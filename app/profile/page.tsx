import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { ProfilePageContent } from "@/components/profile/ProfilePageContent";

export const instant = false;

export const metadata: Metadata = buildMetadata({
  title: "السيرة الذاتية والمسيرة",
  description: "السيرة الذاتية الرسمية للشيخ حسن الفرحات الجنيدي، الأمين العام لرئاسة الإمارة الجنيدية في العراق، مواليد 1991 البغدادية، ودوره القيادي والمجتمعي.",
  slug: "profile",
  image: "/og-profile.jpg",
  type: "profile",
  keywords: ["السيرة الذاتية حسن الفرحات الجنيدي", "من هو حسن الفرحات الجنيدي", "مواليد 1991 البغدادية"],
});

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ProfilePageContent />
    </Suspense>
  );
}
