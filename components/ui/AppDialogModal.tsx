"use client";

import { AlertTriangle, CheckCircle2, Info, Trash2, X } from "lucide-react";
import type { DialogOptions, DialogTone } from "@/lib/utils/app-dialog";

const TONES: Record<DialogTone, { bar: string; iconBg: string; btn: string; Icon: typeof Info }> = {
  danger: { bar: "from-rose-500 via-rose-400 to-amber-500/80", iconBg: "bg-rose-500/15 text-rose-600 ring-rose-500/25 dark:bg-rose-500/20 dark:text-rose-400", btn: "bg-rose-600 hover:bg-rose-700 shadow-rose-600/25 focus-visible:ring-rose-500", Icon: Trash2 },
  warning: { bar: "from-amber-500 via-[#d4af37] to-amber-400", iconBg: "bg-amber-500/15 text-amber-700 ring-amber-500/25 dark:bg-amber-500/20 dark:text-[#f4e4b2]", btn: "bg-amber-600 hover:bg-amber-700 shadow-amber-600/25 focus-visible:ring-amber-500", Icon: AlertTriangle },
  success: { bar: "from-emerald-600 via-[#d4af37] to-emerald-500", iconBg: "bg-emerald-500/15 text-emerald-700 ring-emerald-500/25 dark:bg-emerald-500/20 dark:text-emerald-300", btn: "bg-[#03231c] hover:bg-emerald-900 shadow-emerald-900/25 ring-1 ring-[#d4af37]/50 dark:bg-emerald-700 dark:hover:bg-emerald-600", Icon: CheckCircle2 },
  info: { bar: "from-[#03231c] via-[#d4af37] to-emerald-600", iconBg: "bg-[#03231c]/10 text-[#03231c] ring-[#d4af37]/35 dark:bg-emerald-500/15 dark:text-[#f4e4b2]", btn: "bg-[#03231c] hover:bg-emerald-900 ring-1 ring-[#d4af37]/50 dark:bg-emerald-700 dark:hover:bg-emerald-600", Icon: Info },
};

interface Props { opts: DialogOptions; onConfirm: () => void; onCancel: () => void; }

export function AppDialogModal({ opts, onConfirm, onCancel }: Props) {
  const tone = TONES[opts.tone || "info"];
  const { Icon } = tone;
  return (
    <div onClick={onCancel} className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md">
      <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} className="animate-luxury-fade relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl ring-1 ring-black/5 dark:border-[#d4af37]/25 dark:bg-[#0b1322] dark:ring-white/10">
        <div className={`h-1.5 w-full bg-gradient-to-l ${tone.bar}`} />
        <button type="button" onClick={onCancel} aria-label="إغلاق" className="absolute end-4 top-5 rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"><X size={16} /></button>
        <div className="p-6 pt-5">
          <div className="flex items-start gap-4">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ${tone.iconBg}`}><Icon size={22} /></div>
            <div className="min-w-0 flex-1 space-y-1.5 pt-0.5 pe-6">
              <h3 className="text-base font-black text-slate-900 dark:text-white">{opts.title}</h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{opts.message}</p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
            {opts.mode !== "alert" && (
              <button type="button" onClick={onCancel} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer">{opts.cancelText || "إلغاء"}</button>
            )}
            <button autoFocus type="button" onClick={onConfirm} className={`rounded-xl px-5 py-2 text-xs font-black text-white shadow-lg transition cursor-pointer ${tone.btn}`}>{opts.confirmText || "تأكيد"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
