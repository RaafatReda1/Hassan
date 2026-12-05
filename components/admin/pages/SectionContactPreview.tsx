"use client";

import { MapPin, Phone, Mail, Globe, ShieldCheck } from "lucide-react";
import type { CMSSection } from "@/types/cms";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";
import { SectionStyleBar } from "./SectionStyleBar";

const SOCIALS = [["facebook", "فيسبوك"], ["telegram", "تيليغرام"], ["youtube", "يوتيوب"], ["x", "إكس (X)"]] as const;

export function SectionContactPreview({ section, onChange }: { section: CMSSection; onChange: (n: CMSSection) => void }) {
  const { className, style, isLight, templateId } = resolveSectionAppearance(section.styles);
  const c = section.content || {};
  const patch = (k: string, v: string) => onChange({ ...section, content: { ...c, [k]: v } });

  return (
    <div>
      <SectionStyleBar bg={section.styles?.background || "#ffffff"} isLight={isLight} template={templateId} onChangeBg={(background, light) => onChange({ ...section, styles: { ...section.styles, background, isLight: light } })} onSelectTemplate={(tpl) => onChange({ ...section, styles: { ...section.styles, template: tpl.id, background: tpl.defaultBg || "", isLight: tpl.defaultLight } })} />
      <div className="p-4 sm:p-6">
        <div style={style} className={`${className} p-6 space-y-5`}>
          <div className="border-b border-slate-200/50 pb-4 space-y-1">
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600"><ShieldCheck size={14} /><InlineEditableText value={c.badge || "المكتب الإعلامي وديوان الأمانة العامة"} onChange={(v) => patch("badge", v)} /></span>
            <InlineEditableText value={c.name || "حسن الفرحات الجنيدي"} onChange={(v) => patch("name", v)} className="block text-xl font-black" />
            <InlineEditableText value={c.role || "الأمين العام لرئاسة الإمارة الجنيدية في العراق"} onChange={(v) => patch("role", v)} className="block text-xs font-bold opacity-75" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-500/10 p-3"><span className="inline-flex items-center gap-1 text-[11px] font-bold"><MapPin size={12} /> الموقع</span><InlineEditableText value={c.address || "العراق - الأنبار - قضاء البغدادية"} onChange={(v) => patch("address", v)} className="mt-1 block text-xs font-black" /></div>
            <div className="rounded-2xl bg-slate-500/10 p-3"><span className="inline-flex items-center gap-1 text-[11px] font-bold"><Phone size={12} /> الهاتف</span><InlineEditableText value={c.phone || ""} placeholder="أضف رقم الهاتف..." onChange={(v) => patch("phone", v)} className="mt-1 block text-xs font-black" /></div>
            <div className="rounded-2xl bg-slate-500/10 p-3"><span className="inline-flex items-center gap-1 text-[11px] font-bold"><Mail size={12} /> البريد</span><InlineEditableText value={c.email || ""} placeholder="أضف البريد الإلكتروني..." onChange={(v) => patch("email", v)} className="mt-1 block text-xs font-black" /></div>
          </div>
          <InlineEditableText multiline value={c.note || ""} placeholder="أضف ملاحظة أو عبارة ترحيبية للتواصل..." onChange={(v) => patch("note", v)} className="block text-xs leading-relaxed opacity-85" />
          <div className="space-y-2 border-t border-slate-200/50 pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-black"><Globe size={13} /> روابط الحسابات الرسمية</span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SOCIALS.map(([k, l]) => <input key={k} dir="ltr" value={c[k] || ""} onChange={(e) => patch(k, e.target.value)} placeholder={`https://... (${l})`} className="h-8 rounded-xl border border-slate-300/80 bg-white px-3 text-[11px] text-slate-900" />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
