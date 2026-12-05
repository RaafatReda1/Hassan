import { BookOpen, Landmark, HeartHandshake, HelpCircle } from "lucide-react";
import { DEFAULT_PROFILE_BIO, DEFAULT_PROFILE_CHAPTERS, type ProfileChapter } from "@/lib/data/cms-profile-defaults";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import { PROFILE_FAQ_ITEMS } from "./faq-data";
import type { CMSSection } from "@/types/cms";
import type { FaqItem } from "@/lib/seo/schemas/pages";

const ICONS = { book: BookOpen, landmark: Landmark, heart: HeartHandshake } as const;

export function ProfileBiography({ bio, section }: { bio: string; section?: CMSSection }) {
  const saved = section && section.id > 0 ? section.content || {} : {};
  const c = { ...DEFAULT_PROFILE_BIO, bio, ...saved };
  const chapters: ProfileChapter[] = Array.isArray(c.chapters) && c.chapters.length > 0 ? c.chapters : DEFAULT_PROFILE_CHAPTERS;
  const faqs: FaqItem[] = Array.isArray(c.faqs) && c.faqs.length > 0 ? c.faqs : PROFILE_FAQ_ITEMS;
  const hasStyled = Boolean(section?.styles?.background || (section?.styles?.template && section.styles.template !== "classic"));
  const { className, style, isLight } = resolveSectionAppearance(section?.styles);
  const cardCls = isLight ? "border-white/20 bg-white/10" : "border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#0d1424]";

  return (
    <section id={section ? `section-${section.section_type}-${section.id}` : "section-profile_bio"} style={hasStyled ? style : undefined} className={hasStyled ? `${className} mt-8 p-6 space-y-8` : "mt-8 scroll-mt-24 space-y-8"}>
      <div className={`rounded-3xl border p-7 shadow-xs ${cardCls}`}>
        <h2 className="mb-3 text-xl font-black">{c.bioHeading}</h2>
        <p className={`text-base leading-loose ${isLight ? "text-white/90" : "text-slate-700 dark:text-slate-300"}`}>{c.bio}</p>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {chapters.map((ch, idx) => {
          const Icon = ICONS[ch.iconKey || (["book", "landmark", "heart"][idx % 3] as keyof typeof ICONS)] || BookOpen;
          return (
            <article key={`${ch.title}-${idx}`} className={`rounded-3xl border p-6 shadow-xs ${cardCls}`}>
              <Icon size={20} className="mb-3 text-emerald-700 dark:text-[#d4af37]" />
              <h3 className="mb-2 text-base font-black">{ch.title}</h3>
              <p className={`text-sm leading-relaxed ${isLight ? "text-white/80" : "text-slate-600 dark:text-slate-300"}`}>{ch.text}</p>
            </article>
          );
        })}
      </div>
      <div className={`rounded-3xl border p-7 shadow-xs ${cardCls}`}>
        <h2 className="mb-5 flex items-center gap-2 text-xl font-black"><HelpCircle size={20} className="text-emerald-700 dark:text-[#d4af37]" /> {c.faqHeading}</h2>
        <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
          {faqs.map((item, idx) => <div key={`${item.question}-${idx}`} className="py-4 first:pt-0 last:pb-0"><h3 className="text-sm font-black">{item.question}</h3><p className={`mt-1.5 text-sm leading-relaxed ${isLight ? "text-white/80" : "text-slate-600 dark:text-slate-300"}`}>{item.answer}</p></div>)}
        </div>
      </div>
    </section>
  );
}
