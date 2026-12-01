"use client";

interface Props {
  siteName: string;
  setSiteName: (val: string) => void;
  primaryColor: string;
  setPrimaryColor: (val: string) => void;
  secondaryColor: string;
  setSecondaryColor: (val: string) => void;
}

export function SettingsSectionGeneral({ siteName, setSiteName, primaryColor, setPrimaryColor, secondaryColor, setSecondaryColor }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/60 space-y-4">
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">الهوية البصرية والاسم</h3>
      <div className="space-y-3">
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">اسم الموقع الرسمي</label>
          <input value={siteName} onChange={(e) => setSiteName(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs dark:bg-slate-800 dark:border-slate-700 mt-1" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300">اللون الأساسي (Primary)</label>
            <div className="flex items-center gap-2 mt-1">
              <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="h-9 w-12 rounded-xl border cursor-pointer p-0.5" />
              <input value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs font-mono dark:bg-slate-800 dark:border-slate-700" />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300">اللون الثانوي (Secondary)</label>
            <div className="flex items-center gap-2 mt-1">
              <input type="color" value={secondaryColor} onChange={(e) => setSecondaryColor(e.target.value)} className="h-9 w-12 rounded-xl border cursor-pointer p-0.5" />
              <input value={secondaryColor} onChange={(e) => setSecondaryColor(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs font-mono dark:bg-slate-800 dark:border-slate-700" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
