import { ShieldCheck, MapPin, Calendar, Award, Landmark } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { DEFAULT_PROFILE_DOSSIER } from "@/lib/data/cms-profile-defaults";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import type { CMSSection } from "@/types/cms";
import type { Profile } from "@/types/profile";

export function ProfileDossier({ profile, section }: { profile: Profile; section?: CMSSection }) {
  const saved = section && section.id > 0 ? section.content || {} : {};
  const c = { ...DEFAULT_PROFILE_DOSSIER, name: profile.name, profession: profile.profession, img_url: profile.img_url || "/NewHero.png", birthValue: `مواليد ${profile.birth_year}`, locationValue: profile.location, ...saved };
  const hasStyled = Boolean(section?.styles?.background || (section?.styles?.template && section.styles.template !== "classic"));
  const { className, style, isLight } = resolveSectionAppearance(section?.styles);
  const facts = [[c.birthLabel, c.birthValue, Calendar], [c.locationLabel, c.locationValue, MapPin], [c.rankLabel, c.rankValue, Award], [c.entityLabel, c.entityValue, Landmark]] as const;
  const cardCls = isLight ? "border-white/20 bg-white/10" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0d1424]";

  return (
    <section id={section ? `section-${section.section_type}-${section.id}` : "section-profile_dossier"} style={hasStyled ? style : undefined} className={hasStyled ? `${className} p-5 space-y-6` : "scroll-mt-24 space-y-6"}>
      <div className="flex flex-col items-center gap-6 rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#03231c] to-[#063b2f] p-7 text-white shadow-lg sm:flex-row sm:p-8">
        <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-[#d4af37] bg-white/10 shadow-xl">
          <img src={c.img_url || "/NewHero.png"} alt={`${c.name} — ${c.profession}`} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-2 text-center sm:text-start">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-white/10 px-3 py-1 text-[11px] font-black text-[#d4af37]"><ShieldCheck size={13} /> {c.badge}</span>
          <h2 className="text-2xl font-black sm:text-3xl">{c.name}</h2>
          <p className="text-xs font-semibold tracking-wide text-emerald-200/90" dir="ltr">{c.englishName || siteConfig.englishName}</p>
          <p className="text-sm font-bold text-white/90">{c.profession}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([label, val, Icon]) => (
          <div key={label} className={`rounded-2xl border p-5 shadow-2xs ${cardCls}`}>
            <Icon size={16} className={`mb-2 ${isLight ? "text-[#d4af37]" : "text-emerald-700 dark:text-emerald-400"}`} />
            <span className={`block text-[11px] font-bold ${isLight ? "text-white/75" : "text-slate-500"}`}>{label}</span>
            <strong className="mt-1 block text-base font-black">{val}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
