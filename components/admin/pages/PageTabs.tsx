"use client";

import type { CMSPage } from "@/types/cms";

interface Props {
  pages: CMSPage[];
  activePageId: number;
  onSelect: (id: number) => void;
}

export function PageTabs({ pages, activePageId, onSelect }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 pb-4 dark:border-slate-800">
      {pages.map((p) => {
        const isActive = p.id === activePageId;
        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            type="button"
            className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              isActive
                ? "bg-emerald-700 text-white shadow-xs dark:bg-emerald-600"
                : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-800"
            }`}
          >
            <span>{p.title}</span>
            <span className="ms-2 opacity-60 text-[10px]">({p.slug})</span>
          </button>
        );
      })}
    </div>
  );
}
