"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import type { HeroConfig } from "@/types/hero-config";
import { saveHeroConfig } from "@/lib/data/hero-config";
import { BrowserPreviewFrame } from "@/components/admin/shared/BrowserPreviewFrame";
import { HeroInteractiveCanvas } from "./HeroInteractiveCanvas";
import { HeroInspectorDrawer } from "./HeroInspectorDrawer";
import type { HeroPanel } from "./HeroCanvasParts";

export function HeroEditor({ initialConfig }: { initialConfig: HeroConfig }) {
  const [config, setConfig] = useState<HeroConfig>(initialConfig);
  const [panel, setPanel] = useState<HeroPanel>("parts");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSave = async () => {
    setSaving(true);
    const { error } = await saveHeroConfig(config);
    setMsg(error ? `تعذر الحفظ: ${error}` : "تم الحفظ ونشر التعديلات على الموقع بنجاح!");
    setSaving(false);
    setTimeout(() => setMsg(""), 3500);
  };

  const saveBtn = (
    <button disabled={saving} type="button" onClick={handleSave} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-5 py-2 text-xs font-black text-white shadow-sm hover:bg-emerald-800 disabled:opacity-50 cursor-pointer">
      {saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
      <span>{saving ? "جاري الحفظ..." : "حفظ ونشر"}</span>
    </button>
  );

  return (
    <div className="space-y-3">
      {msg && <p className="rounded-2xl bg-emerald-50 px-4 py-2.5 text-xs font-black text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">{msg}</p>}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_330px]">
        <BrowserPreviewFrame urlPath="/" actions={saveBtn}>
          <HeroInteractiveCanvas config={config} onChange={setConfig} onSelect={setPanel} />
        </BrowserPreviewFrame>
        <HeroInspectorDrawer panel={panel} setPanel={setPanel} config={config} onChange={setConfig} />
      </div>
    </div>
  );
}
