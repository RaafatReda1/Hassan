import type { CMSSection } from "@/types/cms";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";

export function ContactHeader({ section }: { section?: CMSSection }) {
  const c = section?.content || {};
  const hasStyled = Boolean(section?.styles?.background || (section?.styles?.template && section.styles.template !== "classic"));
  const { className, style, isLight } = resolveSectionAppearance(section?.styles);

  return (
    <header id={section ? `section-${section.section_type}-${section.id}` : undefined} style={hasStyled ? style : undefined} className={hasStyled ? `${className} mb-8 p-6` : "mb-8 border-b border-slate-200 pb-6 dark:border-slate-800"}>
      {c.badge && <span className={`text-xs font-bold uppercase tracking-widest ${isLight ? "text-[#d4af37]" : "text-emerald-800 dark:text-emerald-400"}`}>{c.badge}</span>}
      <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">{c.title || "تواصل معنا"}</h1>
      <p className={`mt-2 text-base ${isLight ? "text-white/85" : "text-slate-600 dark:text-slate-400"}`}>
        {c.description || "قنوات الاتصال المباشرة مع مكتب الأمين العام حسن الفرحات الجنيدي"}
      </p>
    </header>
  );
}
