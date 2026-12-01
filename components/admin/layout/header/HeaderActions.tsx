"use client";

import { Bell } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export function HeaderActions() {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
        title="التنبيهات"
        aria-label="التنبيهات"
      >
        <Bell size={18} />
        <span className="absolute top-1.5 end-1.5 h-2 w-2 rounded-full bg-emerald-600 ring-2 ring-white dark:ring-slate-900" />
      </button>
      <ThemeToggle />
    </div>
  );
}
