"use client";

import { Check } from "lucide-react";
import type { SiteTemplate } from "@/lib/templates/site-templates";

interface Props { tpl: SiteTemplate; active: boolean; onPick: (tpl: SiteTemplate) => void; compact?: boolean; }

export function SiteTemplateCard({ tpl, active, onPick, compact }: Props) {
  return (
    <button
      type="button"
      onClick={() => onPick(tpl)}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border-2 text-start transition cursor-pointer ${active ? "border-emerald-600 ring-4 ring-emerald-500/20 shadow-md dark:border-emerald-400 dark:ring-emerald-400/25" : "border-slate-200 hover:border-emerald-400 dark:border-slate-700/80 dark:hover:border-emerald-500"}`}
    >
      <div style={{ backgroundColor: tpl.surface }} className={`w-full p-2.5 ${compact ? "h-20" : "h-28"} flex flex-col gap-1.5`}>
        <div style={{ backgroundColor: tpl.headerTheme === "dark" || tpl.headerTheme === "emerald" ? tpl.primary : "#ffffff" }} className="flex h-3.5 items-center justify-between rounded-md px-1.5 shadow-2xs">
          <span style={{ backgroundColor: tpl.secondary }} className="h-1.5 w-6 rounded-full" />
          <div className="flex gap-1"><span className="h-1 w-2.5 rounded-full bg-slate-400/60" /><span className="h-1 w-2.5 rounded-full bg-slate-400/60" /></div>
        </div>
        <div style={{ background: `linear-gradient(135deg, ${tpl.primary}, ${tpl.accent})`, borderRadius: `min(${tpl.radius}, 10px)` }} className="flex flex-1 items-center justify-between px-2.5">
          <div className="space-y-1">
            <span style={{ backgroundColor: tpl.secondary }} className="block h-1.5 w-10 rounded-full" />
            <span className="block h-1 w-14 rounded-full bg-white/70" />
          </div>
          <span style={{ borderColor: tpl.secondary }} className="h-5 w-5 rounded-full border-2 bg-white/15" />
        </div>
        {!compact && (
          <div className="grid grid-cols-2 gap-1.5">
            <div style={{ backgroundColor: tpl.cardBg, borderRadius: `min(${tpl.radius}, 8px)` }} className="h-4 border border-slate-200/80" />
            <div style={{ backgroundColor: tpl.cardBg, borderRadius: `min(${tpl.radius}, 8px)` }} className="h-4 border border-slate-200/80" />
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 bg-white px-3 py-2.5 dark:bg-slate-900">
        <div className="min-w-0">
          <p className="truncate text-xs font-black text-slate-900 dark:text-white">{tpl.name}</p>
          {!compact && <p className="truncate text-[10px] text-slate-500">{tpl.subtitle}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span style={{ backgroundColor: tpl.primary }} className="h-3.5 w-3.5 rounded-full border border-white shadow-2xs" />
          <span style={{ backgroundColor: tpl.secondary }} className="h-3.5 w-3.5 rounded-full border border-white shadow-2xs" />
        </div>
      </div>
      {active && <span className="absolute top-2 end-2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white shadow"><Check size={12} /></span>}
    </button>
  );
}
