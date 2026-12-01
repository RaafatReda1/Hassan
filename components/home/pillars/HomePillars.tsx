import type { CMSSection } from "@/types/cms";
import { CrestIcon } from "@/components/ui/icons/CrestIcon";
import { PillarCard } from "./PillarCard";
import { DEFAULT_PILLARS_DATA, type PillarData } from "./data";

export function HomePillars({ section }: { section?: CMSSection }) {
  if (section && !section.is_visible) return null;
  const c = section?.content || {};
  const bg = section?.styles?.background;
  const isLight = Boolean(section?.styles?.isLight);
  const raw: PillarData[] = Array.isArray(c.items) && c.items.length > 0 ? c.items : DEFAULT_PILLARS_DATA;
  const items = raw.map((p, idx) => ({
    ...p,
    number: p.number || `0${idx + 1}`,
    icon: <CrestIcon className="h-6 w-6" />,
  }));

  return (
    <section
      id="section-pillars"
      aria-labelledby="pillars-heading"
      style={bg ? { backgroundColor: bg } : undefined}
      className={`scroll-mt-24 rounded-3xl py-16 transition-all target:ring-4 target:ring-emerald-500/60 ${bg ? "my-6 px-6 sm:px-10 shadow-xs" : ""}`}
    >
      <div className="mb-10 text-center">
        <span className={`text-xs font-extrabold uppercase tracking-widest ${isLight ? "text-emerald-300" : "text-emerald-800 dark:text-emerald-400"}`}>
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
