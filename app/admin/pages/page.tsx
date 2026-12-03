import type { Metadata } from "next";
import { fetchPages, fetchSections } from "@/lib/data/cms-pages";
import { getProfile } from "@/lib/data/profile";
import { getHeroConfig } from "@/lib/data/hero-config";
import { PagesManager } from "@/components/admin/pages/PagesManager";
import type { CMSSection } from "@/types/cms";

export const instant = false;

export const metadata: Metadata = {
  title: "إدارة الصفحات والأقسام | لوحة التحكم",
};

export default async function AdminPagesPage() {
  const [pages, profile] = await Promise.all([fetchPages(), getProfile()]);
  const [heroConfig, sectionsEntries] = await Promise.all([
    getHeroConfig(profile),
    Promise.all(pages.map(async (p) => [p.id, await fetchSections(p.id, p.slug)] as const)),
  ]);
  const initialSections: Record<number, CMSSection[]> = Object.fromEntries(sectionsEntries);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">محرر الصفحات والأقسام المرئي</h2>
        <p className="text-xs text-slate-500">أنشئ صفحات جديدة أو عدّل أي قسم مباشرة، ثم افتحها في الموقع فوراً لمشاهدتها.</p>
      </div>
      <PagesManager initialPages={pages} initialSections={initialSections} heroConfig={heroConfig} />
    </div>
  );
}
