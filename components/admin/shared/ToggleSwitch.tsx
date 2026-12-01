"use client";

interface Props {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hint?: string;
}

export function ToggleSwitch({ label, checked, onChange, hint }: Props) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-start transition cursor-pointer ${checked ? "border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-950/30" : "border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/40"}`}
    >
      <div className="min-w-0">
        <p className="text-xs font-black text-slate-800 dark:text-slate-100">{label}</p>
        {hint && <p className="text-[10px] text-slate-500">{hint}</p>}
      </div>
      <span dir="ltr" className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${checked ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"}`}>
        <span className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5.5" : "translate-x-1"}`} />
      </span>
    </button>
  );
}
