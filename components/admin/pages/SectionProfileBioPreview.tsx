"use client";

import { Plus, X } from "lucide-react";
import type { CMSSection } from "@/types/cms";
import { DEFAULT_PROFILE_BIO, DEFAULT_PROFILE_CHAPTERS, type ProfileChapter } from "@/lib/data/cms-profile-defaults";
import { PROFILE_FAQ_ITEMS } from "@/components/profile/faq-data";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";
import { SectionStyleBar } from "./SectionStyleBar";
import { SectionFaqListEditor } from "./SectionFaqListEditor";

export function SectionProfileBioPreview({ section, onChange }: { section: CMSSection; onChange: (n: CMSSection) => void }) {
  const { className, style, isLight, templateId } = resolveSectionAppearance(section.styles);
  const c = { ...DEFAULT_PROFILE_BIO, ...(section.content || {}) };
  const chapters: ProfileChapter[] = Array.isArray(c.chapters) && c.chapters.length > 0 ? c.chapters : DEFAULT_PROFILE_CHAPTERS;
  const faqs = Array.isArray(c.faqs) && c.faqs.length > 0 ? c.faqs : PROFILE_FAQ_ITEMS;
  const patch = (next: Record<string, any>) => onChange({ ...section, content: { ...c, ...next } });
  const patchCh = (i: number, k: keyof ProfileChapter, v: string) => patch({ chapters: chapters.map((ch, idx) => (idx === i ? { ...ch, [k]: v } : ch)) });

  return (
    <div>
      <SectionStyleBar bg={section.styles?.background || "#fafbfc"} isLight={isLight} template={templateId} onChangeBg={(background, light) => onChange({ ...section, styles: { ...section.styles, background, isLight: light } })} onSelectTemplate={(tpl) => onChange({ ...section, styles: { ...section.styles, template: tpl.id, background: tpl.defaultBg || "", isLight: tpl.defaultLight } })} />
      <div className="p-4 sm:p-6">
        <div style={style} className={`${className} p-5 space-y-5`}>
          <div className={`rounded-2xl border p-5 space-y-2 ${isLight ? "border-white/20 bg-white/10" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}>
            <InlineEditableText value={c.bioHeading} onChange={(bioHeading) => patch({ bioHeading })} className="block text-base font-black" />
            <InlineEditableText multiline value={c.bio} onChange={(bio) => patch({ bio })} className={`block text-xs leading-loose ${isLight ? "text-white/85" : "text-slate-600 dark:text-slate-300"}`} />
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {chapters.map((ch, idx) => (
              <div key={idx} className={`group relative rounded-2xl border p-4 space-y-1.5 ${isLight ? "border-white/20 bg-white/10" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}>
                {chapters.length > 1 && <button type="button" onClick={() => patch({ chapters: chapters.filter((_, i) => i !== idx) })} className="absolute top-2 end-2 rounded-full bg-rose-600 p-1 text-white opacity-0 transition group-hover:opacity-100 cursor-pointer"><X size={11} /></button>}
                <InlineEditableText value={ch.title} onChange={(v) => patchCh(idx, "title", v)} className="block text-xs font-black" />
                <InlineEditableText multiline value={ch.text} onChange={(v) => patchCh(idx, "text", v)} className={`block text-[11px] leading-relaxed ${isLight ? "text-white/80" : "text-slate-600 dark:text-slate-300"}`} />
              </div>
            ))}
          </div>
          <button type="button" onClick={() => patch({ chapters: [...chapters, { iconKey: "book", title: "محطة جديدة في المسيرة", text: "اضغط هنا لكتابة تفاصيل هذه المرحلة..." }] })} className="inline-flex items-center gap-1 rounded-xl border border-dashed border-emerald-500/60 px-3 py-1.5 text-[11px] font-black text-emerald-700 hover:bg-emerald-500/10 cursor-pointer"><Plus size={12} /> إضافة فصل جديد</button>
          <SectionFaqListEditor heading={c.faqHeading} faqs={faqs} isLight={isLight} onHeading={(faqHeading) => patch({ faqHeading })} onChange={(nextFaqs) => patch({ faqs: nextFaqs })} />
        </div>
      </div>
    </div>
  );
}
