"use client";

import { Eye, EyeOff, Edit3, Trash2 } from "lucide-react";
import type { NavItem } from "@/types/cms";

interface Props {
  item: NavItem;
  onEdit: (item: NavItem) => void;
  onDelete: (id: number) => void;
  onToggleVisible: (id: number, current: boolean) => void;
}

export function NavItemRow({ item, onEdit, onDelete, onToggleVisible }: Props) {
  return (
    <div className={`flex items-center justify-between gap-3 rounded-2xl border p-4 transition ${
      item.is_visible
        ? "border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900/60"
        : "border-dashed border-slate-300/80 bg-slate-50/50 opacity-60 dark:border-slate-800 dark:bg-slate-950/40"
    }`}>
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
          {item.sort_order}
        </span>
        <div>
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{item.label}</h4>
          <span className="text-[11px] font-mono text-slate-400">{item.href}</span>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onToggleVisible(item.id, item.is_visible)}
          type="button"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          title={item.is_visible ? "إخفاء الرابط" : "إظهار الرابط"}
        >
          {item.is_visible ? <Eye size={15} className="text-emerald-600" /> : <EyeOff size={15} className="text-slate-400" />}
        </button>
        <button onClick={() => onEdit(item)} type="button" className="rounded-lg p-1.5 text-slate-500 hover:text-emerald-600 cursor-pointer" title="تعديل"><Edit3 size={15} /></button>
        <button onClick={() => onDelete(item.id)} type="button" className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer" title="حذف"><Trash2 size={15} /></button>
      </div>
    </div>
  );
}
