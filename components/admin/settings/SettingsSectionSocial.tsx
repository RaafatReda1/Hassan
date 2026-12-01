"use client";

interface Props {
  facebook: string;
  setFacebook: (val: string) => void;
  telegram: string;
  setTelegram: (val: string) => void;
  phone: string;
  setPhone: (val: string) => void;
  address: string;
  setAddress: (val: string) => void;
}

export function SettingsSectionSocial({ facebook, setFacebook, telegram, setTelegram, phone, setPhone, address, setAddress }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/60 space-y-4">
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">روابط التواصل والمعلومات الرسمية</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">صفحة فيسبوك</label>
          <input value={facebook} onChange={(e) => setFacebook(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs dark:bg-slate-800 dark:border-slate-700 mt-1" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">قناة تيليجرام</label>
          <input value={telegram} onChange={(e) => setTelegram(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs dark:bg-slate-800 dark:border-slate-700 mt-1" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">رقم الهاتف الرسمي</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs dark:bg-slate-800 dark:border-slate-700 mt-1" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">المقر / العنوان</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full h-9 rounded-xl border px-3 text-xs dark:bg-slate-800 dark:border-slate-700 mt-1" />
        </div>
      </div>
    </div>
  );
}
