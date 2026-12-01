"use client";

import { Type, Palette, SlidersHorizontal, LayoutTemplate } from "lucide-react";
import type { HeroConfig } from "@/types/hero-config";
import type { HeroPanel } from "./HeroCanvasParts";
import { HeroTabTexts } from "./HeroTabTexts";
import { HeroTabBackground } from "./HeroTabBackground";
import { HeroTabMediaCta } from "./HeroTabMediaCta";
import { HeroTabLayout } from "./HeroTabLayout";

const PANELS: { id: HeroPanel; label: string; icon: typeof Type }[] = [
  { id: "bg", label: "الغلاف", icon: Palette },
  { id: "media", label: "الصورة والأزرار", icon: SlidersHorizontal },
  { id: "layout", label: "الترتيب", icon: LayoutTemplate },
  { id: "texts", label: "النصوص", icon: Type },
];

interface Props {
  panel: HeroPanel;
  setPanel: (p: HeroPanel) => void;
  config: HeroConfig;
  onChange: (n: HeroConfig) => void;
}

export function HeroInspectorDrawer({ panel, setPanel, config, onChange }: Props) {
  return (
    <aside className="flex flex-col rounded-3xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 space-y-4">
      <div className="space-y-1 border-b border-slate-100 pb-3 dark:border-slate-800">
        <p className="text-xs font-black text-slate-900 dark:text-white">خصائص العنصر المحدد</p>
        <p className="text-[11px] text-slate-500">اضغط على أي نص أو صورة في المعاينة لتعديله مباشرة، أو اختر من هنا:</p>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {PANELS.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" onClick={() => setPanel(id)} className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-[11px] font-black transition cursor-pointer ${panel === id ? "bg-emerald-700 text-white shadow-xs" : "bg-slate-100 text-slate-700 hover:bg-emerald-50 dark:bg-slate-800 dark:text-slate-200"}`}>
            <Icon size={13} /> <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="flex-1">
        {panel === "bg" && <HeroTabBackground config={config} onChange={onChange} />}
        {panel === "media" && <HeroTabMediaCta config={config} onChange={onChange} />}
        {panel === "layout" && <HeroTabLayout config={config} onChange={onChange} />}
        {panel === "texts" && <HeroTabTexts config={config} onChange={onChange} />}
      </div>
    </aside>
  );
}
