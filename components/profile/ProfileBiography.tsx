import { BookOpen, Landmark, HeartHandshake, HelpCircle } from "lucide-react";
import { PROFILE_FAQ_ITEMS } from "./faq-data";

const CHAPTERS = [
  { icon: BookOpen, title: "النشأة والجذور في البغدادية", text: "وُلد الشيخ حسن الفرحات الجنيدي عام 1991 في قضاء البغدادية بمحافظة الأنبار العراقية، في بيئة عربية أصيلة تعتز بقيم النخوة والكرم والترابط الاجتماعي، وهو ما شكّل ركيزة حضوره المجتمعي ومسيرته في خدمة أبناء العشيرة والمنطقة." },
  { icon: Landmark, title: "قيادة الأمانة العامة لرئاسة الإمارة الجنيدية", text: "يتولى مهام الأمين العام لرئاسة الإمارة الجنيدية في العراق، حيث يشرف على تنسيق أعمال ديوان الإمارة، وتوثيق المواقف والبيانات الرسمية، وتنظيم التواصل مع الوجهاء والشخصيات العشائرية والمؤسسات المجتمعية في مختلف المحافظات." },
  { icon: HeartHandshake, title: "المسؤولية المجتمعية وتعزيز السلم الأهلي", text: "يركّز في نشاطه العام على ترسيخ قيم السلم الأهلي والتآخي الوطني، ورعاية مبادرات الإصلاح ذات البين والتكافل الاجتماعي، إلى جانب الحفاظ على الإرث التاريخي والحضاري للإمارة الجنيدية وتقديمه بصورة رسمية وموثّقة." },
];

export function ProfileBiography({ bio }: { bio: string }) {
  return (
    <div className="mt-8 space-y-8">
      <section className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-[#0d1424]">
        <h2 className="mb-3 text-xl font-black text-slate-950 dark:text-white">نبذة تعريفية رسمية</h2>
        <p className="text-base leading-loose text-slate-700 dark:text-slate-300">{bio}</p>
      </section>
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CHAPTERS.map((ch) => (
          <article key={ch.title} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0d1424]">
            <ch.icon size={20} className="mb-3 text-emerald-700 dark:text-[#d4af37]" />
            <h3 className="mb-2 text-base font-black text-slate-950 dark:text-white">{ch.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{ch.text}</p>
          </article>
        ))}
      </section>
      <section className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-[#0d1424]">
        <h2 className="mb-5 flex items-center gap-2 text-xl font-black text-slate-950 dark:text-white"><HelpCircle size={20} className="text-emerald-700 dark:text-[#d4af37]" /> أسئلة تعريفية شائعة</h2>
        <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
          {PROFILE_FAQ_ITEMS.map((item) => (
            <div key={item.question} className="py-4 first:pt-0 last:pb-0">
              <h3 className="text-sm font-black text-slate-900 dark:text-white">{item.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
