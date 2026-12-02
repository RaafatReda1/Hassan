import type { CMSSection } from "@/types/cms";
import { SmartImage } from "@/components/ui/SmartImage";
import { LiveEditableSection } from "@/components/live-edit/LiveEditableSection";

export function DynamicSections({ sections, pageSlug = "home" }: { sections: CMSSection[]; pageSlug?: string }) {
  if (!sections || sections.length === 0) return null;

  return (
    <div className="space-y-8 py-6">
      {sections.map((section) => {
        const bg = section.styles?.background;
        const isLight = Boolean(section.styles?.isLight);
        const c = section.content || {};
        const anchorId = `section-${section.section_type}-${section.id}`;
        const cls = `scroll-mt-24 rounded-3xl border border-slate-200/80 p-8 shadow-xs transition-all target:ring-4 target:ring-emerald-500/60 dark:border-slate-800 ${isLight ? "text-white" : "text-slate-900 dark:text-white"}`;

        if (section.section_type === "statistics") {
          const cards = [
            { label: "سنة الميلاد", val: String(c.birth_year || "1991") },
            { label: "المنطقة", val: String(c.location || "العراق - البغدادية") },
            { label: "المقام العشائري", val: String(c.rank || "الأمانة العامة") },
            { label: "الديوان", val: String(c.diwan || "رئاسة الإمارة الجنيدية") },
          ];
          return (
            <LiveEditableSection key={section.id} sectionType={section.section_type} label={section.title || "المقام والرتب"} pageSlug={pageSlug} section={section}>
              <section id={anchorId} style={bg ? { backgroundColor: bg } : undefined} className={cls}>
                <span id={`section-${section.section_type}`} className="scroll-mt-24" />
                <h2 className="mb-6 text-center text-2xl font-black">{section.title || "المقام والرتب العشائرية"}</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {cards.map((card) => <div key={card.label} className={`rounded-2xl border p-4 ${isLight ? "border-white/20 bg-white/10" : "border-slate-200/80 bg-white/80 dark:border-slate-800 dark:bg-slate-900/60"}`}><span className={`block text-xs font-bold ${isLight ? "text-emerald-300" : "text-emerald-800 dark:text-emerald-400"}`}>{card.label}</span><span className="mt-1.5 block text-base font-black">{card.val}</span></div>)}
                </div>
              </section>
            </LiveEditableSection>
          );
        }

        return (
          <LiveEditableSection key={section.id} sectionType={section.section_type} label={section.title || c.title || "قسم"} pageSlug={pageSlug} section={section}>
            <section id={anchorId} style={bg ? { backgroundColor: bg } : undefined} className={`${cls} sm:p-10 space-y-6`}>
              <span id={`section-${section.section_type}`} className="scroll-mt-24" />
              <div className="mx-auto max-w-3xl space-y-3 text-center">
                {(c.badge || section.title) && <span className={`block text-xs font-extrabold uppercase tracking-wider ${isLight ? "text-emerald-300" : "text-emerald-800 dark:text-emerald-400"}`}>{c.badge || section.title}</span>}
                {c.title && <h2 className="text-2xl font-black sm:text-3xl">{c.title}</h2>}
                {(c.description || c.text || c.bio) && <p className={`text-sm leading-loose sm:text-base ${isLight ? "text-white/85" : "text-slate-600 dark:text-slate-300"}`}>{c.description || c.text || c.bio}</p>}
              </div>
              {c.image && <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl shadow-md"><SmartImage src={c.image} alt={c.title || section.title || "صورة"} className="h-72 w-full sm:h-96" /></div>}
            </section>
          </LiveEditableSection>
        );
      })}
    </div>
  );
}
