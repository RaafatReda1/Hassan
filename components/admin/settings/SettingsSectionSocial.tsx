"use client";

interface Props {
  address: string; phone: string; email: string;
  facebook: string; telegram: string; youtube: string; x: string;
  onPatch: (p: Record<string, string>) => void;
}

export function SettingsSectionSocial({ address, phone, email, facebook, telegram, youtube, x, onPatch }: Props) {
  return (
    <div className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/60">
      <div className="space-y-3">
        <h3 className="text-sm font-black text-slate-900 dark:text-white">بيانات المكتب الرسمي</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">المقر / العنوان</label><input value={address} onChange={(e) => onPatch({ address: e.target.value })} className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">الهاتف الرسمي</label><input dir="ltr" value={phone} onChange={(e) => onPatch({ phone: e.target.value })} placeholder="+964..." className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">البريد الإلكتروني</label><input dir="ltr" value={email} onChange={(e) => onPatch({ email: e.target.value })} placeholder="contact@..." className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
        </div>
      </div>
      <div className="space-y-3 border-t border-slate-200/70 pt-4 dark:border-slate-800">
        <div>
          <h3 className="text-sm font-black text-slate-900 dark:text-white">الحسابات الرسمية الموثّقة</h3>
          <p className="text-[11px] text-slate-500">تظهر في صفحة تواصل معنا وتُربط تلقائياً ببطاقة التعريف في Google</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">فيسبوك</label><input dir="ltr" value={facebook} onChange={(e) => onPatch({ facebook: e.target.value })} placeholder="https://facebook.com/..." className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">تيليغرام</label><input dir="ltr" value={telegram} onChange={(e) => onPatch({ telegram: e.target.value })} placeholder="https://t.me/..." className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">يوتيوب</label><input dir="ltr" value={youtube} onChange={(e) => onPatch({ youtube: e.target.value })} placeholder="https://youtube.com/@..." className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">منصة إكس (X)</label><input dir="ltr" value={x} onChange={(e) => onPatch({ x: e.target.value })} placeholder="https://x.com/..." className="mt-1 h-9 w-full rounded-xl border px-3 text-xs dark:border-slate-700 dark:bg-slate-800" /></div>
        </div>
      </div>
    </div>
  );
}
