import type { HeroConfig } from "@/types/hero-config";

export interface HeroTemplate {
  id: string;
  name: string;
  desc: string;
  patch: Partial<HeroConfig>;
}

export const HERO_TEMPLATES: HeroTemplate[] = [
  {
    id: "royal-full",
    name: "بنر ملكي بعرض الشاشة",
    desc: "غلاف كامل 100vw بحضور قوي",
    patch: { fullWidth: true, heroHeight: 540, coverFit: "cover", coverOverlay: 50, coverBlur: 0, textBackdrop: false, coverZoom: 100, heroRadius: "none" },
  },
  {
    id: "glass-crest",
    name: "بطاقة زجاجية فاخرة",
    desc: "إطار أنيق مع خلفية زجاجية للنص",
    patch: { fullWidth: false, heroHeight: 480, coverFit: "cover", coverOverlay: 32, coverBlur: 0, textBackdrop: true, coverZoom: 100, heroRadius: "xl" },
  },
  {
    id: "editorial-contain",
    name: "عرض الشعار الكامل",
    desc: "إظهار كامل تفاصيل الصورة دون قص",
    patch: { fullWidth: false, heroHeight: 440, coverFit: "contain", coverOverlay: 24, coverBlur: 0, textBackdrop: true, coverZoom: 100, heroRadius: "md" },
  },
  {
    id: "cinematic-dark",
    name: "سينمائي داكن بارز",
    desc: "تعتيم فخم وتغبيش خفيف لإبراز الاسم",
    patch: { fullWidth: true, heroHeight: 560, coverFit: "cover", coverOverlay: 68, coverBlur: 2, textBackdrop: false, coverZoom: 106, heroRadius: "none" },
  },
];
