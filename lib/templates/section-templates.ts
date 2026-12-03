import type { CSSProperties } from "react";

export type SectionTemplateId = "classic" | "royal-dark" | "luxury-glass" | "golden-frame" | "editorial-split" | "elevated-modern";

export interface SectionTemplate {
  id: SectionTemplateId; name: string; desc: string; defaultBg?: string;
  defaultLight: boolean; previewBg: string; previewBorder: string; previewAccent: string;
}

export const SECTION_TEMPLATES: SectionTemplate[] = [
  { id: "classic", name: "الكلاسيكي الرسمي", desc: "إطار متوازن وخلفية نظيفة", defaultLight: false, previewBg: "#ffffff", previewBorder: "#e2e8f0", previewAccent: "#047857" },
  { id: "royal-dark", name: "الملكي الداكن", desc: "خلفية بلون الهوية ونص أبيض ذهبي", defaultBg: "#03231c", defaultLight: true, previewBg: "#03231c", previewBorder: "#d4af37", previewAccent: "#d4af37" },
  { id: "luxury-glass", name: "الزجاجي الفاخر", desc: "شفافية ناعمة وإضاءة ذهبية", defaultLight: false, previewBg: "#f0fdf4", previewBorder: "#d4af37", previewAccent: "#059669" },
  { id: "golden-frame", name: "الإطار الذهبي", desc: "تأطير تراثي بحدود ذهبية بارزة", defaultBg: "#fffdf7", defaultLight: false, previewBg: "#fffbeb", previewBorder: "#d4af37", previewAccent: "#b45309" },
  { id: "editorial-split", name: "التحريري المميز", desc: "شريط جانبي سميك بطابع المجلات", defaultLight: false, previewBg: "#f8fafc", previewBorder: "#03231c", previewAccent: "#03231c" },
  { id: "elevated-modern", name: "العصري العائم", desc: "بطاقة بارزة بظل ناعم وزوايا كبيرة", defaultLight: false, previewBg: "#ffffff", previewBorder: "#cbd5e1", previewAccent: "#0f172a" },
];

export function resolveSectionAppearance(styles?: Record<string, any>): { className: string; style: CSSProperties; isLight: boolean; templateId: SectionTemplateId } {
  const tpl = (styles?.template as SectionTemplateId) || "classic";
  const isLight = styles?.isLight !== undefined ? Boolean(styles.isLight) : tpl === "royal-dark";
  const bg = styles?.background as string | undefined;
  const base = `scroll-mt-24 transition-all target:ring-4 target:ring-emerald-500/60 ${isLight ? "text-white" : "text-slate-900 dark:text-white"}`;
  const style: CSSProperties = { borderRadius: "var(--site-radius, 24px)" };

  if (tpl === "royal-dark") {
    style.background = bg || "linear-gradient(135deg, var(--site-primary, #03231c), #063b2f)";
    style.borderColor = "color-mix(in srgb, var(--site-secondary, #d4af37) 45%, transparent)";
    return { className: `${base} border-2 shadow-xl`, style, isLight, templateId: tpl };
  }
  if (tpl === "luxury-glass") {
    if (bg) style.backgroundColor = bg;
    return { className: `${base} border border-[#d4af37]/35 bg-white/75 shadow-lg backdrop-blur-md dark:bg-slate-900/65`, style, isLight, templateId: tpl };
  }
  if (tpl === "golden-frame") {
    style.backgroundColor = bg || "#fffdf7";
    style.borderColor = "var(--site-secondary, #d4af37)";
    return { className: `${base} border-2 ring-4 ring-[#d4af37]/15 shadow-md dark:bg-slate-900/80`, style, isLight, templateId: tpl };
  }
  if (tpl === "editorial-split") {
    if (bg) style.backgroundColor = bg;
    style.borderInlineStartColor = "var(--site-primary, #03231c)";
    return { className: `${base} border border-slate-200/80 border-s-[6px] bg-slate-50/80 shadow-xs dark:border-slate-800 dark:bg-slate-900/70`, style, isLight, templateId: tpl };
  }
  if (bg) style.backgroundColor = bg;
  const modern = tpl === "elevated-modern" ? "border border-slate-200/60 bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-900/5 dark:border-slate-800 dark:bg-slate-900" : "border border-slate-200/80 bg-white/95 shadow-xs dark:border-slate-800 dark:bg-slate-900/70";
  return { className: `${base} ${modern}`, style, isLight, templateId: tpl };
}
