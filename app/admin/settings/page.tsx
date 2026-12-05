import type { Metadata } from "next";
import { fetchSiteSettings } from "@/lib/data/settings";
import { SiteSettingsManager } from "@/components/admin/settings/SiteSettingsManager";

export const instant = false;

export const metadata: Metadata = {
  title: "إعدادات الموقع | لوحة التحكم",
};

export default async function AdminSettingsPage() {
  const settings = await fetchSiteSettings();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">إعدادات الموقع العامة</h2>
        <p className="text-xs text-slate-500">تحكم مبسّط وشامل في الهوية، المظهر، التواصل، والظهور في Google من مكان واحد.</p>
      </div>
      <SiteSettingsManager initialSettings={settings} />
    </div>
  );
}
