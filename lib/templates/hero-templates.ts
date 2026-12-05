import type { HeroConfig } from "@/types/hero-config";

export interface HeroTemplateWire {
  bg: string; light: boolean; img: "left" | "right" | "center" | "none";
  shape?: "circle" | "arch" | "rect"; align: "start" | "center" | "bottom"; cta: boolean; gold?: boolean;
}

export interface HeroTemplate { id: string; name: string; desc: string; wire: HeroTemplateWire; patch: Partial<HeroConfig>; }

export const HERO_TEMPLATES: HeroTemplate[] = [
  { id: "royal-portrait-right", name: "الديوان الملكي", desc: "شعار يمين ونصوص يسار مع إطار ذهبي", wire: { bg: "#03231c", light: true, img: "right", shape: "rect", align: "start", cta: true, gold: true }, patch: { preset: "left-text", bgMode: "solid", bgColor: "#03231c", textColor: "light", heroStyle: "royal-frame", imageFrame: "clean", heroImageSize: "lg", ctaStyle: "gold", fullWidth: true, heroHeight: 540, heroRadius: "none" } },
  { id: "arch-spotlight", name: "قوس الزعامة", desc: "بورتريه بقوس ذهبي وإضاءة استوديو", wire: { bg: "#061512", light: true, img: "left", shape: "arch", align: "start", cta: true, gold: true }, patch: { preset: "right-text", bgMode: "solid", bgColor: "#061512", textColor: "light", heroStyle: "spotlight", imageFrame: "arch", heroImageSize: "lg", ctaStyle: "gold", fullWidth: false, heroHeight: 520, heroRadius: "xl" } },
  { id: "centered-medallion", name: "الوسام الذهبي", desc: "بورتريه دائري في المنتصف وعنوان بارز", wire: { bg: "#03231c", light: true, img: "center", shape: "circle", align: "center", cta: true, gold: true }, patch: { preset: "centered", bgMode: "solid", bgColor: "#03231c", textColor: "light", heroStyle: "royal-frame", imageFrame: "gold-ring", heroImageSize: "sm", showBio: false, ctaStyle: "gold", fullWidth: false, heroHeight: 520, heroRadius: "xl" } },
  { id: "glass-over-cover", name: "زجاجي فوق الغلاف", desc: "بطاقة زجاجية مع صورة بإطار شفاف", wire: { bg: "#134e4a", light: true, img: "left", shape: "rect", align: "start", cta: true }, patch: { preset: "right-text", bgMode: "cover", textColor: "light", textBackdrop: true, heroStyle: "glass-luxury", imageFrame: "glass-card", heroImageSize: "md", ctaStyle: "emerald", coverOverlay: 30, fullWidth: true, heroHeight: 540, heroRadius: "none" } },
  { id: "cinematic-cover-only", name: "سينمائي بدون بورتريه", desc: "غلاف كامل وعنوان سفلي مائل", wire: { bg: "#0f172a", light: true, img: "none", align: "bottom", cta: true, gold: true }, patch: { preset: "bottom-left", bgMode: "cover", textColor: "light", showHeroImage: false, showBio: false, heroStyle: "cinematic", ctaStyle: "gold", coverOverlay: 45, fullWidth: true, heroHeight: 560, heroRadius: "none" } },
  { id: "editorial-ivory", name: "التحريري الفاتح", desc: "خلفية عاجية وشريط ذهبي جانبي", wire: { bg: "#fbfaf6", light: false, img: "left", shape: "arch", align: "start", cta: true }, patch: { preset: "right-text", bgMode: "solid", bgColor: "#fbfaf6", textColor: "dark", heroStyle: "editorial-split", imageFrame: "arch", heroImageSize: "lg", ctaStyle: "emerald", fullWidth: false, heroHeight: 480, heroRadius: "xl" } },
  { id: "free-floating-stage", name: "توزيع حر فني", desc: "مواضع حرة فوق الغلاف مع سحب بالماوس", wire: { bg: "#1e293b", light: true, img: "left", shape: "rect", align: "start", cta: true, gold: true }, patch: { layoutMode: "free", positions: { text: { x: 66, y: 35 }, image: { x: 22, y: 54 }, cta: { x: 66, y: 76 } }, bgMode: "cover", textColor: "light", textBackdrop: true, heroStyle: "spotlight", imageFrame: "clean", heroImageSize: "md", ctaStyle: "gold", coverOverlay: 55, coverBlur: 2, fullWidth: true, heroHeight: 540, heroRadius: "none" } },
  { id: "minimal-statement", name: "بيان رسمي مركزي", desc: "نصوص وإعلان رسمي بدون صورة أو أزرار", wire: { bg: "#09121e", light: true, img: "none", align: "center", cta: false }, patch: { preset: "centered", bgMode: "solid", bgColor: "#09121e", textColor: "light", showHeroImage: false, showCta: false, heroStyle: "royal-frame", fullWidth: false, heroHeight: 380, heroRadius: "xl" } },
];

const RESET: Partial<HeroConfig> = { showTitle: true, showSubtitle: true, showBio: true, showHeroImage: true, showCta: true, layoutMode: "preset", coverFit: "cover", coverOverlay: 45, coverBlur: 0, coverZoom: 100, textBackdrop: false, heroStyle: "classic", imageFrame: "clean", ctaStyle: "emerald", heroImageSize: "md", heroHeight: 480, fullWidth: false, heroRadius: "xl" };

export function applyHeroTemplate(current: HeroConfig, tpl: HeroTemplate): HeroConfig {
  const next = { ...current, ...RESET, ...tpl.patch, templateId: tpl.id };
  if (next.bgMode === "cover" && !next.coverImage) next.coverImage = "/HeroCover.jpg";
  if (next.showHeroImage && !next.heroImage) next.heroImage = "/NewHero.png";
  return next;
}
