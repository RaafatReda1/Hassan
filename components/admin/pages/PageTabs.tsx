"use client";

import { Plus, Trash2 } from "lucide-react";
import type { CMSPage } from "@/types/cms";

const CORE = new Set(["home", "profile", "clan"]);

interface Props {
  pages: CMSPage[];
  activePageId: number;
  onSelect: (id: number) => void;
  onNewPage: () => void;
  onDeletePage: (page: CMSPage) => void;
}

export function PageTabs({ pages, activePageId, onSelect, onNewPage, onDeletePage }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4 dark:border-slate-800">
      <div className="flex flex-wrap items-center gap-2">
        {pages.map((p) => {
          const isActive = p.id === activePageId;
          return (
            <div key={p.slug} className={`inline-flex items-center gap-1 rounded-xl border transition ${isActive ? "border-[#03231c] bg-[#03231c] text-white shadow-xs" : "border-slate-200/80 bg-white text-slate-700 hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"}`}>
              <button onClick={() => onSelect(p.id)} type="button" className="px-4 py-2 text-xs font-black cursor-pointer">
                <span>{p.title}</span>
                <span className="ms-1.5 text-[10px] opacity-65">/{p.slug === "home" ? "" : p.slug}</span>
              </button>
              {!CORE.has(p.slug) && (
                <button type="button" onClick={() => onDeletePage(p)} title="حذف الصفحة" className="pe-2.5 text-rose-400 hover:text-rose-600 cursor-pointer"><Trash2 size={13} /></button>
              )}
            </div>
          );
        })}
      </div>
      <button type="button" onClick={onNewPage} className="inline-flex items-center gap-1.5 rounded-xl bg-[#03231c] px-4 py-2 text-xs font-black text-white shadow-xs hover:bg-emerald-900 cursor-pointer">
        <Plus size={15} className="text-[#d4af37]" /> <span>صفحة جديدة</span>
      </button>
    </div>
  );
}
