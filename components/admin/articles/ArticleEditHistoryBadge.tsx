"use client";

import { useState } from "react";
import { History, ChevronDown, ChevronUp, User } from "lucide-react";
import type { ArticleEditMetadata } from "@/types/article";

export function ArticleEditHistoryBadge({ metadata }: { metadata?: ArticleEditMetadata | null }) {
  const [expanded, setExpanded] = useState(false);
  if (!metadata) return null;

  const fmt = (iso: string) => new Date(iso).toLocaleString("ar-IQ", { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="space-y-2.5 rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-950 dark:text-amber-200"><History size={14} className="text-amber-700" /> سجل تعديلات المقال (للمشرف فقط)</span>
        <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 text-[10px] font-black text-amber-950 dark:bg-amber-900/60 dark:text-amber-100">{metadata.edit_count} تعديل</span>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-amber-900/80 dark:text-amber-200/80">
        <span>آخر تعديل: <strong>{fmt(metadata.last_edited_at)}</strong></span>
        {metadata.last_edited_by && <span className="inline-flex items-center gap-1"><User size={11} /> {metadata.last_edited_by}</span>}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {metadata.changed_fields.map((f) => <span key={f} className="rounded-lg bg-white px-2 py-0.5 text-[10px] font-bold text-amber-900 shadow-2xs dark:bg-slate-900 dark:text-amber-200">{f}</span>)}
      </div>
      {metadata.history && metadata.history.length > 1 && (
        <div>
          <button type="button" onClick={() => setExpanded(!expanded)} className="inline-flex items-center gap-1 text-[10px] font-black text-amber-800 hover:underline cursor-pointer">
            {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />} {expanded ? "إخفاء السجل السابق" : `عرض آخر ${metadata.history.length} تعديلات`}
          </button>
          {expanded && (
            <ul className="mt-2 space-y-1.5 border-t border-amber-200/60 pt-2 text-[10px] text-amber-900/80">
              {metadata.history.map((h, i) => <li key={i} className="flex flex-wrap justify-between gap-1"><span>{h.changed_fields.join("، ")}</span><span className="opacity-75">{fmt(h.edited_at)}</span></li>)}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
