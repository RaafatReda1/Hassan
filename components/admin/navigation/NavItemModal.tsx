"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";
import type { NavItem } from "@/types/cms";

interface Props {
  item: Partial<NavItem> | null;
  defaultLocation: "header" | "footer";
  onClose: () => void;
  onSave: (item: Partial<NavItem>) => Promise<void>;
}

export function NavItemModal({ item, defaultLocation, onClose, onSave }: Props) {
  const [label, setLabel] = useState(item?.label || "");
  const [href, setHref] = useState(item?.href || "");
  const [location, setLocation] = useState<"header" | "footer">(item?.location || defaultLocation);
  const [sortOrder, setSortOrder] = useState(item?.sort_order ?? 1);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave({ ...item, label, href, location, sort_order: Number(sortOrder), is_visible: item?.is_visible ?? true });
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between border-b pb-2 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">{item?.id ? "تعديل الرابط" : "إضافة رابط جديد"}</h3>
          <button onClick={onClose} type="button" className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">اسم الرابط (النص المعروض)</label><input required value={label} onChange={(e) => setLabel(e.target.value)} className="w-full h-8 rounded-lg border px-3 text-xs dark:bg-slate-800 dark:border-slate-700" /></div>
          <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">مسار الرابط (URL / Path)</label><input required value={href} onChange={(e) => setHref(e.target.value)} className="w-full h-8 rounded-lg border px-3 text-xs dark:bg-slate-800 dark:border-slate-700" /></div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">مكان الرابط</label><select value={location} onChange={(e) => setLocation(e.target.value as any)} className="w-full h-8 rounded-lg border px-2 text-xs dark:bg-slate-800 dark:border-slate-700"><option value="header">القائمة العلوية</option><option value="footer">تذييل الصفحة</option></select></div>
            <div><label className="text-xs font-bold text-slate-600 dark:text-slate-300">الترتيب</label><input type="number" value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))} className="w-full h-8 rounded-lg border px-3 text-xs dark:bg-slate-800 dark:border-slate-700" /></div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={onClose} type="button" className="px-3 py-1.5 text-xs font-bold border rounded-lg">إلغاء</button>
            <button disabled={saving} type="submit" className="px-4 py-1.5 text-xs font-bold bg-emerald-700 text-white rounded-lg flex items-center gap-1.5"><Check size={14} />{saving ? "جاري الحفظ..." : "حفظ الرابط"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
