"use client";

import { useState } from "react";
import { Monitor, Smartphone, Globe } from "lucide-react";
import { tabPillCls } from "@/lib/utils/ui-selection";

interface Props {
  urlPath?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export function BrowserPreviewFrame({ urlPath = "", actions, children }: Props) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100/80 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </div>
          <div dir="ltr" className="hidden items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-500 sm:flex dark:bg-slate-800 dark:text-slate-400">
            <Globe size={12} className="text-emerald-600" />
            <span>hassan-aljunaidy.vercel.app{urlPath}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5 rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button type="button" aria-pressed={viewport === "desktop"} onClick={() => setViewport("desktop")} className={`rounded-lg p-1.5 transition cursor-pointer ${tabPillCls(viewport === "desktop")}`} title="عرض الكمبيوتر"><Monitor size={14} /></button>
            <button type="button" aria-pressed={viewport === "mobile"} onClick={() => setViewport("mobile")} className={`rounded-lg p-1.5 transition cursor-pointer ${tabPillCls(viewport === "mobile")}`} title="عرض الجوال"><Smartphone size={14} /></button>
          </div>
          {actions}
        </div>
      </div>
      <div className="flex justify-center p-2 sm:p-4">
        <div className={`@container w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#fafbfc] shadow-md transition-all duration-300 dark:border-slate-800 dark:bg-[#050811] ${viewport === "mobile" ? "max-w-[390px]" : "max-w-full"}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
