import type { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: "مكتبة الوسائط | لوحة التحكم",
};

export default function AdminMediaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">مكتبة الوسائط والصور</h2>
        <p className="text-xs text-slate-500">رفع وإدارة الصور وملفات الموقع في Supabase Storage.</p>
      </div>
      <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900/60">
        <p className="text-sm font-bold text-slate-600 dark:text-slate-300">جاري ربط واجهة مكتبة الوسائط...</p>
      </div>
    </div>
  );
}
