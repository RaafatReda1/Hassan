"use client";

import { SlidersHorizontal, Palette, LayoutTemplate } from "lucide-react";
import { tabPillCls } from "@/lib/utils/ui-selection";
import type { HeroConfig } from "@/types/hero-config";
import type { HeroPanel } from "./HeroCanvasParts";
import { HeroTabParts } from "./HeroTabParts";
import { HeroTabBackground } from "./HeroTabBackground";
import { HeroTabLayout } from "./HeroTabLayout";

const PANELS: { id: HeroPanel; label: string; icon: typeof Palette }[] = [
  { id: "parts", label: "العناصر", icon: SlidersHorizontal },
  { id: "bg", label: "الغلاف", icon: Palette },
  { id: "layout", label: "الترتيب", icon: LayoutTemplate },
];

interface Props {
  panel: HeroPanel;
  setPanel: (p: HeroPanel) => void;
  config: HeroConfig;
  onChange: (n: HeroConfig) => void;
}

export function HeroInspectorDrawer({ panel, setPanel, config, onChange }: Props) {
  return (
    <aside className="flex flex-col space-y-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-100 p-1 dark:border-slate-700/80 dark:bg-slate-800/90">
        {PANELS.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" aria-selected={panel === id} onClick={() => setPanel(id)} className={`flex items-center justify-center gap-1 rounded-xl py-2 text-xs font-black transition cursor-pointer ${tabPillCls(panel === id)}`}>
            <Icon size={14} /> <span>{label}</span>
          </button>
        ))}
      </div>
      <div className="max-h-[520px] overflow-y-auto pe-0.5">
        {panel === "parts" && <HeroTabParts config={config} onChange={onChange} />}
        {panel === "bg" && <HeroTabBackground config={config} onChange={onChange} />}
        {panel === "layout" && <HeroTabLayout config={config} onChange={onChange} />}
      </div>
    </aside>
  );
}
