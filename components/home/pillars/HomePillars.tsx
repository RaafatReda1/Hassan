import type { CMSSection } from "@/types/cms";
import { PillarCard } from "./PillarCard";
import { DEFAULT_PILLARS_DATA, type PillarData } from "./data";
import { renderPillarIcon } from "./pillar-icons";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";

export function HomePillars({ section }: { section?: CMSSection }) {
  const c = section?.content || {};
  const hasStyled = Boolean(section?.styles?.background || (section?.styles?.template && section.styles.template !== "classic"));
  const { className, style, isLight } = resolveSectionAppearance(section?.styles);
  const raw: PillarData[] = Array.isArray(c.items) && c.items.length > 0 ? c.items : DEFAULT_PILLARS_DATA;
  const items = raw.map((p, idx) => ({
    ...p,
    number: p.number || `0${idx + 1}`,
    icon: renderPillarIcon(p.iconKey, "h-6 w-6"),
  }));

  return (
    <section
      id="section-pillars"
      aria-labelledby="pillars-heading"
      style={hasStyled ? style : undefined}
      className={hasStyled ? `${className} my-6 px-6 py-12 sm:px-10` : "scroll-mt-24 rounded-3xl py-16 transition-all target:ring-4 target:ring-emerald-500/60"}
    >
      <div className="mb-10 text-center">
        <span className={`text-xs font-extrabold uppercase tracking-widest ${isLight ? "text-[#d4af37]" : "text-emerald-800 dark:text-emerald-400"}`}>
          {c.badge || "الركائز والمهام"}
        </span>
        <h2 id="pillars-heading" className={`mt-2 text-3xl font-black ${isLight ? "text-white" : "text-slate-950 dark:text-white"}`}>
          {c.title || "المسؤوليات والقطاعات القيادية"}
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {items.map((pillar, idx) => (
          <PillarCard key={`${pillar.title}-${idx}`} item={pillar} />
        ))}
      </div>
    </section>
  );
}
