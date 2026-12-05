import type { CMSSection } from "@/types/cms";
import { PROFILE_FAQ_ITEMS } from "@/components/profile/faq-data";

export interface ProfileChapter {
  iconKey?: "book" | "landmark" | "heart";
  title: string;
  text: string;
}

export const DEFAULT_PROFILE_CHAPTERS: ProfileChapter[] = [
  { iconKey: "book", title: "النشأة والجذور في البغدادية", text: "وُلد الشيخ حسن الفرحات الجنيدي عام 1991 في قضاء البغدادية بمحافظة الأنبار العراقية، في بيئة عربية أصيلة تعتز بقيم النخوة والكرم والترابط الاجتماعي، وهو ما شكّل ركيزة حضوره المجتمعي ومسيرته في خدمة أبناء العشيرة والمنطقة." },
  { iconKey: "landmark", title: "قيادة الأمانة العامة لرئاسة الإمارة الجنيدية", text: "يتولى مهام الأمين العام لرئاسة الإمارة الجنيدية في العراق، حيث يشرف على تنسيق أعمال ديوان الإمارة، وتوثيق المواقف والبيانات الرسمية، وتنظيم التواصل مع الوجهاء والشخصيات العشائرية والمؤسسات المجتمعية في مختلف المحافظات." },
  { iconKey: "heart", title: "المسؤولية المجتمعية وتعزيز السلم الأهلي", text: "يركّز في نشاطه العام على ترسيخ قيم السلم الأهلي والتآخي الوطني، ورعاية مبادرات الإصلاح ذات البين والتكافل الاجتماعي، إلى جانب الحفاظ على الإرث التاريخي والحضاري للإمارة الجنيدية وتقديمه بصورة رسمية وموثّقة." },
];

export const DEFAULT_PROFILE_DOSSIER = {
  badge: "البطاقة التعريفية الرسمية الموثّقة",
  name: "حسن الفرحات الجنيدي",
  englishName: "Hassan Farahat Eljunaidy",
  profession: "الأمين العام لرئاسة الإمارة الجنيدية في العراق",
  img_url: "/NewHero.png",
  birthLabel: "سنة الميلاد",
  birthValue: "مواليد 1991",
  locationLabel: "المنشأ والمقر",
  locationValue: "العراق - الأنبار - قضاء البغدادية",
  rankLabel: "المقام القيادي",
  rankValue: "الأمين العام",
  entityLabel: "الجهة الرسمية",
  entityValue: "رئاسة الإمارة الجنيدية في العراق",
};

export const DEFAULT_PROFILE_BIO = {
  bioHeading: "نبذة تعريفية رسمية",
  bio: "الشيخ حسن الفرحات الجنيدي، الأمين العام لرئاسة الإمارة الجنيدية في العراق، من مواليد عام 1991 في قضاء البغدادية بمحافظة الأنبار. يضطلع بقيادة وتنسيق شؤون الأمانة العامة لديوان الإمارة الجنيدية، ورعاية المبادرات الاجتماعية والعشائرية التي تُعنى بتعزيز السلم الأهلي، والتآخي المجتمعي، وصون التراث والقيم العربية الأصيلة في العراق.",
  chapters: DEFAULT_PROFILE_CHAPTERS,
  faqHeading: "أسئلة تعريفية شائعة",
  faqs: PROFILE_FAQ_ITEMS,
};

export const PROFILE_DEFAULT_SECTIONS: CMSSection[] = [
  { id: -201, page_id: -2, section_type: "page_header", title: "عنوان صفحة السيرة", content: { badge: "الملف القيادي الرسمي", title: "السيرة الذاتية والمسيرة", description: "حسن الفرحات الجنيدي — الأمين العام لرئاسة الإمارة الجنيدية في العراق" }, sort_order: 1, is_visible: true },
  { id: -202, page_id: -2, section_type: "profile_dossier", title: "البطاقة التعريفية والمعلومات", content: DEFAULT_PROFILE_DOSSIER, sort_order: 2, is_visible: true },
  { id: -203, page_id: -2, section_type: "profile_bio", title: "السيرة التفصيلية والأسئلة الشائعة", content: DEFAULT_PROFILE_BIO, sort_order: 3, is_visible: true },
];
