import type { Metadata } from "next";
import { fetchPages, fetchSections } from "@/lib/data/cms-pages";
import { PagesManager } from "@/components/admin/pages/PagesManager";
import type { CMSSection } from "@/types/cms";

export const instant = false;

export const metadata: Metadata = {
  title: "إدارة الصفحات والأقسام | لوحة التحكم",
};

export default async function AdminPagesPage() {
  const pages = await fetchPages();
  const sectionsEntries = await Promise.all(
    pages.map(async (p) => [p.id, await fetchSections(p.id)] as const)
  );
  const initialSections: Record<number, CMSSection[]> = Object.fromEntries(sectionsEntries);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">إدارة صفحات وأقسام الموقع</h2>
        <p className="text-xs text-slate-500">التحكم في محتوى الأقسام وإظهارها أو إخفائها وترتيبها مباشرة في قاعدة البيانات.</p>
      </div>
      <PagesManager initialPages={pages} initialSections={initialSections} />
    </div>
  );
}
