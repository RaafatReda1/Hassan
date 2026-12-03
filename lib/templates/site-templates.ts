export interface SiteTemplate {
  id: string;
  name: string;
  subtitle: string;
  primary: string;
  secondary: string;
  accent: string;
  surface: string;
  cardBg: string;
  radius: string;
  headerTheme: "default" | "emerald" | "white" | "dark";
}

export const SITE_TEMPLATES: SiteTemplate[] = [
  { id: "royal-emerald", name: "الديوان الزمردي الملكي", subtitle: "الهوية الرسمية الفاخرة بالزمردي والذهبي", primary: "#03231c", secondary: "#d4af37", accent: "#047857", surface: "#fafbfc", cardBg: "#ffffff", radius: "24px", headerTheme: "default" },
  { id: "baghdadi-heritage", name: "التراث البغدادي الذهبي", subtitle: "دفء عنابي تراثي بلمسات ذهبية أصيلة", primary: "#4a151b", secondary: "#c89b3c", accent: "#881337", surface: "#fbf8f3", cardBg: "#fffdf9", radius: "16px", headerTheme: "white" },
  { id: "diplomatic-navy", name: "الكحلي الدبلوماسي الرسمي", subtitle: "طابع مؤسسي رسمي رصين وهادئ", primary: "#0f2342", secondary: "#d4af37", accent: "#1d4ed8", surface: "#f8fafc", cardBg: "#ffffff", radius: "12px", headerTheme: "dark" },
  { id: "modern-minimal", name: "العصري التحريري الفاتح", subtitle: "مساحات بيضاء ناعمة وزوايا عصرية", primary: "#111827", secondary: "#10b981", accent: "#059669", surface: "#ffffff", cardBg: "#f8fafc", radius: "28px", headerTheme: "white" },
  { id: "obsidian-gold", name: "الأوبسيديان الذهبي الفخم", subtitle: "تباين داكن بارز مع بريق ذهبي راقٍ", primary: "#0b1220", secondary: "#e2b94b", accent: "#b45309", surface: "#f5f6f8", cardBg: "#ffffff", radius: "20px", headerTheme: "emerald" },
];

export function getSiteTemplateById(id?: string): SiteTemplate {
  return SITE_TEMPLATES.find((t) => t.id === id) || SITE_TEMPLATES[0];
}

export function applySiteTemplateToDom(tpl: SiteTemplate) {
  if (typeof document === "undefined") return;
  const r = document.documentElement;
  r.dataset.siteTemplate = tpl.id;
  r.style.setProperty("--site-primary", tpl.primary);
  r.style.setProperty("--site-secondary", tpl.secondary);
  r.style.setProperty("--accent", tpl.accent);
  r.style.setProperty("--site-surface", tpl.surface);
  r.style.setProperty("--site-radius", tpl.radius);
}
