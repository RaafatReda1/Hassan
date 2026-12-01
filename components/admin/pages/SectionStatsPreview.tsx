"use client";

import type { CMSSection } from "@/types/cms";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";
import { SectionStyleBar } from "./SectionStyleBar";

interface Props {
  section: CMSSection;
  onChange: (next: CMSSection) => void;
}

export function SectionStatsPreview({ section, onChange }: Props) {
  const bg = section.styles?.background || "#fafbfc";
  const isLight = Boolean(section.styles?.isLight);
  const c = section.content || {};

  const cards = [
    { key: "birth_year", label: "سنة الميلاد", val: String(c.birth_year || "1991") },
    { key: "location", label: "المنطقة", val: String(c.location || "العراق - البغدادية") },
    { key: "rank", label: "المقام العشائري", val: String(c.rank || "الأمانة العامة") },
    { key: "diwan", label: "الديوان", val: String(c.diwan || "رئاسة الإمارة الجنيدية") },
  ];

  const patch = (key: string, val: string) => onChange({ ...section, content: { ...c, [key]: val } });

  return (
    <div>
      <SectionStyleBar bg={bg} isLight={isLight} onChangeBg={(background, light) => onChange({ ...section, styles: { ...section.styles, background, isLight: light } })} />
      <div style={{ backgroundColor: bg }} className={`p-8 space-y-6 transition-colors ${isLight ? "text-white" : "text-slate-900"}`}>
        <div className="text-center">
          <InlineEditableText value={section.title || "المقام والرتب العشائرية"} onChange={(title) => onChange({ ...section, title })} className="text-2xl font-black" />
          <p className={`mt-1 text-xs ${isLight ? "text-white/75" : "text-slate-500"}`}>اضغط على أي رقم أو بطاقة أدناه لتعديلها مباشرة</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {cards.map((card) => (
            <div key={card.key} className={`rounded-2xl border p-4 shadow-2xs ${isLight ? "border-white/20 bg-white/10" : "border-slate-200 bg-white"}`}>
              <span className={`block text-xs font-bold ${isLight ? "text-emerald-300" : "text-emerald-800"}`}>{card.label}</span>
              <InlineEditableText value={card.val} onChange={(v) => patch(card.key, v)} className="mt-1.5 block text-base font-black" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
