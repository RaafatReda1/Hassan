import type { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: "القوائم والروابط | لوحة التحكم",
};

export default function AdminNavigationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">إدارة القوائم والروابط</h2>
        <p className="text-xs text-slate-500">التحكم في روابط الهيدر والفوتر وترتيبها.</p>
      </div>
      <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/60">
        <p className="text-sm font-bold text-slate-600 dark:text-slate-300">جاري ربط واجهة إدارة القوائم...</p>
      </div>
    </div>
  );
}
