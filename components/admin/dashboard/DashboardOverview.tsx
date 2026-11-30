import { Layers, Newspaper, Image as ImageIcon, ShieldCheck } from "lucide-react";

const STATS = [
  { label: "الصفحات النشطة", value: "3", icon: <Layers className="text-emerald-600" size={20} />, change: "الرئيسية، السيرة، الإمارة" },
  { label: "المقالات والأخبار", value: "12", icon: <Newspaper className="text-blue-600" size={20} />, change: "منشور في الديوان" },
  { label: "ملفات الوسائط", value: "28", icon: <ImageIcon className="text-amber-600" size={20} />, change: "في Supabase Storage" },
  { label: "حالة النظام", value: "نشط 100%", icon: <ShieldCheck className="text-emerald-600" size={20} />, change: "جلسة المشرف موثقة" },
];

export function DashboardOverview() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{stat.label}</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800/80">{stat.icon}</div>
          </div>
          <p className="mt-3 text-2xl font-black text-slate-900 dark:text-white">{stat.value}</p>
          <p className="mt-1 text-[11px] font-medium text-slate-400">{stat.change}</p>
        </div>
      ))}
    </div>
  );
}
