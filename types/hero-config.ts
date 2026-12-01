export type HeroPreset = "right-text" | "left-text" | "centered" | "cover-only";

export interface HeroPos {
  x: number;
  y: number;
}

export interface HeroCtaConfig {
  label: string;
  href: string;
  visible: boolean;
}

export interface HeroConfig {
  title: string;
  subtitle: string;
  bio: string;
  bgMode: "solid" | "cover";
  bgColor: string;
  textColor: "dark" | "light";
  coverImage: string;
  coverOverlay: number;
  showHeroImage: boolean;
  heroImage: string;
  showCta: boolean;
  primaryCta: HeroCtaConfig;
  secondaryCta: HeroCtaConfig;
  layoutMode: "preset" | "free";
  preset: HeroPreset;
  positions: { text: HeroPos; image: HeroPos; cta: HeroPos };
}

export const DEFAULT_HERO_CONFIG: HeroConfig = {
  title: "حسن الفرحات الجنيدي",
  subtitle: "الأمين العام لرئاسة الإمارة الجنيدية في العراق",
  bio: "الأمين العام لرئاسة الإمارة الجنيدية في العراق، مواليد 1991 البغدادية.",
  bgMode: "solid",
  bgColor: "#fafbfc",
  textColor: "dark",
  coverImage: "",
  coverOverlay: 45,
  showHeroImage: true,
  heroImage: "/HeroImg.png",
  showCta: true,
  primaryCta: { label: "ديوان رئاسة الإمارة", href: "/clan", visible: true },
  secondaryCta: { label: "السيرة والمسيرة", href: "/profile", visible: true },
  layoutMode: "preset",
  preset: "right-text",
  positions: { text: { x: 64, y: 38 }, image: { x: 24, y: 50 }, cta: { x: 64, y: 74 } },
};
