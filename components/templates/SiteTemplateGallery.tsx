"use client";

import { useEffect, useState } from "react";
import { LayoutTemplate, Check, Loader2 } from "lucide-react";
import { SITE_TEMPLATES, applySiteTemplateToDom, type SiteTemplate } from "@/lib/templates/site-templates";
import { fetchActiveSiteTemplate, saveSiteTemplate } from "@/lib/data/site-template";
import { SiteTemplateCard } from "./SiteTemplateCard";

interface Props { onApplied?: (tpl: SiteTemplate) => void; compact?: boolean; }

export function SiteTemplateGallery({ onApplied, compact }: Props) {
  const [selected, setSelected] = useState<SiteTemplate>(SITE_TEMPLATES[0]);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => { fetchActiveSiteTemplate().then(setSelected); }, []);

  const handlePick = (tpl: SiteTemplate) => {
    setSelected(tpl);
    applySiteTemplateToDom(tpl);
    setSavedMsg("");
    onApplied?.(tpl);
  };

  const handleSave = async () => {
    setSaving(true);
    const res = await saveSiteTemplate(selected);
    setSaving(false);
    setSavedMsg(res.ok ? "تم اعتماد قالب المظهر العام في كامل الموقع!" : `تعذر الحفظ: ${res.error}`);
  };

  return (
    <div className="space-y-3 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <LayoutTemplate size={16} className="text-[#d4af37]" />
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white">قوالب المظهر العام للموقع</h3>
            <p className="text-[11px] text-slate-500">اختر قالباً للمعاينة الفورية ثم اضغط اعتماد لحفظه في كامل التطبيق</p>
          </div>
        </div>
        <button disabled={saving} type="button" onClick={handleSave} className="inline-flex items-center gap-1.5 rounded-xl bg-[#03231c] px-4 py-2 text-xs font-black text-white shadow hover:bg-emerald-900 disabled:opacity-50 cursor-pointer">
          {saving ? <Loader2 size={13} className="animate-spin text-[#d4af37]" /> : <Check size={13} className="text-[#d4af37]" />}
          <span>{saving ? "جاري الاعتماد..." : "اعتماد وحفظ القالب"}</span>
        </button>
      </div>
      {savedMsg && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">{savedMsg}</p>}
      <div className={`grid gap-2.5 ${compact ? "grid-cols-2 sm:grid-cols-5" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
        {SITE_TEMPLATES.map((tpl) => <SiteTemplateCard key={tpl.id} tpl={tpl} active={selected.id === tpl.id} onPick={handlePick} compact={compact} />)}
      </div>
    </div>
  );
}
