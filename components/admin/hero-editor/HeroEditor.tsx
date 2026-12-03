"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, ExternalLink } from "lucide-react";
import type { HeroConfig } from "@/types/hero-config";
import { getHeroConfig, saveHeroConfig } from "@/lib/data/hero-config";
import { BrowserPreviewFrame } from "@/components/admin/shared/BrowserPreviewFrame";
import { HeroTemplateStrip } from "@/components/templates/HeroTemplateStrip";
import { HeroInteractiveCanvas } from "./HeroInteractiveCanvas";
import { HeroInspectorDrawer } from "./HeroInspectorDrawer";
import type { HeroPanel } from "./HeroCanvasParts";

export function HeroEditor({ initialConfig }: { initialConfig: HeroConfig }) {
  const [config, setConfig] = useState<HeroConfig>(initialConfig);
  const [panel, setPanel] = useState<HeroPanel>("parts");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => { getHeroConfig().then((live) => setConfig(live)); }, []);

  const handleSave = async () => {
    setSaving(true);
    const { error } = await saveHeroConfig(config);
    setStatus(error ? { ok: false, msg: `تعذر الحفظ: ${error}` } : { ok: true, msg: "تم الحفظ ونشر التعديلات على الموقع بنجاح!" });
    setSaving(false);
  };

  const actions = (
    <div className="flex items-center gap-1.5">
      <a href="/#section-hero" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] font-bold text-slate-700 hover:border-emerald-500 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"><ExternalLink size={12} /> عرض بالموقع</a>
      <button disabled={saving} type="button" onClick={handleSave} className="inline-flex items-center gap-1.5 rounded-xl bg-[#03231c] px-5 py-2 text-xs font-black text-white shadow-sm hover:bg-emerald-900 disabled:opacity-50 cursor-pointer">{saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} className="text-[#d4af37]" />} {saving ? "جاري الحفظ..." : "حفظ ونشر"}</button>
    </div>
  );

  return (
    <div className="space-y-3">
      {status && <p className={`rounded-2xl px-4 py-2.5 text-xs font-black ${status.ok ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-rose-50 text-rose-700"}`}>{status.msg}</p>}
      <HeroTemplateStrip config={config} onChange={setConfig} />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_330px]">
        <BrowserPreviewFrame urlPath="/#section-hero" actions={actions}>
          <HeroInteractiveCanvas config={config} onChange={setConfig} onSelect={setPanel} />
        </BrowserPreviewFrame>
        <HeroInspectorDrawer panel={panel} setPanel={setPanel} config={config} onChange={setConfig} />
      </div>
    </div>
  );
}
