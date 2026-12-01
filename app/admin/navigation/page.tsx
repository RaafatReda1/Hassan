import type { Metadata } from "next";
import { fetchNavItems } from "@/lib/data/navigation";
import { NavigationManager } from "@/components/admin/navigation/NavigationManager";

export const instant = false;

export const metadata: Metadata = {
  title: "القوائم والروابط | لوحة التحكم",
};

export default async function AdminNavigationPage() {
  const items = await fetchNavItems();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">إدارة القوائم والروابط</h2>
        <p className="text-xs text-slate-500">التحكم في روابط شريط التصفح العلوي (Header) وروابط تذييل الصفحة (Footer).</p>
      </div>
      <NavigationManager initialItems={items} />
    </div>
  );
}
