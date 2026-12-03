"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X, Loader2 } from "lucide-react";
import { getHeroConfig, saveHeroConfig } from "@/lib/data/hero-config";
import { saveSection } from "@/lib/data/cms-actions";
import { HeroTemplateStrip } from "@/components/templates/HeroTemplateStrip";
import { HeroInteractiveCanvas } from "@/components/admin/hero-editor/HeroInteractiveCanvas";
import { HeroInspectorDrawer } from "@/components/admin/hero-editor/HeroInspectorDrawer";
import type { HeroPanel } from "@/components/admin/hero-editor/HeroCanvasParts";
import { SectionEditorialPreview } from "@/components/admin/pages/SectionEditorialPreview";
import { SectionStatsPreview } from "@/components/admin/pages/SectionStatsPreview";
import { SectionPillarsPreview } from "@/components/admin/pages/SectionPillarsPreview";
import type { CMSSection } from "@/types/cms";
import type { HeroConfig } from "@/types/hero-config";

interface Props { sectionType: string; label: string; pageSlug: string; section?: CMSSection; onDone: () => void; }

export function InlineSectionEditor({ sectionType, label, pageSlug, section, onDone }: Props) {
  const router = useRouter();
  const [draft, setDraft] = useState<CMSSection | null>(section || null);
  const [heroCfg, setHeroCfg] = useState<HeroConfig | null>(null);
  const [panel, setPanel] = useState<HeroPanel>("parts");
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => { if (sectionType === "hero") getHeroConfig().then(setHeroCfg); }, [sectionType]);

  const handleSave = async () => {
    setSaving(true); setErr("");
    if (sectionType === "hero" && heroCfg) {
      const { error } = await saveHeroConfig(heroCfg);
      if (error) { setErr(error); setSaving(false); return; }
    } else if (draft) {
      const res = await saveSection(draft, pageSlug);
      if (!res.ok) { setErr(res.error || "تعذر الحفظ"); setSaving(false); return; }
    }
    setSaving(false); router.refresh(); onDone();
  };

  return (
    <div className="my-4 overflow-hidden rounded-3xl border-2 border-emerald-600 bg-white shadow-2xl ring-4 ring-emerald-500/15 dark:bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#03231c] px-5 py-3 text-white">
        <span className="text-xs font-black">تعديل مباشر في نفس المكان: <span className="text-[#d4af37]">{label}</span></span>
        <div className="flex items-center gap-2"><button type="button" onClick={onDone} className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20 cursor-pointer"><X size={14} /> إلغاء</button><button disabled={saving} type="button" onClick={handleSave} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-black text-white shadow hover:bg-emerald-500 cursor-pointer">{saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />} {saving ? "جاري الحفظ..." : "حفظ التعديلات"}</button></div>
      </div>
      {err && <p className="bg-rose-50 px-5 py-2 text-xs font-black text-rose-700">{err}</p>}
      {sectionType === "hero" ? (heroCfg ? <div className="space-y-3 p-4"><HeroTemplateStrip config={heroCfg} onChange={setHeroCfg} /><div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px]"><div className="@container overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800"><HeroInteractiveCanvas config={heroCfg} onChange={setHeroCfg} onSelect={setPanel} /></div><HeroInspectorDrawer panel={panel} setPanel={setPanel} config={heroCfg} onChange={setHeroCfg} /></div></div> : <p className="py-12 text-center text-xs font-bold text-slate-500">جاري تجهيز المحرر...</p>) : draft && sectionType === "pillars" ? <SectionPillarsPreview section={draft} onChange={setDraft} /> : draft && sectionType === "statistics" ? <SectionStatsPreview section={draft} onChange={setDraft} /> : draft ? <SectionEditorialPreview section={draft} onChange={setDraft} /> : null}
    </div>
  );
}
