"use client";

import { Plus, X, HelpCircle } from "lucide-react";
import type { FaqItem } from "@/lib/seo/schemas/pages";
import { InlineEditableText } from "@/components/admin/shared/InlineEditableText";

interface Props {
  heading: string;
  faqs: FaqItem[];
  isLight: boolean;
  onHeading: (v: string) => void;
  onChange: (next: FaqItem[]) => void;
}

export function SectionFaqListEditor({ heading, faqs, isLight, onHeading, onChange }: Props) {
  const patch = (i: number, k: keyof FaqItem, v: string) => onChange(faqs.map((f, idx) => (idx === i ? { ...f, [k]: v } : f)));
  const add = () => onChange([...faqs, { question: "سؤال تعريفي جديد؟", answer: "اضغط هنا لكتابة الإجابة الرسمية..." }]);

  return (
    <div className={`rounded-2xl border p-5 space-y-4 ${isLight ? "border-white/20 bg-white/10" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}>
      <div className="flex items-center gap-2 font-black text-base">
        <HelpCircle size={18} className="text-[#d4af37]" />
        <InlineEditableText value={heading} onChange={onHeading} />
      </div>
      <div className="divide-y divide-slate-200/60 dark:divide-slate-800 space-y-3">
        {faqs.map((f, idx) => (
          <div key={idx} className="group relative pt-3 first:pt-0 space-y-1">
            {faqs.length > 1 && <button type="button" onClick={() => onChange(faqs.filter((_, i) => i !== idx))} className="absolute top-3 end-0 rounded-full bg-rose-600 p-1 text-white opacity-0 transition group-hover:opacity-100 cursor-pointer"><X size={11} /></button>}
            <InlineEditableText value={f.question} onChange={(v) => patch(idx, "question", v)} className="block text-xs font-black" />
            <InlineEditableText multiline value={f.answer} onChange={(v) => patch(idx, "answer", v)} className={`block text-xs leading-relaxed ${isLight ? "text-white/80" : "text-slate-600 dark:text-slate-300"}`} />
          </div>
        ))}
      </div>
      <button type="button" onClick={add} className="inline-flex items-center gap-1 rounded-xl border border-dashed border-emerald-500/60 px-3 py-1.5 text-[11px] font-black text-emerald-700 hover:bg-emerald-500/10 cursor-pointer"><Plus size={12} /> إضافة سؤال جديد</button>
    </div>
  );
}
