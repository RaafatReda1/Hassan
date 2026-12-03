"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import type { CMSSection } from "@/types/cms";
import { DEFAULT_PILLARS_DATA, type PillarData } from "@/components/home/pillars/data";
import { renderPillarIcon } from "@/components/home/pillars/pillar-icons";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";
import { SectionStyleBar } from "./SectionStyleBar";
import { IconPickerPopover } from "./IconPickerPopover";

interface Props { section: CMSSection; onChange: (next: CMSSection) => void; }

export function SectionPillarsPreview({ section, onChange }: Props) {
  const [openIconIdx, setOpenIconIdx] = useState<number | null>(null);
  const bg = section.styles?.background || "#fafbfc";
  const isLight = Boolean(section.styles?.isLight);
  const c = section.content || {};
  const items: PillarData[] = Array.isArray(c.items) && c.items.length > 0 ? c.items : DEFAULT_PILLARS_DATA;

  const setItems = (nextItems: PillarData[]) => onChange({ ...section, content: { ...c, items: nextItems } });
  const patchItem = (idx: number, key: keyof PillarData, val: string) => setItems(items.map((it, i) => (i === idx ? { ...it, [key]: val } : it)));
  const addItem = () => setItems([...items, { number: `0${items.length + 1}`, title: "قطاع قيادي جديد", subtitle: "الأمانة العامة", description: "اضغط هنا لكتابة وصف القطاع والمهام...", href: "/clan", badge: "قسم جديد", iconKey: "star" }]);

  return (
    <div onClick={() => setOpenIconIdx(null)}>
      <SectionStyleBar bg={bg} isLight={isLight} onChangeBg={(background, light) => onChange({ ...section, styles: { ...section.styles, background, isLight: light } })} />
      <div style={{ backgroundColor: bg }} className={`p-6 sm:p-8 space-y-6 transition-colors ${isLight ? "text-white" : "text-slate-900"}`}>
        <div className="space-y-1.5 text-center">
          <InlineEditableText value={c.badge || "الركائز والمهام"} onChange={(badge) => onChange({ ...section, content: { ...c, badge } })} className={`text-xs font-extrabold ${isLight ? "text-emerald-300" : "text-emerald-800"}`} />
          <InlineEditableText value={c.title || "المسؤوليات والقطاعات القيادية"} onChange={(title) => onChange({ ...section, title, content: { ...c, title } })} className="block text-2xl font-black sm:text-3xl" />
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item, idx) => (
            <div key={idx} className={`group relative rounded-3xl border p-6 shadow-xs space-y-3 ${isLight ? "border-white/20 bg-white/10" : "border-slate-200 bg-white"}`}>
              {items.length > 1 && <button type="button" onClick={() => setItems(items.filter((_, i) => i !== idx))} title="حذف البطاقة" className="absolute top-3 end-3 rounded-full bg-rose-600 p-1 text-white opacity-0 shadow transition group-hover:opacity-100 cursor-pointer"><X size={12} /></button>}
              <div className="relative flex items-center justify-between">
                <button type="button" onClick={(e) => { e.stopPropagation(); setOpenIconIdx(openIconIdx === idx ? null : idx); }} title="اضغط لتغيير الأيقونة" className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-emerald-200 bg-emerald-50 text-emerald-800 transition hover:scale-105 hover:border-emerald-600 cursor-pointer">
                  {renderPillarIcon(item.iconKey, "h-5 w-5")}
                </button>
                {openIconIdx === idx && <IconPickerPopover selected={item.iconKey} onPick={(k) => { patchItem(idx, "iconKey", k); setOpenIconIdx(null); }} onClose={() => setOpenIconIdx(null)} />}
                <InlineEditableText value={item.badge} onChange={(v) => patchItem(idx, "badge", v)} className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-800" />
              </div>
              <InlineEditableText value={item.title} onChange={(v) => patchItem(idx, "title", v)} className="block text-xl font-black" />
              <InlineEditableText value={item.subtitle} onChange={(v) => patchItem(idx, "subtitle", v)} className={`block text-xs font-bold ${isLight ? "text-emerald-300" : "text-emerald-800"}`} />
              <InlineEditableText multiline value={item.description} onChange={(v) => patchItem(idx, "description", v)} className={`block text-xs leading-relaxed ${isLight ? "text-white/85" : "text-slate-600"}`} />
            </div>
          ))}
        </div>
        <button type="button" onClick={addItem} className="mx-auto flex items-center gap-1.5 rounded-xl border border-dashed border-emerald-500/60 px-4 py-2 text-xs font-black text-emerald-800 hover:bg-emerald-500/10 cursor-pointer"><Plus size={14} /> إضافة بطاقة قطاع جديدة</button>
      </div>
    </div>
  );
}
