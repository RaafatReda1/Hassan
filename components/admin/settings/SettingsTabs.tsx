"use client";

import { Sparkles, Palette, Phone, Globe } from "lucide-react";
import { tabPillCls } from "@/lib/utils/ui-selection";

export type SettingsTab = "identity" | "appearance" | "contact" | "seo";

const TABS: { id: SettingsTab; label: string; icon: typeof Sparkles }[] = [
  { id: "identity", label: "الهوية والشعار", icon: Sparkles },
  { id: "appearance", label: "المظهر والألوان", icon: Palette },
  { id: "contact", label: "التواصل والحسابات", icon: Phone },
  { id: "seo", label: "التذييل وGoogle", icon: Globe },
];

export function SettingsTabs({ active, onChange }: { active: SettingsTab; onChange: (t: SettingsTab) => void }) {
  return (
    <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-100/90 p-1.5 sm:grid-cols-4 dark:border-slate-700/80 dark:bg-slate-800/90">
      {TABS.map(({ id, label, icon: Icon }) => {
        const isOn = active === id;
        return (
          <button key={id} type="button" aria-selected={isOn} onClick={() => onChange(id)} className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-black transition cursor-pointer ${tabPillCls(isOn)}`}>
            <Icon size={14} className={isOn ? "text-[#d4af37]" : "text-emerald-700 dark:text-emerald-400"} />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
