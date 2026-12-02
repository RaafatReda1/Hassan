"use client";

import { useState } from "react";
import { Search, X, Sparkles } from "lucide-react";
import { PILLAR_ICONS } from "@/components/home/pillars/pillar-icons";

interface Props {
  selected?: string;
  onPick: (key: string) => void;
  onClose: () => void;
}

export function IconPickerPopover({ selected, onPick, onClose }: Props) {
  const [q, setQ] = useState("");
  const list = PILLAR_ICONS.filter((ic) => ic.label.includes(q.trim()));

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between bg-[#03231c] px-5 py-3.5 text-white">
          <span className="inline-flex items-center gap-2 text-sm font-black"><Sparkles size={16} className="text-[#d4af37]" /> اختر أيقونة للبطاقة</span>
          <button type="button" onClick={onClose} className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"><X size={16} /></button>
        </div>
        <div className="space-y-3 p-4">
          <div className="relative">
            <Search size={14} className="absolute start-3 top-2.5 text-slate-400" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن أيقونة..." className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 ps-9 pe-3 text-xs font-bold outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-800" />
          </div>
          <div className="grid max-h-80 grid-cols-4 gap-2 overflow-y-auto p-1 sm:grid-cols-6">
            {list.map((ic) => (
              <button
                key={ic.key}
                type="button"
                onClick={() => onPick(ic.key)}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 p-2.5 transition cursor-pointer ${(selected || "crest") === ic.key ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "border-slate-100 text-slate-600 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-800 dark:text-slate-300"}`}
              >
                {ic.render("h-5 w-5")}
                <span className="text-[10px] font-bold">{ic.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
