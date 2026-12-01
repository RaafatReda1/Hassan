"use client";

import { Plus, FileText, BarChart3 } from "lucide-react";

interface Props {
  adding: boolean;
  onAdd: (type: string, title: string) => void;
}

export function AddSectionBar({ adding, onAdd }: Props) {
  return (
    <div className="space-y-1.5 pt-2">
      <p className="text-[11px] font-black text-slate-500">إضافة قسم جديد لهذه الصفحة:</p>
      <div className="grid grid-cols-2 gap-1.5">
        <button disabled={adding} type="button" onClick={() => onAdd("about", "قسم نص وصورة جديد")} className="inline-flex items-center justify-center gap-1 rounded-xl border border-dashed border-emerald-500/60 bg-emerald-50/50 py-2 text-[11px] font-black text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-200 cursor-pointer">
          <Plus size={13} /><FileText size={13} /> نص وصورة
        </button>
        <button disabled={adding} type="button" onClick={() => onAdd("statistics", "بطاقات أرقام ومعلومات")} className="inline-flex items-center justify-center gap-1 rounded-xl border border-dashed border-emerald-500/60 bg-emerald-50/50 py-2 text-[11px] font-black text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-200 cursor-pointer">
          <Plus size={13} /><BarChart3 size={13} /> أرقام
        </button>
      </div>
    </div>
  );
}
