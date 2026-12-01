"use client";

import type { HeroConfig } from "@/types/hero-config";

interface Props {
  config: HeroConfig;
  onChange: (next: HeroConfig) => void;
}

export function HeroTabTexts({ config, onChange }: Props) {
  return (
    <div className="space-y-3">
      <p className="rounded-xl bg-emerald-50/70 p-2.5 text-[11px] font-bold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
        اكتب الاسم والوصف الذي تريده أن يظهر في بداية الصفحة، وستراه يتحدث مباشرة في المعاينة.
      </p>
      <div>
        <label className="mb-1 block text-xs font-black text-slate-700 dark:text-slate-200">الاسم أو العنوان الكبير</label>
        <input
          value={config.title}
          onChange={(e) => onChange({ ...config, title: e.target.value })}
          placeholder="مثال: حسن الفرحات الجنيدي"
          className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold dark:border-slate-700 dark:bg-slate-800"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-black text-slate-700 dark:text-slate-200">الصفة أو المنصب الرسمي</label>
        <input
          value={config.subtitle}
          onChange={(e) => onChange({ ...config, subtitle: e.target.value })}
          placeholder="مثال: الأمين العام لرئاسة الإمارة الجنيدية"
          className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-black text-slate-700 dark:text-slate-200">نبذة مختصرة تحت الاسم</label>
        <textarea
          rows={3}
          value={config.bio}
          onChange={(e) => onChange({ ...config, bio: e.target.value })}
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-xs leading-relaxed dark:border-slate-700 dark:bg-slate-800"
        />
      </div>
    </div>
  );
}
