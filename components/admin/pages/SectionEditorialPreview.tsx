"use client";

import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import type { CMSSection } from "@/types/cms";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";
import { ImageDropzone } from "@/components/admin/shared/ImageDropzone";
import { SmartImage } from "@/components/ui/SmartImage";
import { SectionStyleBar } from "./SectionStyleBar";

export function SectionEditorialPreview({ section, onChange }: { section: CMSSection; onChange: (next: CMSSection) => void }) {
  const [editImg, setEditImg] = useState(false);
  const { className, style, isLight, templateId } = resolveSectionAppearance(section.styles);
  const bg = section.styles?.background || "#ffffff";
  const c = section.content || {};
  const patch = (key: string, val: string) => onChange({ ...section, content: { ...c, [key]: val } });

  return (
    <div>
      <SectionStyleBar
        bg={bg} isLight={isLight} template={templateId}
        onChangeBg={(background, light) => onChange({ ...section, styles: { ...section.styles, background, isLight: light } })}
        onSelectTemplate={(tpl) => onChange({ ...section, styles: { ...section.styles, template: tpl.id, background: tpl.defaultBg || "", isLight: tpl.defaultLight } })}
      />
      <div className="p-4 sm:p-6">
        <div style={style} className={`${className} p-8 sm:p-10 space-y-6`}>
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <InlineEditableText value={c.badge || section.title || "عنوان فرعي"} onChange={(v) => patch("badge", v)} className={`text-xs font-extrabold uppercase tracking-wider ${isLight ? "text-[#d4af37]" : "text-emerald-700"}`} />
            <InlineEditableText value={c.title || ""} onChange={(v) => patch("title", v)} placeholder="اضغط لتعديل العنوان الكبير..." className="block text-2xl font-black sm:text-3xl" />
            <InlineEditableText multiline value={c.description || c.text || c.bio || ""} onChange={(v) => onChange({ ...section, content: { ...c, description: v, text: v } })} placeholder="اضغط هنا لكتابة وصف وتفاصيل القسم..." className={`block text-sm leading-relaxed ${isLight ? "text-white/85" : "text-slate-600 dark:text-slate-300"}`} />
          </div>
          <div className="mx-auto max-w-xl">
            {editImg ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-slate-900 shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"><ImageDropzone label="صورة القسم (اختياري)" value={c.image || ""} onChange={(url) => { patch("image", url); setEditImg(false); }} /></div>
            ) : c.image ? (
              <div onClick={() => setEditImg(true)} className="group relative cursor-pointer overflow-hidden rounded-2xl border-2 border-transparent hover:border-dashed hover:border-emerald-500">
                <SmartImage src={c.image} alt={c.title || "صورة القسم"} className="h-64 w-full" />
                <span className="absolute bottom-3 end-3 z-20 rounded-xl bg-slate-950/80 px-3 py-1 text-xs font-bold text-white">اضغط لتغيير الصورة</span>
              </div>
            ) : (
              <button type="button" onClick={() => setEditImg(true)} className="mx-auto flex items-center gap-2 rounded-xl border border-dashed border-emerald-500/60 px-4 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-500/10 cursor-pointer"><ImageIcon size={15} /> إضافة صورة لهذا القسم (اختياري)</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
