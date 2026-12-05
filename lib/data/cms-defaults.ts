import type { CMSPage, CMSSection } from "@/types/cms";
import { PROFILE_DEFAULT_SECTIONS } from "./cms-profile-defaults";

export const DEFAULT_PAGES: CMSPage[] = [
  { id: -1, title: "الرئيسية", slug: "home", status: "published", is_homepage: true },
  { id: -2, title: "السيرة والمسيرة", slug: "profile", status: "published", is_homepage: false },
  { id: -3, title: "ديوان الإمارة", slug: "clan", status: "published", is_homepage: false },
  { id: -4, title: "الأخبار والمقالات", slug: "news", status: "published", is_homepage: false },
  { id: -5, title: "تواصل معنا", slug: "contact", status: "published", is_homepage: false },
];

export const DEFAULT_SECTIONS: Record<string, CMSSection[]> = {
  home: [
    { id: -101, page_id: -1, section_type: "hero", title: "القسم الرئيسي (Hero)", content: { title: "حسن الفرحات الجنيدي", subtitle: "الأمين العام لرئاسة الإمارة الجنيدية في العراق", bio: "الأمين العام لرئاسة الإمارة الجنيدية في العراق، مواليد 1991 البغدادية." }, sort_order: 1, is_visible: true },
    { id: -102, page_id: -1, section_type: "about", title: "نبذة عن الشخصية", content: { title: "نبذة تعريفية", description: "شخصية وطنية وعشائرية عراقية بارزة، تتولى الأمانة العامة لرئاسة الإمارة الجنيدية في العراق." }, sort_order: 2, is_visible: true },
    { id: -103, page_id: -1, section_type: "statistics", title: "المقام والرتب العشائرية", content: { birth_year: "1991", location: "العراق - البغدادية", rank: "الأمانة العامة", diwan: "رئاسة الإمارة الجنيدية" }, sort_order: 3, is_visible: true },
    { id: -104, page_id: -1, section_type: "pillars", title: "المسؤوليات والقطاعات القيادية", content: { badge: "الركائز والمهام", title: "المسؤوليات والقطاعات القيادية" }, sort_order: 4, is_visible: true },
    { id: -105, page_id: -1, section_type: "articles", title: "أحدث المقالات والأخبار", content: { badge: "النشرة الرسمية", title: "أحدث البيانات والأخبار", description: "آخر البيانات والنشاطات الرسمية" }, sort_order: 5, is_visible: true },
  ],
  profile: PROFILE_DEFAULT_SECTIONS,
  clan: [
    { id: -301, page_id: -3, section_type: "page_header", title: "عنوان صفحة الإمارة", content: { badge: "ديوان الإمارة الرسمي", title: "رئاسة الإمارة الجنيدية في العراق", description: "الأمين العام: الشيخ حسن الفرحات الجنيدي — قضاء البغدادية، الأنبار" }, sort_order: 1, is_visible: true },
    { id: -302, page_id: -3, section_type: "clan_intro", title: "نبذة عن رئاسة الإمارة", content: { badge: "الهوية العشائرية", title: "ديوان رئاسة الإمارة الجنيدية", description: "تُعد رئاسة الإمارة الجنيدية صرحاً اجتماعياً وعشائرياً عريقاً في العراق، تحرص على رعاية شؤون العشيرة، تعزيز التآخي والسلم الأهلي، وإحياء التراث والقيم العربية الأصيلة." }, sort_order: 2, is_visible: true },
    { id: -303, page_id: -3, section_type: "clan_role", title: "دور الأمانة العامة", content: { badge: "الأمانة العامة", title: "دور الأمانة العامة", description: "يتولى الأمين العام حسن الفرحات الجنيدي قيادة ديوان الإمارة وتنسيق المبادرات المجتمعية والعشائرية، ودعم أواصر التعاون والصلح بين مختلف مكونات المجتمع العراقي." }, sort_order: 3, is_visible: true },
  ],
  news: [
    { id: -401, page_id: -4, section_type: "page_header", title: "عنوان صفحة الأخبار", content: { badge: "النشرة الرسمية", title: "الأخبار والبيانات الرسمية", description: "متابعة لأحدث البيانات الرسمية، اللقاءات العشائرية، ونشاطات ديوان رئاسة الإمارة الجنيدية في العراق." }, sort_order: 1, is_visible: true },
    { id: -402, page_id: -4, section_type: "articles", title: "قائمة المقالات والأخبار", content: { badge: "أرشيف الديوان", title: "قائمة المقالات والأخبار" }, sort_order: 2, is_visible: true },
  ],
  contact: [
    { id: -501, page_id: -5, section_type: "page_header", title: "عنوان صفحة التواصل", content: { badge: "المكتب الإعلامي", title: "تواصل معنا", description: "قنوات الاتصال المباشرة مع مكتب الأمين العام حسن الفرحات الجنيدي" }, sort_order: 1, is_visible: true },
    { id: -502, page_id: -5, section_type: "contact_info", title: "بيانات التواصل والحسابات", content: { badge: "المكتب الإعلامي وديوان الأمانة العامة", name: "حسن الفرحات الجنيدي", role: "الأمين العام لرئاسة الإمارة الجنيدية في العراق", address: "العراق - الأنبار - قضاء البغدادية", phone: "", email: "", note: "للمراجعات والمخاطبات الرسمية عبر ديوان الأمانة العامة للإمارة الجنيدية بالبغدادية.", facebook: "", telegram: "", youtube: "", x: "" }, sort_order: 2, is_visible: true },
  ],
};
