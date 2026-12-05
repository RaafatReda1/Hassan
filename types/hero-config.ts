export type HeroPreset = "right-text" | "left-text" | "centered" | "cover-only" | "bottom-left";
export type HeroImageSize = "sm" | "md" | "lg";
export type HeroVisualStyle = "classic" | "royal-frame" | "spotlight" | "glass-luxury" | "editorial-split" | "cinematic";
export type HeroImageFrame = "clean" | "gold-ring" | "arch" | "glass-card";
export type HeroCtaStyle = "emerald" | "gold" | "outline-luxury";
export interface HeroPos { x: number; y: number; }
export interface HeroCtaConfig { label: string; href: string; visible: boolean; }

export interface HeroConfig {
  title: string; subtitle: string; bio: string;
  showTitle: boolean; showSubtitle: boolean; showBio: boolean;
  bgMode: "solid" | "cover"; bgColor: string; textColor: "dark" | "light";
  coverImage: string; coverOverlay: number;
  coverFit?: "cover" | "contain"; coverPosX?: number; coverPosY?: number;
  coverZoom?: number; coverBlur?: number; heroHeight?: number;
  textBackdrop?: boolean; heroRadius?: "none" | "md" | "xl"; fullWidth?: boolean;
  templateId?: string; heroStyle?: HeroVisualStyle; imageFrame?: HeroImageFrame; ctaStyle?: HeroCtaStyle;
  showHeroImage: boolean; heroImage: string; heroImageSize: HeroImageSize;
  showCta: boolean; primaryCta: HeroCtaConfig; secondaryCta: HeroCtaConfig;
  layoutMode: "preset" | "free"; preset: HeroPreset;
  positions: { text: HeroPos; image: HeroPos; cta: HeroPos };
}

export const DEFAULT_HERO_CONFIG: HeroConfig = {
  title: "حسن الفرحات الجنيدي",
  subtitle: "الأمين العام لرئاسة الإمارة الجنيدية في العراق",
  bio: "الأمين العام لرئاسة الإمارة الجنيدية في العراق، مواليد 1991 البغدادية.",
  showTitle: true, showSubtitle: true, showBio: true,
  bgMode: "solid", bgColor: "#fafbfc", textColor: "dark", coverImage: "", coverOverlay: 45,
  coverFit: "cover", coverPosX: 50, coverPosY: 50, coverZoom: 100, coverBlur: 0, heroHeight: 460,
  textBackdrop: false, heroRadius: "xl", fullWidth: false,
  heroStyle: "classic", imageFrame: "clean", ctaStyle: "emerald",
  showHeroImage: true, heroImage: "/HeroImg.png", heroImageSize: "md",
  showCta: true,
  primaryCta: { label: "ديوان رئاسة الإمارة", href: "/clan", visible: true },
  secondaryCta: { label: "السيرة والمسيرة", href: "/profile", visible: true },
  layoutMode: "preset", preset: "right-text",
  positions: { text: { x: 68, y: 36 }, image: { x: 25, y: 52 }, cta: { x: 68, y: 74 } },
};
