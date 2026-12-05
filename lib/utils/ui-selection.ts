export const SEGMENT_TRACK =
  "inline-flex items-center gap-1 rounded-xl border border-slate-200/80 bg-slate-100 p-1 dark:border-slate-700/80 dark:bg-slate-800/90";

export function tabPillCls(active: boolean): string {
  return active
    ? "bg-emerald-700 text-white shadow-sm ring-1 ring-[#d4af37]/60 dark:bg-emerald-600 dark:text-white dark:ring-[#d4af37]/70"
    : "text-slate-600 hover:bg-white/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-white";
}

export function chipCls(active: boolean): string {
  return active
    ? "border border-emerald-700 bg-emerald-700 text-white shadow-sm ring-2 ring-[#d4af37]/50 dark:border-emerald-500 dark:bg-emerald-600 dark:text-white dark:ring-[#d4af37]/60"
    : "border border-slate-200 bg-slate-100 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50/70 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:bg-slate-700";
}

export function cardSelectCls(active: boolean): string {
  return active
    ? "border-2 border-emerald-600 bg-emerald-50/85 text-emerald-950 ring-2 ring-emerald-500/25 shadow-xs dark:border-emerald-400 dark:bg-emerald-950/70 dark:text-white dark:ring-emerald-400/30"
    : "border-2 border-slate-200 bg-white text-slate-700 hover:border-emerald-400 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-emerald-500";
}
