import type { Metadata } from "next";
import { fetchMediaAssets } from "@/lib/data/media";
import { MediaManager } from "@/components/admin/media/MediaManager";

export const instant = false;

export const metadata: Metadata = {
  title: "مكتبة الوسائط | لوحة التحكم",
};

export default async function AdminMediaPage() {
  const assets = await fetchMediaAssets();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">مكتبة الوسائط والملفات</h2>
        <p className="text-xs text-slate-500">رفع وإدارة صور الموقع وأرشيف المناسبات وشعارات الإمارة وتخزينها في Supabase Storage.</p>
      </div>
      <MediaManager initialAssets={assets} />
    </div>
  );
}
