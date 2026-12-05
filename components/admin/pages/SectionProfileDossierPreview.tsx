"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { CMSSection } from "@/types/cms";
import { DEFAULT_PROFILE_DOSSIER } from "@/lib/data/cms-profile-defaults";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";
import { SectionStyleBar } from "./SectionStyleBar";

const FACTS = [
  ["birthLabel", "birthValue"],
  ["locationLabel", "locationValue"],
  ["rankLabel", "rankValue"],
  ["entityLabel", "entityValue"],
] as const;

export function SectionProfileDossierPreview({ section, onChange }: { section: CMSSection; onChange: (n: CMSSection) => void }) {
  const [editImg, setEditImg] = useState(false);
  const { className, style, isLight, templateId } = resolveSectionAppearance(section.styles);
  const c = { ...DEFAULT_PROFILE_DOSSIER, ...(section.content || {}) };
  const patch = (k: string, v: string) => onChange({ ...section, content: { ...c, [k]: v } });

  return (
    <div>
      <SectionStyleBar bg={section.styles?.background || "#fafbfc"} isLight={isLight} template={templateId} onChangeBg={(background, light) => onChange({ ...section, styles: { ...section.styles, background, isLight: light } })} onSelectTemplate={(tpl) => onChange({ ...section, styles: { ...section.styles, template: tpl.id, background: tpl.defaultBg || "", isLight: tpl.defaultLight } })} />
      <div className="p-4 sm:p-6">
        <div style={style} className={`${className} p-5 space-y-4`}>
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-emerald-200/50 bg-gradient-to-br from-[#03231c] to-[#063b2f] p-6 text-white sm:flex-row">
            <div onClick={() => setEditImg(!editImg)} title="اضغط لتغيير الصورة" className="relative h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-full border-2 border-[#d4af37] bg-white/10 hover:opacity-85">
              <img src={c.img_url || "/NewHero.png"} alt={c.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex-1 space-y-1.5 text-center sm:text-start">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/40 bg-white/10 px-2.5 py-0.5 text-[11px] font-black text-[#d4af37]"><ShieldCheck size={12} /><InlineEditableText value={c.badge} onChange={(v) => patch("badge", v)} /></span>
              <InlineEditableText value={c.name} onChange={(v) => patch("name", v)} className="block text-xl font-black sm:text-2xl" />
              <InlineEditableText value={c.englishName} onChange={(v) => patch("englishName", v)} className="block text-xs text-emerald-200" />
              <InlineEditableText value={c.profession} onChange={(v) => patch("profession", v)} className="block text-xs font-bold text-white/90" />
            </div>
          </div>
          {editImg && <div className="rounded-2xl bg-white p-3 text-slate-900 shadow-lg"><ImageDropzone label="الصورة الشخصية الرسمية" value={c.img_url || ""} onChange={(url) => { patch("img_url", url); setEditImg(false); }} /></div>}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FACTS.map(([lk, vk]) => (
              <div key={lk} className={`rounded-2xl border p-3.5 ${isLight ? "border-white/20 bg-white/10" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}>
                <InlineEditableText value={c[lk]} onChange={(v) => patch(lk, v)} className={`block text-[11px] font-bold ${isLight ? "text-[#d4af37]" : "text-slate-500"}`} />
                <InlineEditableText value={c[vk]} onChange={(v) => patch(vk, v)} className="mt-1 block text-xs font-black" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
