import Link from "next/link";
import { Layers, Newspaper, Image as ImageIcon, Palette } from "lucide-react";

const SHORTCUTS = [
  { href: "/admin/pages", title: "ترتيب وتعديل الصفحات", desc: "اسحب الأقسام لتغيير ترتيبها أو تعديل نصوصها", icon: <Layers className="text-emerald-600" size={22} /> },
  { href: "/admin/articles", title: "نشر خبر أو مقال جديد", desc: "مع معاينة شكل الظهور في بحث جوجل", icon: <Newspaper className="text-blue-600" size={22} /> },
  { href: "/admin/media", title: "مكتبة الصور والملفات", desc: "ارفع صورك بسهولة بالسحب والإفلات", icon: <ImageIcon className="text-amber-600" size={22} /> },
  { href: "/admin/settings", title: "تغيير ألوان وهوية الموقع", desc: "اختر ألوان الموقع وشاهدها مباشرة", icon: <Palette className="text-purple-600" size={22} /> },
];

export function DashboardOverview() {
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 px-5 py-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
        <p className="text-sm font-black text-emerald-950 dark:text-emerald-100">مرحباً بك في لوحة التحكم المبسطة</p>
        <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80">اختر أي بطاقة أدناه للتعديل السريع، أو عدّل الواجهة الرئيسية مباشرة وشاهد التغيير أمامك.</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SHORTCUTS.map((item) => (
          <Link key={item.href} href={item.href} className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 transition group-hover:scale-110 dark:bg-slate-800">{item.icon}</div>
            <h3 className="mt-3 text-sm font-black text-slate-900 dark:text-white">{item.title}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
